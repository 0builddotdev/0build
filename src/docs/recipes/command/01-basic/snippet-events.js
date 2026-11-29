const palette = document.querySelector('#cmd-basic');

palette.addEventListener('z-cmd:select', (event) => {
  const { value, text, group } = event.detail;
  console.log(`Selected ${value} ("${text}") from ${group}`);

  // Keep the palette open after selection:
  // event.preventDefault();
});

palette.addEventListener('z-cmd:search', (event) => {
  console.log('Search term:', event.detail.value);
});