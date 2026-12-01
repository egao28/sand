import { nowContent } from '../data/nowContent.js'

/**
 * `/now` — an open shelf: what I have just read, what I am reading, what I
 * watched, what I want to watch, and what I have on.
 *
 * Every string on this page comes from src/data/nowContent.js, which is also
 * where the covers are imported. Nothing is written here, so changing what the
 * page says never means touching this file.
 *
 * The layout is the site's existing one, not a new one: `.page-shell` for the
 * left edge, the width limit and the 96px above the title, the same container
 * /about, /projects and /contact take. No card, no frame, no fill, no tilt and
 * no decoration — the entries sit on the page like the experience list on
 * /about does.
 *
 * Heading order is h1 (now) → h2 per entry label → h2 (lately). The labels are
 * headings because that is what they are: each one names the thing under it.
 */
export default function NowPage() {
  const { title, updated, items, lately, credit } = nowContent

  return (
    <main className="page page--secondary now-page">
      <section aria-labelledby="now-title">
        <div className="sec-inner page-shell now-inner">
          <h1 id="now-title" className="now-title page-shell-title">
            {title}
          </h1>
          {/* A maintained line, not today's date — see nowContent.js. */}
          <p className="now-updated">{updated}</p>

          <ul className="now-shelf">
            {items.map((item) => (
              <li key={item.id} className="now-entry">
                <h2 className="now-entry-label">{item.label}</h2>

                {/* The slot reserves its space whether or not there is an
                    image in it, so a missing cover leaves the row standing
                    rather than collapsing it to the text. `shape` is what that
                    reserve is sized by; a cover that is present keeps its own
                    proportions inside it and is never cropped to fit. */}
                <div className={`now-cover now-cover--${item.shape}`}>
                  {item.cover ? (
                    <img
                      className="now-cover-img"
                      src={item.cover}
                      // The title is right underneath, so repeating it here
                      // would have a screen reader read the same words twice.
                      // The image adds nothing the text does not already say.
                      alt=""
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    /* Deliberately empty and deliberately unlabelled: a
                       visitor is not told that an asset is missing. */
                    <span className="now-cover-empty" aria-hidden="true" />
                  )}
                </div>

                <p className="now-entry-title">{item.title}</p>
                {item.creator ? <p className="now-entry-creator">{item.creator}</p> : null}
                {/* The comment itself, with nothing introducing it. An entry
                    that has none simply stops here. */}
                {item.note ? <p className="now-entry-note">{item.note}</p> : null}
              </li>
            ))}
          </ul>

          <section className="now-lately" aria-labelledby="now-lately-label">
            <h2 id="now-lately-label" className="now-entry-label">
              {lately.label}
            </h2>
            <p className="now-lately-text">{lately.text}</p>
          </section>

          <p className="now-credit">
            {credit.prefix}{' '}
            <a
              className="now-credit-link"
              href={credit.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {credit.label}
            </a>
          </p>
        </div>
      </section>
    </main>
  )
}
