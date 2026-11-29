const $ = sel => document.querySelector(sel);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const key = r => `${r.component}/${r.id}`;

const SMOKE_HOOK = `<script>
window.__smoke = { errors: [] };
(function () {
  var orig = console.error.bind(console);
  console.error = function () {
    try {
      window.__smoke.errors.push(Array.prototype.map.call(arguments, function (a) {
        return a instanceof Error ? (a.stack || a.message) : String(a);
      }).join(' '));
    } catch (e) {}
    orig.apply(null, arguments);
  };
  window.addEventListener('error', function (e) {
    if (e.target && e.target !== window && (e.target.src || e.target.href)) {
      window.__smoke.errors.push('Failed to load: ' + (e.target.src || e.target.href));
    } else {
      window.__smoke.errors.push(e.message + (e.filename ? ' (' + e.filename.split('/').pop() + ':' + e.lineno + ')' : ''));
    }
  }, true);
  window.addEventListener('unhandledrejection', function (e) {
    var r = e.reason;
    window.__smoke.errors.push('Unhandled rejection: ' + (r && r.message ? r.message : String(r)));
  });
})();
</script>`;

const SELF_TEST_CASES = [
  { name: 'healthy', html: '<z-calendar name="appointment" value="2026-11-29"></z-calendar>', expectOk: true },
  {
    name: 'broken',
    html:
      '<z-not-a-real-element></z-not-a-real-element>' +
      '<script>console.error("synthetic console error"); setTimeout(function () { throw new Error("synthetic async failure"); }, 50);</script>',
    expectOk: false,
  },
];

const state = {
  assets: null,
  recipes: [],
  current: -1,
  smoke: new Map(),
  verdicts: {},
  stageToken: 0,
  currentStages: [],
  auditing: false,
  selfTest: null,
};

try {
  state.verdicts = JSON.parse(localStorage.getItem('docs-verify-verdicts') || '{}');
} catch {
  state.verdicts = {};
}

function srcdocFor(html, assets) {
  return [
    '<!doctype html><html><head><meta charset="utf-8">',
    SMOKE_HOOK,
    ...assets.css.map(p => `<link rel="stylesheet" href="/${p}">`),
    '</head><body>',
    html,
    ...assets.scripts.map(p => `<script type="module" src="/${p}"></script>`),
    '</body></html>',
  ].join('\n');
}

function makeStage(html) {
  const iframe = document.createElement('iframe');

  iframe.className = 'stage';
  iframe.srcdoc = srcdocFor(html, state.assets);

  return iframe;
}

async function smokeStage(iframe, timeoutMs = 3000) {
  const started = performance.now();

  await Promise.race([
    new Promise(resolve => {
      if (iframe.contentDocument && iframe.contentDocument.readyState === 'complete') resolve();
      else iframe.addEventListener('load', resolve, { once: true });
    }),
    sleep(timeoutMs),
  ]);

  const deadline = started + timeoutMs;
  let undefinedTags = [];

  for (;;) {
    const doc = iframe.contentDocument;
    const win = iframe.contentWindow;

    if (!doc || !win) {
      return { ok: false, errors: ['stage removed before smoke finished'], undefinedTags: [], ms: Math.round(performance.now() - started) };
    }

    const tags = new Set();
    const collect = root => {
      for (const el of root.querySelectorAll('*')) {
        const name = el.tagName.toLowerCase();

        if (name.startsWith('z-')) tags.add(name);
      }
    };

    collect(doc);

    for (const tpl of doc.querySelectorAll('template')) collect(tpl.content);
    undefinedTags = [...tags].filter(t => !win.customElements.get(t));

    if (undefinedTags.length === 0 || performance.now() > deadline) break;
    await sleep(100);
  }

  await sleep(400);
  const errors = [...(iframe.contentWindow && iframe.contentWindow.__smoke ? iframe.contentWindow.__smoke.errors : ['smoke hook missing'])];

  return { ok: undefinedTags.length === 0 && errors.length === 0, errors, undefinedTags, ms: Math.round(performance.now() - started) };
}

function renderList() {
  const list = $('#list');

  list.replaceChildren();
  let lastComponent = null;

  state.recipes.forEach((r, i) => {
    if (r.component !== lastComponent) {
      lastComponent = r.component;
      const label = document.createElement('div');

      label.className = 'group-label';
      label.textContent = r.component;
      list.append(label);
    }

    const item = document.createElement('button');

    item.type = 'button';
    item.className = 'recipe-item' + (i === state.current ? ' active' : '');

    const dot = document.createElement('span');
    const smoke = state.smoke.get(key(r));

    dot.className = 'dot' + (smoke ? (smoke.ok ? ' ok' : ' bad') : '');

    const label = document.createElement('span');

    label.className = 'label';
    label.textContent = `${r.id} — ${r.title}`;

    item.append(dot, label);

    const verdict = state.verdicts[key(r)]?.verdict;

    if (verdict) {
      const mark = document.createElement('span');

      mark.className = `mark ${verdict}`;
      mark.textContent = verdict === 'pass' ? '✓' : '✗';
      item.append(mark);
    }

    item.addEventListener('click', () => void selectRecipe(i));
    list.append(item);
  });
}

function updateStats() {
  let ok = 0;
  let bad = 0;
  let pass = 0;
  let fail = 0;

  for (const r of state.recipes) {
    const smoke = state.smoke.get(key(r));

    if (smoke) {
      if (smoke.ok) {
        ok++;
      } else {
        bad++;
      }
    }

    const verdict = state.verdicts[key(r)]?.verdict;

    if (verdict === 'pass') pass++;

    if (verdict === 'fail') fail++;
  }

  const unknown = state.recipes.length - ok - bad;

  $('#stats').textContent =
    `${state.recipes.length} recipes · smoke ${ok} ok / ${bad} fail / ${unknown} unrun · manual ${pass} pass / ${fail} fail`;
}

function renderVerdict(r) {
  const v = state.verdicts[key(r)] ?? {};

  $('#btn-pass').classList.toggle('selected', v.verdict === 'pass');
  $('#btn-fail').classList.toggle('selected', v.verdict === 'fail');
  $('#notes').value = v.notes ?? '';
}

function setVerdict(verdict) {
  const r = state.recipes[state.current];

  if (!r) return;
  const entry = (state.verdicts[key(r)] ??= {});

  entry.verdict = verdict;
  localStorage.setItem('docs-verify-verdicts', JSON.stringify(state.verdicts));
  renderVerdict(r);
  renderList();
  updateStats();
}

function renderSmoke(r) {
  const panel = $('#smoke');

  panel.replaceChildren();
  const smoke = state.smoke.get(key(r));

  if (!smoke) {
    panel.textContent = 'running…';

    return;
  }

  smoke.demos.forEach((demo, i) => {
    const row = document.createElement('div');

    row.className = 'smoke-result ' + (demo.ok ? 'ok' : 'bad');

    const head = document.createElement('div');

    head.textContent = `${demo.file}: ${demo.ok ? 'ok' : 'FAIL'} (${demo.ms} ms)`;
    row.append(head);

    const problems = [...demo.errors, ...demo.undefinedTags.map(t => `<${t}> never reached :defined`)];

    if (problems.length > 0) {
      const ul = document.createElement('ul');

      for (const p of problems) {
        const li = document.createElement('li');

        li.textContent = p;
        ul.append(li);
      }
      row.append(ul);
    }

    const stage = state.currentStages[i];

    if (stage) {
      const refresh = document.createElement('button');

      refresh.type = 'button';
      refresh.textContent = 'Re-read errors';
      refresh.style.marginTop = '6px';
      refresh.addEventListener('click', () => {
        const win = stage.iframe.contentWindow;

        demo.errors = [...(win && win.__smoke ? win.__smoke.errors : ['stage gone'])];
        demo.ok = demo.errors.length === 0 && demo.undefinedTags.length === 0;
        smoke.ok = smoke.demos.every(d => d.ok);
        renderSmoke(r);
        renderList();
        updateStats();
      });
      row.append(refresh);
    }

    panel.append(row);
  });
}

async function selectRecipe(index) {
  state.current = index;
  const r = state.recipes[index];
  const token = ++state.stageToken;

  $('#crumb').textContent = key(r);
  $('#title').textContent = r.title;
  $('#desc').textContent = r.description;

  if (!state.auditing) $('#banner').hidden = true;

  const stages = $('#stages');

  stages.replaceChildren();
  state.currentStages = [];

  for (const demo of r.demos) {
    const block = document.createElement('div');

    block.className = 'stage-block';
    const label = document.createElement('div');

    label.className = 'stage-label';
    label.textContent = demo.file;
    const iframe = makeStage(demo.html);

    block.append(label, iframe);
    stages.append(block);
    state.currentStages.push({ demo, iframe });
  }

  renderVerdict(r);
  state.smoke.delete(key(r));
  renderSmoke(r);
  renderList();

  const results = [];

  for (const { demo, iframe } of state.currentStages) {
    const res = await smokeStage(iframe);

    results.push({ file: demo.file, ...res });

    if (token !== state.stageToken) return;
    state.smoke.set(key(r), { ok: results.every(x => x.ok), demos: results });
    renderSmoke(r);
  }

  if (token !== state.stageToken) return;
  renderList();
  updateStats();
}

function banner(text, bad = false) {
  const el = $('#banner');

  el.hidden = false;
  el.textContent = text;
  el.classList.toggle('bad', bad);
}

async function runSelfTest() {
  const holder = document.createElement('div');

  holder.style.cssText = 'position:fixed;left:-10000px;top:0;width:900px;';
  document.body.append(holder);

  const details = [];

  for (const c of SELF_TEST_CASES) {
    const iframe = makeStage(c.html);

    holder.append(iframe);
    const res = await smokeStage(iframe);
    const caught = c.expectOk
      ? res.ok
      : !res.ok && res.errors.length > 0 && res.undefinedTags.includes('z-not-a-real-element');

    details.push({ name: c.name, expectOk: c.expectOk, caught, ...res });
    iframe.remove();
  }
  holder.remove();

  state.selfTest = { passed: details.every(d => d.caught), details };

  return state.selfTest;
}

function buildReport(mode) {
  let smokeOk = 0;
  let smokeBad = 0;
  let manualPass = 0;
  let manualFail = 0;

  const recipes = state.recipes.map(r => {
    const smoke = state.smoke.get(key(r)) ?? null;

    if (smoke) {
      if (smoke.ok) {
        smokeOk++;
      } else {
        smokeBad++;
      }
    }

    const v = state.verdicts[key(r)] ?? {};

    if (v.verdict === 'pass') manualPass++;

    if (v.verdict === 'fail') manualFail++;

    return {
      component: r.component,
      id: r.id,
      title: r.title,
      smoke,
      verdict: v.verdict ?? null,
      notes: v.notes ?? '',
    };
  });

  return {
    kind: 'docs-verify',
    builtAt: new Date().toISOString(),
    mode,
    selfTest: state.selfTest,
    totals: {
      recipes: recipes.length,
      smokeOk,
      smokeBad,
      smokeUnrun: recipes.length - smokeOk - smokeBad,
      manualPass,
      manualFail,
    },
    recipes,
  };
}

async function saveReport(mode) {
  const report = buildReport(mode);
  const res = await fetch('/__docs-verify/report', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(report),
  });

  if (!res.ok) throw new Error(`report save failed: ${res.status}`);

  return report;
}

function setBusy(busy) {
  for (const id of ['#btn-audit', '#btn-selftest', '#btn-save', '#btn-copy', '#btn-prev', '#btn-next']) {
    $(id).disabled = busy;
  }
}

async function runAudit() {
  if (state.auditing) return;
  state.auditing = true;
  setBusy(true);

  const selfTest = await runSelfTest();

  if (!selfTest.passed) {
    banner('SELF-TEST FAILED — smoke capture is not trustworthy; see console.', true);
    console.error('self-test', selfTest);
  }

  for (let i = 0; i < state.recipes.length; i++) {
    banner(`Auditing ${i + 1}/${state.recipes.length} — ${key(state.recipes[i])}`);
    await selectRecipe(i);
  }

  const report = await saveReport('audit');
  const failures = report.recipes.filter(r => r.smoke && !r.smoke.ok);

  banner(
    `Audit done: ${report.totals.smokeOk} ok / ${report.totals.smokeBad} fail` +
      (failures.length > 0 ? ` — failing: ${failures.map(key).join(', ')}` : '') +
      ` · self-test ${selfTest.passed ? 'passed' : 'FAILED'} · report saved`,
    failures.length > 0 || !selfTest.passed,
  );

  state.auditing = false;
  setBusy(false);
  window.__verifyDone = true;
}

async function init() {
  const payload = await (await fetch('/__docs-verify/recipes')).json();

  state.assets = payload.assets;
  state.recipes = payload.recipes;

  const prev = await (await fetch('/__docs-verify/report')).json();

  if (prev && Array.isArray(prev.recipes)) {
    for (const r of prev.recipes) {
      if (r.smoke) state.smoke.set(`${r.component}/${r.id}`, r.smoke);
    }
    state.selfTest = prev.selfTest ?? null;
    banner(`Restored previous report (${prev.builtAt}, ${prev.mode}).`);
  }

  renderList();
  updateStats();

  if (state.recipes.length > 0) await selectRecipe(0);

  $('#btn-prev').addEventListener('click', () => {
    if (state.current > 0) void selectRecipe(state.current - 1);
  });
  $('#btn-next').addEventListener('click', () => {
    if (state.current < state.recipes.length - 1) void selectRecipe(state.current + 1);
  });
  $('#btn-pass').addEventListener('click', () => setVerdict('pass'));
  $('#btn-fail').addEventListener('click', () => setVerdict('fail'));
  $('#btn-clear').addEventListener('click', () => setVerdict(null));
  $('#notes').addEventListener('input', () => {
    const r = state.recipes[state.current];

    if (!r) return;
    (state.verdicts[key(r)] ??= {}).notes = $('#notes').value;
    localStorage.setItem('docs-verify-verdicts', JSON.stringify(state.verdicts));
  });
  $('#btn-audit').addEventListener('click', () => void runAudit());
  $('#btn-selftest').addEventListener('click', () => {
    void runSelfTest().then(st => {
      banner(`Self-test ${st.passed ? 'passed' : 'FAILED'}: healthy=${st.details[0].caught}, broken caught=${st.details[1].caught}`, !st.passed);
    });
  });
  $('#btn-save').addEventListener('click', () => {
    void saveReport('manual').then(() => banner('Report saved to tools/docs/verify/report.json.'));
  });
  $('#btn-copy').addEventListener('click', () => {
    void navigator.clipboard.writeText(JSON.stringify(buildReport('manual'), null, 2)).then(() => banner('Report JSON copied to clipboard.'));
  });
  document.addEventListener('keydown', e => {
    if (e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT') return;

    if (e.key === 'ArrowLeft' && state.current > 0) void selectRecipe(state.current - 1);

    if (e.key === 'ArrowRight' && state.current < state.recipes.length - 1) void selectRecipe(state.current + 1);
  });

  window.__verify = { runAudit, runSelfTest, buildReport, state };

  if (new URLSearchParams(location.search).has('audit')) void runAudit();
}

void init();
