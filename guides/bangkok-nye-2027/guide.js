(() => {
  const {esc, arrow, nye:groups, nyeLinks:urls, nyePhotos:photos, nyeMistakes:mistakes} = TAI
  const root = mistakes ? '../' : './'
  const file = location.protocol === 'file:' ? 'index.html' : ''
  const home = root + file
  const tips = root + 'mistakes/' + file
  const guide = mistakes ? home : ''
  const used = new Set()
  const icons = {
    fireworks:'M12 22v-7m0-8V2m4 7 4-4m-4 8 5 2M8 9 4 5m4 8-5 2m0-5h2m14 0h2M7 18l2-2m6 0 2 2M12 10v1',
    map:'M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
    city:'M2 21h20M4 21V9h6v12m0-15 7-3v18m0-10h4v10M7 13v1m0 3v1m6-10v1m0 3v1m0 3v1',
    cruises:'M5 18l-2-6 9-3 9 3-2 6M6 10V6h12v4m-8-4V3h4v3m-2 4v7M2 20q2 2 5 0 2 2 5 0 2 2 5 0 2 2 5 0',
    roofs:'M3 5h18l-9 10L3 5Zm9 10v6m-4 0h8M7 9h10m-5 1 5-8',
    parties:'M9 17V6l12-3v12m-12-5 12-3M9 17a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0Zm12-2a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0Z',
    dinner:'M3 18h18M4 15a8 8 0 0 1 16 0H4Zm8-8V4m-2 0h4M5 21h14',
    early:'M2 17h20M6 17a6 6 0 0 1 12 0M12 3v4M2 8l3 3m14 0 3-3M6 21h12',
    ticket:'M2 5h20v5a2 2 0 0 0 0 4v5H2v-5a2 2 0 0 0 0-4V5Zm13 0v2m0 4v2m0 4v2M6 12h5',
    train:'M5 16V6q0-3 3-3h8q3 0 3 3v10q0 2-2 2H7q-2 0-2-2Zm0-5h14M12 4v7m-4 4h1m6 0h1M8 18l-3 4m11-4 3 4',
    up:'M12 21V3m-7 7 7-7 7 7',
    out:'M5 19 19 5M6 5h13v13'
  }
  const icon = key => `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${icons[key]}"/></svg>`
  const photo = (key,hero=false) => {
    used.add(key)
    const {alt,max} = photos[key]
    const small = hero ? 800 : 360
    const path = root+'img/'+key+'-'
    return `<img src="${path}${small}.webp" srcset="${path}${small}.webp ${small}w, ${path}${max}.webp ${max}w"
      sizes="${hero?'100vw':'(max-width:600px) 110px, 260px'}" alt="${esc(alt)}" ${hero?'fetchpriority="high"':'loading="lazy" width="360" height="360"'}>`
  }
  const external = (href,label,cls='',title='') => `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer" class="${cls}" ${title?`aria-label="${esc(title)}"`:''}>${label}</a>`
  const action = (key,label,name='') => {
    const map = key.startsWith('m')
    return external(urls[key],(map ? icon('map') : '')+label+(map?'':icon('out')),map?'pin':'buy',name?label+' · '+name:'')
  }
  const help = (id,label) => `<a class="help" href="${tips}#${id}">${label} ${arrow}</a>`
  const nav = `<a href="${guide}#choose">כל הבילויים</a><a href="${guide}#fireworks">זיקוקים בחינם</a><a href="${guide}#cruises">שיט בחצות</a><a href="${mistakes?'#list':tips}">8 טעויות שכדאי להכיר</a>`
  const hero = `<div class="cover">
    ${photo(mistakes?'dusk':'night',true)}
    <div class="wrap">
      <p class="date"><time datetime="2026-12-31">יום חמישי · 31 בדצמבר 2026</time></p>
      ${mistakes?`<h1>8 טעויות בסילבסטר<br><em>בבנגקוק</em></h1>
      <p>מה עושים לפני שיוצאים, מה בודקים לפני שמשלמים ואיך חוזרים למלון אחרי חצות.</p>`:
      `<h1>סילבסטר <em>בבנגקוק</em></h1>
      <p>איפה רואים זיקוקים, באיזה שיט נשארים על המים בחצות ואיפה רוקדים עד הבוקר הראשון של 2027.</p>`}
    </div>
    <svg class="wave" viewBox="0 0 1440 54" preserveAspectRatio="none" aria-hidden="true"><path d="M0 29Q280 -8 681 27T1440 12V54H0Z"/></svg>
  </div>`
  const choice = `<nav id="choose" class="wrap choices" aria-label="סוג הבילוי">
    ${groups.map(g=>`<a href="#${g.id}">${icon(g.id)}${g.label}</a>`).join('')}
    <a class="alert" href="${tips}">${icon('ticket')}8 טעויות ${arrow}</a>
  </nav>`
  const stamp = `<div class="wrap stamp"><img src="${root}../../shared/omri.jpg" width="48" height="48" alt=""><div><b>עמרי · Thailand As Is</b><span>עודכן ב־28.12.2026 · שעון בנגקוק</span></div></div>`
  const facts = e => `<div class="facts"><span>${e.arrival?'הגעה ':e.collection?'חלוקה ':''}<bdi>${e.time}</bdi></span><strong><bdi>${e.price}</bdi></strong></div>`
  const status = e => `<p class="availability${[1,31,128].includes(e.id)?' limited':''}">${e.status}</p>`
  const actions = e => `<div class="actions">${urls['b'+e.id]?action('b'+e.id,e.action||'לכרטיסים',e.name):''}${action('m'+e.id,'למפה',e.name)}</div>`
  const feature = e => `<article class="spot">
    ${photo(e.photo)}
    <div class="heading"><p class="tag">${e.tag}</p><h3><bdi>${e.name}</bdi></h3>${facts(e)}</div>
    <div class="copy">${status(e)}<p>${e.text}</p><p class="tip">${e.tip}</p>
    ${e.help?help(e.help,e.helpText):''}</div>${actions(e)}
  </article>`
  // Original spot illustrations for experiences without a licensed venue photo.
  const art = {
    vue:'<path d="M25 34h52L51 61Z" fill="#f98c71"/><path d="M51 61v20M37 81h28M48 49l19-30h9"/><circle cx="33" cy="33" r="11" fill="#ffce67"/><path d="m33 23 1 20m-10-9 19-2"/>',
    spectrum:'<path d="M25 23h15v27a7.5 7.5 0 0 1-15 0ZM60 23h15v27a7.5 7.5 0 0 1-15 0Z" fill="#eda85e"/><path d="M25 34h15M60 34h15M32 58v20m-9 0h18m27-20v20m-9 0h18M50 12v8m-8-7 3 6m13-6-3 6"/>',
    whiteparty:'<circle cx="51" cy="34" r="18" fill="#f89b78"/><path fill="#fff7dd" d="M19 50h62L50 32Zm5 7h52v6H24zm3 6v16h6V63m14 0v16h6V63m14 0v16h6V63M19 82h62"/>',
    sax:'<path d="M21 24h15q10 0 10 12v28q0 11 9 11t9-11V51H56l15-16 14 16h-9v13Q76 87 55 87T34 64V36H21Z" fill="#edb459"/><path d="M31 45h8m-8 9h8m-8 9h8m25-36v-9l13-4v9"/><circle cx="61" cy="27" r="3"/><circle cx="74" cy="23" r="3"/>',
    warehouse:'<path d="M19 78V39L50 17l31 22v39Z" fill="#b24847"/><path d="M30 78V44h40v34M32 46l17 31 19-31M50 47v28M12 80h76"/><circle cx="50" cy="32" r="5" fill="#ffca69"/>',
    tempo:'<circle cx="48" cy="51" r="32" fill="#182440"/><circle cx="48" cy="51" r="12" fill="#f58865"/><circle cx="48" cy="51" r="2"/><path d="M24 51q1-21 23-24M30 51q0-16 17-18M49 75q16-1 22-17M84 21v35L66 74l-4-4 6-6"/>',
    house:'<path d="M18 66V48a32 32 0 0 1 64 0v18M25 50a25 25 0 0 1 50 0"/><rect x="16" y="51" width="16" height="27" rx="6" fill="#ff966b"/><rect x="68" y="51" width="16" height="27" rx="6" fill="#ff966b"/><path d="M40 59v7m7-16v24m7-19v14m7-9v5"/>',
    finch:'<path fill="#d36850" d="M17 51h66q-5 27-33 27T17 51Z"/><path d="M29 51q22-23 42 0M25 80h50M36 33q-9-7 0-14m13 12q-9-9 0-18m13 18q-6-7 2-13M21 59h58M26 62l8 8 8-8 8 8 8-8 8 8 7-8"/>',
    cinema:'<path d="M14 63a36 36 0 0 1 72 0Z" fill="#bd6049"/><path d="M28 63q0-29 22-36 22 7 22 36M19 72h62M25 80h50"/><path fill="#fff4ce" d="M45 40v16l13-8Z"/>',
    clock:'<circle cx="47" cy="47" r="32" fill="#142541"/><path d="M47 21v6m-26 20h6m20 26v-6m26-20h-6M47 34v13l-14-9"/><path fill="#ef8265" d="M53 55h36L71 72Z"/><path d="M71 72v14m-9 0h18"/>'
  }
  function thumb(key){
    if(photos[key]) return photo(key)
    return `<svg class="art" aria-hidden="true" viewBox="0 0 100 100">
      <path fill="var(--ink)" d="M0 0h100v100H0z"/>
      <path fill="#283958" d="M0 88 100 50v50H0Z"/>
      <path fill="#ffda8f" d="m15 15 2 6 6 2-6 2-2 6-2-6-6-2 6-2zm68 59 2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/>
      <g stroke="#ffdf9f" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none">${art[key]}</g>
    </svg>`
  }
  const row = (e,open) => `<details class="option"${open?' open':''}>
    <summary>${thumb(e.thumb)}<bdi>${e.name}</bdi>${facts(e)}<span class="plus" aria-hidden="true"></span></summary>
    <div>${status(e)}<p>${e.text}</p>${e.tip?`<p class="tip">${e.tip}</p>`:''}${actions(e)}</div>
  </details>`
  function group(g,i){
    const featured = g.items.filter(e=>e.photo)
    const others = g.items.filter(e=>!e.photo)
    return `<section class="chapter" id="${g.id}"><div class="wrap">
      <div class="chapter-head"><span aria-hidden="true">0${i+1}</span><h2>${g.title}</h2>${icon(g.id)}</div>
      <p class="intro">${g.intro}</p>${g.help?help(g.help,g.helpText):''}
      ${featured.length?`<div class="spots ${featured.length===1?'solo':''}">${featured.map(feature).join('')}</div>`:''}
      ${others.length?`<div class="options">${others.map((e,j)=>row(e,!featured.length && j===0)).join('')}</div>`:''}
      ${g.id==='cruises'?`<div class="more">${action('boats','למחירים ולמלאי לפי ספינה')}</div>`:''}
      ${g.id==='fireworks'?`<aside class="cross">${icon('map')}<p><b>צריכים לחצות את הנהר?</b> מ־23:20 ועד סוף הזיקוקים נעצר המעבר גם למעבורות בקטע שבין Wat Thong Thammachat לגשר טקסין. עברו גדה מבעוד מועד.</p>${help('crossing','לפרטים')}</aside>`:''}
    </div></section>`
  }
  const index = () => `${choice}${stamp}
    <p class="wrap fine">המחירים בבאט לאדם, אלא אם צוין מחיר לקבוצה. הסימון <bdi>++</bdi> מציין תוספת שירות ומס. המלאי משתנה ומקום מובטח רק אחרי אישור ההזמנה.</p>
    ${groups.map(group).join('')}
    <div class="wrap endlink"><a class="buy" href="${tips}">8 טעויות שכדאי להכיר לפני שיוצאים ${arrow}</a></div>`
  const warning = (m,i) => `<section id="${m.id}" class="warning">
    <div class="count">0${i+1}</div><div class="story">
    <h2>${m.title}</h2><p class="risk">${m.risk}</p>
    <h3>מה עושים?</h3><p>${m.fix}</p>
    ${m.steps?`<dl>${m.steps.map(([title,text])=>`<div><dt><bdi>${title}</bdi></dt><dd>${text}</dd></div>`).join('')}</dl>`:''}
    <p class="tip">${m.note}</p>
    <div class="actions">${m.links.map(([key,label])=>key.startsWith('#')?`<a class="help" href="${home}${key}">${label} ${arrow}</a>`:action(key,label)).join('')}</div>
    </div><div class="visual">${thumb(m.photo||m.art)}</div>
  </section>`
  const advice = () => `<div class="wrap advice"><a href="${home}" class="back">${arrow} לכל הבילויים בבנגקוק</a>
    <nav id="list" aria-label="דילוג לטעות">${mistakes.map((m,i)=>`<a href="#${m.id}">${icon(m.icon)}${['ICONSIAM','איפה עומדים','מוניות ורכבות','הזמנה מראש','שיט','חציית הנהר','CentralWorld','כרטיס לגג'][i]}</a>`).join('')}</nav>
    ${mistakes.map(warning).join('')}</div>${stamp}
    <div class="wrap endlink"><a class="buy" href="${home}">בחזרה למדריך הבילויים ${arrow}</a></div>`
  const credits = () => `<details class="wrap credits"><summary>צילומים ורישיונות שימוש</summary>
    <p>צילומי ארכיון מ־Wikimedia Commons. התמונות הותאמו לגודל המסך, נחתכו ונדחסו. כל עיבוד מופץ ברישיון המקורי שמופיע לידו.</p>
    <ul>${[...used].map(k=>{const p=photos[k];return `<li>${external(p.src,esc(p.alt))} · <bdi>${esc(p.by)}</bdi> · ${external(p.url,p.license)}</li>`}).join('')}</ul></details>`
  const footerLinks=groups.map(g=>`<li><a href="${guide}#${g.id}">${g.label}</a></li>`).join('')
  document.body.innerHTML = TAI.header(home,nav)+`<main id="main">${hero}${mistakes?advice():index()}${credits()}</main>`+
    TAI.footer(root+'../christmas-2026/'+file,root+'../../',footerLinks).replace('יעדים','בילויים')
  const header = document.querySelector('[data-header]')
  header.querySelector('.menu').insertAdjacentHTML('beforebegin',
    `<a class="jump" href="${mistakes?'#list':'#choose'}">${icon('up')}${mistakes?'לרשימה':'לבילויים'}</a>`)
  TAI.nav(header)
  const anchor = location.hash === '#traffic' ? 'return' : location.hash.slice(1)
  if(anchor) document.getElementById(anchor)?.scrollIntoView({behavior:'instant'})
})()
