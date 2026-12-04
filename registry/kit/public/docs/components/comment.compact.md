# Comment (`.z-comment`)

> Comment threads with avatar, header, meta, and body sections, nested replies, and a highlighted primary comment.

- **Kind:** css
- **Category:** content

## Examples

### Usage

The Comment component consists of the comment itself, a comment header, including an avatar, a title and meta text, and a comment body.

```html
<article class="z-comment" tabindex="-1" role="comment">
  <header class="z-comment-header">
    <div class="display-flex items-center">
      <div class="z-comment-avatar mr" style="--mr: 2">
        <img
          src="https://api.dicebear.com/9.x/lorelei/svg?seed=Tyler Johnson"
          alt=""
        />
      </div>
      <div class="flex-1">
        <div class="z-comment-title"><a href="#">Tyler Johnson</a></div>
        <p class="z-comment-meta"><a href="#">Just posted</a></p>
      </div>
    </div>
  </header>
  <div class="z-comment-body">
    <p>
      I agree, this was a really insightful article. The historical context
      provided a great foundation for understanding the current challenges the
      company is facing.
    </p>
  </div>
</article>
```

### Primary modifier

To style a comment differently, for example to highlight it as the admin's comment, just add the `.z-comment-primary` class.

```html
<article class="z-comment z-comment-primary" tabindex="-1" role="comment">
  <header class="z-comment-header">
    <div class="display-flex items-center">
      <div class="z-comment-avatar mr" style="--mr: 2">
        <img
          src="https://api.dicebear.com/9.x/lorelei/svg?seed=John Doe"
          alt=""
        />
      </div>
      <div class="flex-1">
        <div class="z-comment-title"><a href="#">John Doe</a></div>
        <p class="z-comment-meta"><a href="#">2 hours ago</a></p>
      </div>
    </div>
  </header>
  <div class="z-comment-body">
    <p>
      This is a great article! I really enjoyed reading about the history of the
      company and the challenges they faced. The insights provided are valuable
      for anyone interested in the industry.
    </p>
  </div>
</article>
```

### Lists

Add the `.z-comment-list` class to a `<ul>` element to create a list of comments. You can nest any number of `<ul>` elements inside a comment list.

```html
<ul class="z-comment-list">
  <li>
    <article class="z-comment" tabindex="-1" role="comment">
      <header class="z-comment-header">
        <div class="display-flex items-center">
          <div class="z-comment-avatar mr" style="--mr: 2">
            <img
              src="https://api.dicebear.com/9.x/lorelei/svg?seed=John Doe"
              alt=""
            />
          </div>
          <div class="flex-1">
            <div class="z-comment-title"><a href="#">John Doe</a></div>
            <p class="z-comment-meta"><a href="#">2 hours ago</a></p>
          </div>
        </div>
      </header>
      <div class="z-comment-body">
        <p>
          This is a great article! I really enjoyed reading about the history of
          the company and the challenges they faced. The insights provided are
          valuable for anyone interested in the industry.
        </p>
      </div>
    </article>
    <ul>
      <li>
        <article class="z-comment" tabindex="-1" role="comment">
          <header class="z-comment-header">
            <div class="display-flex items-center">
              <div class="z-comment-avatar mr" style="--mr: 2">
                <img
                  src="https://api.dicebear.com/9.x/lorelei/svg?seed=Jane Smith"
                  alt=""
                />
              </div>
              <div class="flex-1">
                <div class="z-comment-title"><a href="#">Jane Smith</a></div>
                <p class="z-comment-meta"><a href="#">1 hour ago</a></p>
              </div>
            </div>
          </header>
          <div class="z-comment-body">
            <p>
              I agree, this was a really insightful article. The historical
              context provided a great foundation for understanding the current
              challenges the company is facing.
            </p>
          </div>
        </article>
      </li>
    </ul>
  </li>
  <li>
    <article class="z-comment" tabindex="-1" role="comment">
      <header class="z-comment-header">
        <div class="display-flex items-center">
          <div class="z-comment-avatar mr" style="--mr: 2">
            <img
              src="https://api.dicebear.com/9.x/lorelei/svg?seed=Sarah Johnson"
              alt=""
            />
          </div>
          <div class="flex-1">
            <div class="z-comment-title"><a href="#">Sarah Johnson</a></div>
            <p class="z-comment-meta"><a href="#">4 days ago</a></p>
          </div>
        </div>
      </header>
      <div class="z-comment-body">
        <p>
          I have a few thoughts on this article. While the historical context
          was interesting, I felt the analysis of the current challenges could
          have been more in-depth. It would have been helpful to see some
          concrete recommendations or solutions proposed.
        </p>
      </div>
    </article>
    <ul>
      <li>
        <article class="z-comment" tabindex="-1" role="comment">
          <header class="z-comment-header">
            <div class="display-flex items-center">
              <div class="z-comment-avatar mr" style="--mr: 2">
                <img
                  src="https://api.dicebear.com/9.x/lorelei/svg?seed=Alice Cooper"
                  alt=""
                />
              </div>
              <div class="flex-1">
                <div class="z-comment-title"><a href="#">Alice Cooper</a></div>
                <p class="z-comment-meta"><a href="#">1 hour ago</a></p>
              </div>
            </div>
          </header>
          <div class="z-comment-body">
            <p>
              I agree, this is a really useful feature. I can see it being great
              for managing discussions on my blog.
            </p>
          </div>
        </article>
      </li>
      <li>
        <article class="z-comment" tabindex="-1" role="comment">
          <header class="z-comment-header">
            <div class="display-flex items-center">
              <div class="z-comment-avatar mr" style="--mr: 2">
                <img
                  src="https://api.dicebear.com/9.x/lorelei/svg?seed=Sarah Miller"
                  alt=""
                />
              </div>
              <div class="flex-1">
                <div class="z-comment-title"><a href="#">Sarah Miller</a></div>
                <p class="z-comment-meta"><a href="#">30 minutes ago</a></p>
              </div>
            </div>
          </header>
          <div class="z-comment-body">
            <p>
              I'm really excited to try this out. It looks like it will make
              managing comments a breeze.
            </p>
          </div>
        </article>
      </li>
    </ul>
  </li>
</ul>
```

## Reference inventories

- [CSS Variables (24)](https://next.0build.dev/docs/components/comment/css-vars.md)
- [CSS Classes (8)](https://next.0build.dev/docs/components/comment/css-classes.md)

## Notes

- Comment is a CSS layer: `.z-comment` articles with header/body sections; nest `.z-comment-list` for replies.

## Guides

- [Introduction](https://next.0build.dev/docs/guides/introduction.md)
- [Theming](https://next.0build.dev/docs/guides/theming.md)
- [Styling with cls and stl](https://next.0build.dev/docs/guides/styling.md)
- [Translating Components](https://next.0build.dev/docs/guides/i18n.md)
- [Icon Resolution](https://next.0build.dev/docs/guides/icons.md)
- [The data-source Convention](https://next.0build.dev/docs/guides/data-source.md)
- [Openers & Triggers](https://next.0build.dev/docs/guides/triggers.md)
- [Dialog Behavior](https://next.0build.dev/docs/guides/dialogs.md)
- [Utilities](https://next.0build.dev/docs/guides/utilities.md)
- [Runtime](https://next.0build.dev/docs/guides/runtime.md)
- [Gradients](https://next.0build.dev/docs/guides/gradients.md)

## Related

- [Avatar](https://next.0build.dev/docs/components/avatar.md)
- [List](https://next.0build.dev/docs/components/list.md)
