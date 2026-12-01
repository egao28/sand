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
  else. The labels, the notes, `lately`, `updated` and the credit are written
  lowercase here because that is how they are meant to read; titles and
  creators are written the way their names are actually spelled. Both are
  rendered verbatim.
*/

import untermRadCover from '../assets/now/unterm-rad.jpg'
import martyrCover from '../assets/now/martyr.jpg'
import youCanSeeEverythingCover from '../assets/now/you-can-see-everything.jpg'
import laBolaNegraCover from '../assets/now/la-bola-negra.jpg'
import fuzaoCover from '../assets/now/fuzao.jpg'
import gravityCover from '../assets/now/gravity.jpg'

export const nowContent = {
  title: 'now',

  /* Maintained by hand, on purpose. It says when this page was last true, not
     what day it is being read — `new Date()` here would make the page claim to
     be current every morning without a word of it having changed. */
  updated: 'updated november 2026',

  /* Six entries, read in pairs: the grid is two columns on a wide screen and
     one on a narrow one, and this order is the reading order in both.

     `note` is the whole of the comment — there is no "my take" or "verdict"
     label above it. Two entries have none, because they have not been finished
     and there is nothing to say yet; those render the title and creator and
     stop rather than being given something to say. */
  items: [
    {
      id: 'unterm-rad',
      label: 'just finished',
      title: 'Unterm Rad',
      creator: 'Hermann Hesse',
      note: "some of the things he describes remind me what i'm scared about. but it's very accessible and easy to read.",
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
      note: 'product of everyone wanting to be completely right and objective.',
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
      note: 'this album makes me feel 浮躁 and irrational.',
      cover: fuzaoCover,
      shape: 'square',
    },
    {
      id: 'gravity',
      label: 'favorites (for now)',
      title: 'Gravity',
      creator: 'Galdive',
      note: 'reminds me of coming home from elementary school and watching tom and jerry. makes me really nostalgic.',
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
