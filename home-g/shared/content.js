/* Thailand As Is — content layer (prototype).
   Everything a page shows comes from here, so a new guide, region or photo is a data change, not a layout change.
   demo:true  = placeholder content for the prototype only, shown with a "לדוגמה" label.
   temp:true  = temporary licensed photo (Unsplash License), to be replaced with Omri's own photography. */
window.TAI = window.TAI || {};

TAI.content = {
  site: {
    name: 'Thailand As Is',
    handle: '@omri.aviam',
    instagram: 'https://www.instagram.com/omri.aviam/',
    tagline: 'תאילנד, כמו שהיא'
  },

  nav: [
    { id: 'guides', label: 'מדריכים', href: '#guides' },
    { id: 'map', label: 'מפה', href: '#map' },
    { id: 'about', label: 'עליי', href: '#about' }
  ],

  /* Travel regions. Map geometry lives in map-data.js under the same ids.
     season = recommended months (1–12). DEMO values: to be confirmed from a verified source. */
  seasonDemo: true,
  regions: [
    { id: 'north',   name: 'הצפון',          en: 'North',            img: 'cm-house.jpg',    line: 'הרים, מקדשי עץ ודרכים מתפתלות', season: [11, 12, 1, 2] },
    { id: 'isan',    name: 'איסאן',          en: 'Isan',             img: 'rice-aerial.jpg', line: 'שדות אורז, אוכל חריף ומעט מאוד תיירים', season: [11, 12, 1, 2] },
    { id: 'central', name: 'בנגקוק והמרכז',  en: 'Bangkok & Central', img: 'own-canalhouses.jpg', line: 'תעלות, שווקים ועיר שלא נגמרת', season: [11, 12, 1, 2] },
    { id: 'east',    name: 'המזרח',          en: 'East',             img: 'kohtao-dock.jpg', line: 'איים שקטים קרוב לבנגקוק', season: [11, 12, 1, 2, 3, 4] },
    { id: 'andaman', name: 'חוף אנדמן',      en: 'Andaman coast',    img: 'longtails.jpg',   line: 'צוקי גיר, סירות זנב ארוך ושקיעות', season: [11, 12, 1, 2, 3, 4] },
    { id: 'gulf',    name: 'איי המפרץ',      en: 'Gulf islands',     img: 'kohtao-bay.jpg',  line: 'קו פנגן, קו טאו וקו סמוי', season: [2, 3, 4, 5, 6, 7, 8] }
  ],

  /* Content items of any type: guide, place, route, story, essential… One schema, many places on the site. */
  items: [
    {
      id: 'bangkok-cat-boat', type: 'guide', status: 'published',
      title: 'שייט החתולים בשוק הואה טאקה',
      short: 'שייט החתולים',
      excerpt: 'חצי יום בשוק עתיק על התעלה, קרוב לשדה התעופה. מושלם ליום האחרון בתאילנד.',
      region: 'central', place: 'הואה טאקה, בנגקוק', pin: 'huatakhe',
      coords: '13.7290° N, 100.7519° E',
      facts: [['שיט', '16:00 · 16:40 · 17:20'], ['זמן', 'חצי יום'], ['איפה', 'שוק הואה טאקה']],
      img: 'own-hero.jpg', imgWide: 'own-boatcats.jpg',
      href: 'https://omriaviam.github.io/bangkok-cat-boat/'
    },
    { id: 'demo-chiangmai', type: 'guide', demo: true, title: 'בוקר בעיר העתיקה של צ׳יאנג מאי', short: 'צ׳יאנג מאי', region: 'north', place: 'צ׳יאנג מאי', pin: 'chiangmai', coords: '18.7883° N, 98.9853° E', img: 'cm-temple.jpg', excerpt: 'מקדשי עץ, קפה בסמטאות ושוק שמתחיל לפני הזריחה.' },
    { id: 'demo-pai',       type: 'route', demo: true, title: 'הדרך לפאי, עיקול אחרי עיקול', short: 'הדרך לפאי', region: 'north', place: 'פאי', pin: 'pai', coords: '19.3583° N, 98.4410° E', img: 'moto-baskets.jpg', excerpt: 'מסלול אופנוע בהרים, עם עצירות שלא מופיעות בשלטים.' },
    { id: 'demo-isan',      type: 'story', demo: true, title: 'שבוע באיסאן בלי לפגוש תייר', short: 'איסאן', region: 'isan', place: 'קון קאן', pin: 'khonkaen', coords: '16.4419° N, 102.8360° E', img: 'rice-person.jpg', excerpt: 'שדות אורז, שווקים כפריים והאוכל הכי חריף בתאילנד.' },
    { id: 'demo-khaosok',   type: 'place', demo: true, title: 'לישון על האגם בחאו סוק', short: 'חאו סוק', region: 'andaman', place: 'חאו סוק', pin: 'khaosok', coords: '8.9128° N, 98.5296° E', img: 'khaosok-huts.jpg', excerpt: 'בקתות צפות, ערפל בבוקר וג׳ונגל מסביב.' },
    { id: 'demo-phangan',   type: 'guide', demo: true, title: 'קו פנגן מחוץ לעונת המסיבות', short: 'קו פנגן', region: 'gulf', place: 'קו פנגן', pin: 'phangan', coords: '9.7319° N, 100.0136° E', img: 'kohtao-bay.jpg', excerpt: 'חופים שקטים בצד הצפוני של האי.' },
    { id: 'demo-yaowarat',  type: 'place', demo: true, title: 'לילה ביאוורט', short: 'צ׳יינה טאון', region: 'central', place: 'בנגקוק', pin: 'bangkok', coords: '13.7400° N, 100.5091° E', img: 'yaowarat-neon.jpg', excerpt: 'דוכני אוכל, שלטי ניאון ותורים שכדאי לעמוד בהם.' },
    { id: 'demo-kohchang',  type: 'place', demo: true, title: 'קו צ׳אנג בשבוע של גשם', short: 'קו צ׳אנג', region: 'east', place: 'קו צ׳אנג', pin: 'kohchang', coords: '12.0500° N, 102.3500° E', img: 'kohtao-dock.jpg', excerpt: 'מה עושים כשהים סגור והג׳ונגל פתוח.' }
  ],

  /* "Worth a stop" strip: small, photo-led experiences. All demo until Omri adds his own. */
  stops: [
    { title: 'אוכל רחוב אחרי חצות', place: 'בנגקוק', img: 'street-cook.jpg', demo: true },
    { title: 'סירות זנב ארוך בריילי', place: 'קראבי', img: 'longtails.jpg', demo: true },
    { title: 'המקדש הלבן', place: 'צ׳יאנג ראי', img: 'white-temple.jpg', demo: true },
    { title: 'שוק לילה בבנגקוק', place: 'בנגקוק', img: 'market-day.jpg', demo: true },
    { title: 'ואט פו בבוקר מוקדם', place: 'בנגקוק', img: 'wat-pho.jpg', demo: true },
    { title: 'סמטאות עם אופנועים', place: 'בנגקוק', img: 'moto-road.jpg', demo: true },
    { title: 'חאו סוק מלמעלה', place: 'סוראט תאני', img: 'khaosok-lake.jpg', demo: true }
  ],

  /* "As Is": what the internet shows vs what you will find. Demo pair until Omri shoots his own. */
  compare: {
    title: 'מה שמראים לכם, ומה שבאמת מחכה',
    before: { img: 'maya-aerial.jpg', label: 'בתמונות' },
    after:  { img: 'maya-crowd.jpg',  label: 'בשטח' },
    place: 'מאיה ביי, קו פי פי', demo: true
  },

  about: {
    name: 'עמרי',
    img: 'own-omri.jpg',
    imgAlt: 'עמרי שותה מאגוז קוקוס',
    text: 'אני מטייל בתאילנד ומחפש את מה שלא מופיע בברושורים: שוק בלי תיירים, שייט עם חתולים, דרך צדדית שנגמרת בנוף. כאן אני כותב את מה שלמדתי בשטח, בלי לייפות.',
    /* Metrics stay empty until Omri gives real numbers. Never fill with guesses. */
    metrics: [
      { value: null, label: 'שנים בתאילנד' },
      { value: null, label: 'מחוזות שביקרתי' },
      { value: 1, label: 'מדריך באתר' }
    ]
  },

  /* Photo manifest. temp:true photos are Unsplash License placeholders. own:true are Omri's. */
  assets: {
    'khaosok-boat.jpg':  { alt: 'סירה בין צוקי גיר באגם צ׳או לאן', temp: true, src: 'https://unsplash.com/photos/sydwCr54rf0' },
    'longtails.jpg':     { alt: 'סירות זנב ארוך על חוף בקראבי', temp: true, src: 'https://unsplash.com/photos/jWKk-0ZBUyg' },
    'moto-baskets.jpg':  { alt: 'רוכב אופנוע עם סלי נצרים בדרך כפרית', temp: true, src: 'https://unsplash.com/photos/rS79mXPuQaY' },
    'street-cook.jpg':   { alt: 'מבשלת בדוכן אוכל רחוב', temp: true, src: 'https://unsplash.com/photos/QAkqxrH6mvc' },
    'chinatown.jpg':     { alt: 'רחוב בצ׳יינה טאון של בנגקוק', temp: true, src: 'https://unsplash.com/photos/rH1aA4TqGms' },
    'yaowarat-neon.jpg': { alt: 'שלטי ניאון בצ׳יינה טאון בלילה', temp: true, src: 'https://unsplash.com/photos/wj8_hFKte5o' },
    'cm-temple.jpg':     { alt: 'גג מקדש בערפל', temp: true, src: 'https://unsplash.com/photos/Mcw7iFvOjdQ' },
    'cm-house.jpg':      { alt: 'מקדש עץ בין עצים בצפון', temp: true, src: 'https://unsplash.com/photos/F07KhNovxRk' },
    'white-temple.jpg':  { alt: 'המקדש הלבן בצ׳יאנג ראי', temp: true, src: 'https://unsplash.com/photos/YKBlVWPHPbQ' },
    'rice-aerial.jpg':   { alt: 'שדות אורז מלמעלה', temp: true, src: 'https://unsplash.com/photos/ax0bGeinzBU' },
    'rice-person.jpg':   { alt: 'אדם בשדה מול הרים', temp: true, src: 'https://unsplash.com/photos/udexjDRGVa8' },
    'kohtao-dock.jpg':   { alt: 'מפרץ טורקיז מלמעלה', temp: true, src: 'https://unsplash.com/photos/UxzDksvcWcY' },
    'kohtao-bay.jpg':    { alt: 'סירות במפרץ טרופי', temp: true, src: 'https://unsplash.com/photos/SuFimgQSTxQ' },
    'maya-aerial.jpg':   { alt: 'מפרץ מאיה ריק מלמעלה', temp: true, src: 'https://unsplash.com/photos/TejFa7VW5e4' },
    'maya-crowd.jpg':    { alt: 'חוף מאיה ביי עם מבקרים', temp: true, src: 'https://unsplash.com/photos/5CzWvIQRlVo' },
    'khaosok-huts.jpg':  { alt: 'בקתות צפות באגם', temp: true, src: 'https://unsplash.com/photos/YcXOWbWk8-U' },
    'khaosok-lake.jpg':  { alt: 'אגם בין הרים', temp: true, src: 'https://unsplash.com/photos/tQDPAluPM74' },
    'wat-pho.jpg':       { alt: 'צריחי ואט פו', temp: true, src: 'https://unsplash.com/photos/qeibBI7w4fQ' },
    'market-day.jpg':    { alt: 'דוכן אוכל בשוק לילה', temp: true, src: 'https://unsplash.com/photos/tzpyIQ7tsHs' },
    'moto-road.jpg':     { alt: 'סמטה עם אופנועים', temp: true, src: 'https://unsplash.com/photos/dKsHQIXW-FY' },
    'tuktuk-blue.jpg':   { alt: 'טוק טוק ברחוב מואר', temp: true, src: 'https://unsplash.com/photos/7b-tBs-hgzo' },
    'conical-hat.jpg':   { alt: 'דוכן שוק מלמעלה', temp: true, src: 'https://unsplash.com/photos/m9BBVrPl87M' },
    'phiphi-boats.jpg':  { alt: 'סירות במפרץ פי פי', temp: true, src: 'https://unsplash.com/photos/BU6lABNbTpA' },
    'grill.jpg':         { alt: 'שיפודים על גריל', temp: true, src: 'https://unsplash.com/photos/zAP1h56U5Lk' },
    'own-hero.jpg':      { alt: 'עמרי וחתול על סירה בתעלה', own: true },
    'own-boatcats.jpg':  { alt: 'חתולים על חרטום סירה בשוק הואה טאקה', own: true },
    'own-canalhouses.jpg': { alt: 'בתי עץ על התעלה בהואה טאקה', own: true },
    'own-omri.jpg':      { alt: 'עמרי שותה מאגוז קוקוס', own: true },
    'own-omriboat.jpg':  { alt: 'עמרי וחתול שחור על סירה', own: true },
    'own-flea.jpg':      { alt: 'דגים על הגריל בשוק', own: true }
  }
};
