// ─────────────────────────────────────────────────────────────
// HOW TO ADD YOUR PHOTOS
// Every project has a folder: assets/work/<slug>/
// Name your images cover, 1, 2, 3, 4, 5 (any of .jpg .jpeg .png .webp .gif)
// and they show up automatically. Empty slots stay as colored blocks.
// Edit the captions below to describe each image.
// A project can instead list `sections` (title, frame shape, images),
// which the project page shows as small grouped grids. See arbor-live and toastworks.
// ─────────────────────────────────────────────────────────────

window.PROJECTS = [
  {
    slug: 'arbor-live',
    title: 'Arbor Live',
    role: 'Marketing Lead',
    date: 'Feb 2026 – Present',
    color: '#12a79a',
    dek: 'Marketing, flyers, sound, and lights for live music on campus.',
    link: { href: 'https://arborlive.stanford.edu', text: 'arborlive.stanford.edu' },
    story: [
      'I oversee marketing and visual promotion for live events, including the creation and distribution of event flyers.',
      'I coordinate load-in, setup, and strike while managing audio and lighting for live performances.',
      'I also organize and lead biweekly, campus-wide Musician Jams.'
    ],
    images: [{ file: 'cover', caption: '' }],
    // sections on the project page: shape = the frame shape for that row.
    // Each row is as many across as it has photos, so rows always fill the width. Leave a caption '' to hide it.
    sections: [
      { title: 'Flyers', shape: '3/4', images: [
        { file: 'flyer-senior-night', caption: '' },
        { file: 'flyer-halloween', caption: '' },
        { file: 'flyer-open-mic', caption: '' },
        { file: 'flyer-jam-nite', caption: '' } ] },
      { title: 'Live shows', shape: '4/3', images: [
        { file: 'show-main-stage', caption: 'Day N Mayfield annual show' },
        { file: 'show-lights', caption: 'Arbor Live Halloween show' },
        { file: 'show-sound', caption: 'Running sound/lights for Stanford Afro-Latin Jazz Ensemble' } ] },
      { title: 'Musician Jams', shape: '4/3', images: [
        { file: 'jam', caption: '' },
        { file: 'show-patio', caption: '' } ] }
    ]
  },
  {
    slug: 'nyt-for-gen-z',
    title: 'NYT for Gen Z',
    role: 'Team Project Designer, DESIGN 121',
    date: 'May 2026',
    color: '#1c6fb8',
    dek: 'A more social New York Times, without losing the trust.',
    story: [
      'We reimagined the UI of the New York Times website and app to make news more socially engaging for Gen Z while preserving journalistic trust.',
      'We conducted user research and co-creation to design a high-fidelity interactive prototype, and received project feedback from a NYT associate.'
    ],
    images: [{ file: 'cover', caption: '' }],
    sections: [
      { title: 'Process', shape: '16/10', images: [
        { file: 'sketches', caption: 'Sketching profile layouts' },
        { file: 'insights', caption: 'Edited insights' },
        { file: 'cocreation', caption: 'Co-creation' } ] }
    ]
  },
  {
    slug: 'stanford-chaparral',
    title: 'The Stanford Chaparral',
    role: 'Art Director',
    date: 'Sept 2025 – Present',
    color: '#ec1e8c',
    dek: 'Visual direction for the third-oldest collegiate humor magazine in the U.S.',
    story: [
      'I lead visual direction for the third-oldest collegiate humor magazine in the U.S., developing cover illustrations, graphics, and page layouts from idea to quarterly publication.'
    ],
    images: [],   // no single cover; the covers row below leads
    sections: [
      // collage: covers cut out of the photos and scattered. x, w = % of the column; y = % of the column width; r = tilt
      { title: '', layout: 'collage', height: 96, images: [
        { file: 'cover-jollywood', ar: 0.727, x: 1,  y: 4,  w: 30, r: -5 },
        { file: 'cut-dangerous',   ar: 0.735, x: 34, y: 0,  w: 29, r: 3 },
        { file: 'cut-americana',   ar: 0.771, x: 67, y: 6,  w: 31, r: -2 },
        { file: 'cut-join',        ar: 0.931, x: 6,  y: 50, w: 33, r: 3 },
        { file: 'cut-cool',        ar: 0.777, x: 42, y: 47, w: 29, r: -4 },
        { file: 'cut-roses',       ar: 0.5,   x: 75, y: 49, w: 22, r: 5 } ] }
    ]
  },
  {
    slug: 'marching-band',
    title: 'Stanford Marching Band',
    role: 'Graphix Lead, LSJUMB',
    date: 'Sept 2026 – Present',
    color: '#ee3a37',
    dek: 'Scripts, formations, props, and Jumbotron graphics for Stanford Stadium.',
    story: [
      'I’m the designated script writer, formation and prop designer, and announcer for pregame and halftime shows at football games in Stanford Stadium.',
      'I work alongside Stanford Athletics to approve concepts, create graphics for the Jumbotron, and announce scripts live at games.'
    ],
    images: [{ file: 'game-halftime', caption: '' }],
    sections: [
      // graphics: jumbotron banners stacked in a column, flyers beside them
      { title: 'Graphics', layout: 'graphics', images: [
        { file: 'jumbo-bark-blast', caption: '', shape: '11/4', stack: true },
        { file: 'jumbo-honey-cannon', caption: '', shape: '11/4', stack: true },
        { file: 'jumbo-pollen-missile', caption: '', shape: '11/4', stack: true },
        { file: 'jumbo-splinter-throw', caption: '', shape: '11/4', stack: true },
        { file: 'flyer-silly-billy', caption: '', shape: '1240/1754' },
        { file: 'flyer-flowchart', caption: '', shape: '1240/1754' } ] },
      // random: shows one at a time, with a button that swaps in another
      { title: 'Fieldcharts', shape: '1285/776', random: 'RANDOM FIELDCHART!', images: [
        { file: 'fieldchart-1' }, { file: 'fieldchart-2' }, { file: 'fieldchart-3' }, { file: 'fieldchart-4' }, { file: 'fieldchart-5' }, { file: 'fieldchart-6' }, { file: 'fieldchart-7' }, { file: 'fieldchart-8' }, { file: 'fieldchart-9' }, { file: 'fieldchart-10' }, { file: 'fieldchart-11' }, { file: 'fieldchart-12' }, { file: 'fieldchart-13' }, { file: 'fieldchart-14' }, { file: 'fieldchart-15' }, { file: 'fieldchart-16' } ] },
      // no title; rows = how many photos go in each row, so every row fills the width
      { title: '', shape: '4/3', rows: [4, 3], images: [
        { file: 'game-stadium', caption: '' },
        { file: 'game-sunset', caption: '' },
        { file: 'game-pressbox', caption: '' },
        { file: 'game-field', caption: '' },
        { file: 'prop-1', caption: '' },
        { file: 'prop-2', caption: '' },
        { file: 'game-rehearsal', caption: '' } ] }
    ]
  },
  {
    slug: 'toastworks',
    title: 'Toastworks',
    role: 'Cofounder & Creative Direction',
    date: 'Jan – Dec 2025',
    color: '#f2e100',
    dek: 'Food and relationships, served at a Toast Bar.',
    story: [
      'I co-launched a Stanford d.school-affiliated project merging food and relationships through interactive social experiences.',
      'I facilitated relationship-building activities and manned the Toast Bar at Satellite Session pop-up events.'
    ],
    images: [{ file: 'cover', caption: '', fit: 'contain', bg: 'haze' }],
    sections: [
      { title: 'The Toast Bar', shape: '4/5', images: [
        { file: 'bar-cart', caption: 'The Toast Bar' },
        { file: 'bar-team', caption: 'The team at the d.school' },
        { file: 'posters', caption: 'Toast posters' } ] },
      { title: 'Satellite Session pop-up', shape: '4/3', images: [
        { file: 'popup-1', caption: 'Setting the table' },
        { file: 'popup-2', caption: 'Making toast' },
        { file: 'popup-3', caption: 'Relationship-building activities' } ] }
    ]
  },
  {
    slug: 'atmo-air-monitoring',
    title: 'Air Monitoring with ATMO®',
    role: 'Research Assistant, SDSU Research Foundation',
    date: 'Mar 2023 – Aug 2024',
    color: '#8dc63f',
    dek: 'A personal air monitoring toolkit for wider public access to air data.',
    story: [
      'I oversaw a study in partnership with ATMO® on the development of a personal air monitoring toolkit and mobile application, allowing greater public access to air monitoring in indoor and outdoor locations.',
      'I personally engaged with local lawmakers and spoke at public workshops hosted by CalEPA, presenting research and community concerns.'
    ],
    images: [{ file: 'cover', caption: '' }],
    sections: [
      // fit: every photo keeps its own shape and the row lines up at one height, filling the width
      { title: 'Research', layout: 'fit', images: [
        { file: 'app-score', caption: 'Dashboard (beta)', ar: 0.462 },
        { file: 'app-map', caption: 'Personal exposure map (beta)', ar: 0.462 },
        { file: 'notes', caption: '', ar: 0.98 } ] }
    ]
  }
];

// Fill a .frame with assets/<dir>/<file>.<ext>, trying common extensions.
// If none exist, the frame stays a colored block with a note saying where the file goes.
window.fillFrame = (frame, dir, img, base) => {
  const exts = ['jpg', 'jpeg', 'png', 'webp', 'gif', 'JPG', 'JPEG', 'PNG'];
  const path = `${base}assets/${dir}/${img.file}`;
  frame.innerHTML = `<span class="hint">add ${path.replace(base, '')}.jpg</span>`;
  const el = new Image();
  el.alt = img.caption || '';
  if (img.fit === 'contain') el.className = 'contain';
  if (img.bg) frame.classList.add(img.bg);   // e.g. 'haze': white with a soft rainbow glow (styles.css)
  let i = 0;
  el.onerror = () => { if (++i < exts.length) el.src = `${path}.${exts[i]}`; };
  el.onload = () => {
    frame.classList.add('filled'); frame.prepend(el);
    if ('natural' in frame.dataset) frame.style.aspectRatio = el.naturalWidth / el.naturalHeight;
  };
  el.src = `${path}.${exts[0]}`;
};

// ─────────────────────────────────────────────────────────────
// ART + FUN: your main art pieces live in assets/art/.
// Name them 1, 2, 3 ... (any of .jpg .jpeg .png .webp .gif) and they appear
// on the collage board. Add more lines here for more pieces.
// ─────────────────────────────────────────────────────────────
window.ART = [
  { file: '1' }, { file: '2' }, { file: '3' }, { file: '4' },
  { file: '5' }, { file: '7' }, { file: '8' }
];

// Sketches in assets/sketches/, colored in as the moving background wall.
window.SKETCHES = [
  'sketch6', 'sketch24', 'sketch13', 'sketch31', 'sketch26', 'sketch37', 'sketch42', 'sketch12',
  'sketch33', 'sketch47', 'sketch2', 'sketch41', 'sketch23', 'sketch10', 'sketch36', 'sketch49',
  'sketch4', 'sketch38', 'sketch1', 'sketch3', 'sketch5', 'sketch7', 'sketch8', 'sketch9',
  'sketch11', 'sketch14', 'sketch15', 'sketch16', 'sketch17', 'sketch18', 'sketch19', 'sketch20',
  'sketch21', 'sketch22', 'sketch25', 'sketch27', 'sketch28', 'sketch29', 'sketch30', 'sketch32',
  'sketch34', 'sketch35', 'sketch39', 'sketch40', 'sketch43', 'sketch44', 'sketch45', 'sketch46',
  'sketch48'
];
