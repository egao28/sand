/*
  The /now page's content. One file, and the only place any of this is written:
  NowPage.jsx renders whatever is here and holds no copy of its own.

  ------------------------------------------------------------------ editing --

  To change what the page says, edit the strings below. Nothing else has to
  move.

  To replace a cover:
    1. drop the image in src/assets/now/
    2. import it at the top of this file
    3. put the import on that item's `cover`

  An item with `cover: null` renders a plain reserved space the size the image
  would have taken, so the row does not collapse and no browser paints a broken
  image. See `.now-cover--empty` in src/styles/now.css. Nothing in that state is
  labelled: the page never tells a visitor that an asset is missing.

  `shape` is what that empty space is sized by, and nothing else — a cover that
  is present is drawn at its own aspect ratio, so no cover text is ever cropped.
  'portrait' is 2:3, the usual book and film poster; 'square' is a record
  sleeve.

  The covers in src/assets/now/ were supplied with the page's handoff pack.
  The three that arrived far larger than they are drawn were scaled down to
  660px on the long edge; the other three are the delivered files byte for
  byte. Originals are in Now_Page_Claude_Pack/.

  ------------------------------------------------------------------- casing --

  Deliberately mixed, and deliberately not done in CSS: a global
  `text-transform: lowercase` would take the proper nouns down with everything
  else, and a `capitalize` would do the same to the labels. Everything here is
  rendered verbatim, exactly as it is typed.

  The page title is `Now`, with the one capital. The labels, `lately`,
  `updated` and the credit stay lowercase because that is how they are meant
  to read, and titles and creators are written the way their names are
  actually spelled. The rail's own entry is a separate string in
  src/data/siteContent.js and is not affected by any of this.
*/

import untermRadCover from '../assets/now/unterm-rad.jpg'
import martyrCover from '../assets/now/martyr.jpg'
import youCanSeeEverythingCover from '../assets/now/you-can-see-everything.jpg'
import laBolaNegraCover from '../assets/now/la-bola-negra.jpg'
import fuzaoCover from '../assets/now/fuzao.jpg'
import gravityCover from '../assets/now/gravity.jpg'

export const nowContent = {
  title: 'Now',

  /* Maintained by hand, on purpose. It says when this page was last true, not
     what day it is being read — `new Date()` here would make the page claim to
     be current every morning without a word of it having changed. */
  updated: 'updated november 2026',

  /* Six entries, read in pairs: the grid is two columns on a wide screen and
     one on a narrow one, and this order is the reading order in both.

     Every entry is a label, a cover, a title and a creator, and stops there.
     The personal comments that used to sit under four of them have been taken
     off the page: `note` is null on all six, and NowPage renders nothing at
     all for a null one. The field and the markup behind it are kept rather
     than deleted — putting a string back on any entry brings its comment back
     and nothing else has to move. There is no "my take" or "verdict" label to
     go with it; there never was one. */
  items: [
    {
      id: 'unterm-rad',
      label: 'just finished',
      title: 'Unterm Rad',
      creator: 'Hermann Hesse',
      note: null,
      cover: untermRadCover,
      shape: 'portrait',
    },
    {
      id: 'martyr',
      label: 'currently reading',
      title: 'Martyr!',
      creator: 'Kaveh Akbar',
      note: null,
      cover: martyrCover,
      shape: 'portrait',
    },
    {
      id: 'you-can-see-everything',
      label: 'last watched',
      title: 'You can see everything',
      creator: 'Nathan Fielder',
      note: null,
      cover: youCanSeeEverythingCover,
      shape: 'portrait',
    },
    {
      id: 'la-bola-negra',
      label: 'want to watch next',
      title: 'La Bola Negra',
      creator: 'Javier Calvo and Javier Ambrossi',
      note: null,
      cover: laBolaNegraCover,
      shape: 'portrait',
    },
    {
      id: 'fuzao',
      label: 'on repeat',
      title: '浮躁',
      creator: '王菲',
      note: null,
      cover: fuzaoCover,
      shape: 'square',
    },
    {
      id: 'gravity',
      label: 'favorites (for now)',
      title: 'Gravity',
      creator: 'Galdive',
      note: null,
      cover: gravityCover,
      shape: 'square',
    },
  ],

  /* Full width, under the six. Its own thing, not a seventh entry: no cover,
     no creator, no label row. */
  lately: {
    label: 'lately',
    text: 'just got back from dc. walked a lot. found some really cool shops and came home with a lot of cool stuff. looking forward to winter break.',
  },

  /* The last line on the page. Split into three so the link is the word `tom`
     and not the sentence around it. */
  credit: {
    prefix: 'inspired by',
    label: 'tom',
    href: 'https://tomhcy.com/',
  },
}
