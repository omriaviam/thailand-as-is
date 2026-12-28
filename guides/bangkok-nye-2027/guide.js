(() => {
  const {esc, arrow, nye:groups, nyeLinks:urls, nyePhotos:photos, nyeMistakes:mistakes, nyeClock:clock} = TAI
  const page = document.body.dataset.page || ''
  const root = page ? '../' : './'
  const file = location.protocol === 'file:' ? 'index.html' : ''
  const home = root + file
  const path = id => root + id + '/' + file
  const tips = page === 'mistakes' ? '' : path('mistakes')
  // Links published before every category had its own page.
  if(!page && groups.some(g=>'#'+g.id===location.hash)) return location.replace(path(location.hash.slice(1)))

  // Keep ranges such as 6–13 and prices such as 9,500++ left to right inside Hebrew sentences.
  const ltr = s => s.replace(/\d[\d,:.]*(?:–\d[\d,:]*|\+{1,2})/g,'<bdi class="n">$&</bdi>')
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
    mistakes:'M12 3 2 20h20L12 3Zm0 6v5m0 3v.2',
    ticket:'M2 5h20v5a2 2 0 0 0 0 4v5H2v-5a2 2 0 0 0 0-4V5Zm13 0v2m0 4v2m0 4v2M6 12h5',
    train:'M5 16V6q0-3 3-3h8q3 0 3 3v10q0 2-2 2H7q-2 0-2-2Zm0-5h14M12 4v7m-4 4h1m6 0h1M8 18l-3 4m11-4 3 4',
    share:'M15 5a3 3 0 1 0 6 0 3 3 0 1 0-6 0ZM3 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0Zm12 7a3 3 0 1 0 6 0 3 3 0 1 0-6 0Zm-6-8 6-4m-6 6 6 4',
    chevron:'m6 9 6 6 6-6',
    out:'M5 19 19 5M6 5h13v13'
  }
  const icon = key => `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${icons[key]}"/></svg>`
  const photo = (key,{hero=false,sizes='(max-width:610px) 34vw, 260px',eager=false}={}) => {
    used.add(key)
    const {alt,max} = photos[key]
    const small = hero ? 800 : 360
    const src = n => `${root}img/${key}-${n}.webp`
    return `<img src="${src(small)}" srcset="${src(small)} ${small}w, ${src(max)} ${max}w" sizes="${hero?'100vw':sizes}" alt="${esc(alt)}"
      ${hero?'width="1500" height="1001"':'width="360" height="360"'} ${hero||eager?'fetchpriority="high"':'loading="lazy"'} decoding="async">`
  }
  const external = (href,label,cls='',title='') => `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer" class="${cls}" ${title?`aria-label="${esc(title)}"`:''}>${label}</a>`
  const action = (key,label,name='') => {
    const map = key.startsWith('m')
    return external(urls[key],(map ? icon('map') : '')+label+(map?'':icon('out')),map?'pin':'buy',name?label+' · '+name:'')
  }
  const help = (id,label) => `<a class="help" href="${tips}#${id}">${label} ${arrow}</a>`

  /* ---------- festive drawings: a firework built from kranok flames, the river skyline, paper flags ---------- */
  const flame = 'M0 0C-7-9-7-20 3-34 1-25 9-19 7-9 6-4 3-1 0 0Z'
  const ring = (n,r,scale,fill,turn=0) => Array.from({length:n},(_,i)=>`<path d="${flame}" fill="${fill}" transform="rotate(${turn+i*360/n}) translate(0 ${-r}) scale(${scale})"/>`).join('')
  const dots = (n,r,size,fill,turn=0) => Array.from({length:n},(_,i)=>`<circle r="${size}" cy="${-r}" fill="${fill}" transform="rotate(${turn+i*360/n})"/>`).join('')
  const burst = cls => `<svg class="burst ${cls}" viewBox="-100 -100 200 200" aria-hidden="true"><g>${ring(8,16,.7,'#fff3d1')}${ring(12,40,.95,'currentColor',15)}${dots(12,84,2.3,'currentColor')}${dots(24,94,1.1,'#fff3d1',7.5)}</g></svg>`
  const wreath = `<svg class="wreath" viewBox="-200 -200 400 400" aria-hidden="true">
    <g class="in">${ring(24,130,.8,'#ffda8f')}</g><g class="mid">${ring(24,150,.98,'var(--spark)',7.5)}</g><g class="far">${dots(24,190,2.6,'#ffda8f')}${dots(24,181,1.5,'#fff3d1',7.5)}</g></svg>`
  const prang = (x,h,w) => {
    const steps = [[1,0],[.86,.07],[.86,.13],[.66,.17],[.6,.3],[.46,.33],[.38,.5],[.27,.54],[.21,.72],[.12,.77],[.05,.86],[.02,1]]
    const side = s => steps.map(([a,b])=>`${(x+s*a*w).toFixed(1)} ${(150-b*h).toFixed(1)}`)
    return `M${side(-1).join('L')}L${side(1).reverse().join('L')}Z`
  }
  const block = (x,w,h) => `M${x} 150v${-h}h${w}v${h}Z`
  const skyline = `<svg class="skyline" viewBox="0 0 1440 172" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <g fill="currentColor"><path opacity=".32" d="${[[0,46,52],[60,30,84],[104,52,40],[176,34,70],[232,60,46],[330,38,66],[388,46,38],[640,34,88],[690,26,104],[726,48,62],[838,30,112],[884,42,76],[934,28,96],[1020,44,54],[1130,36,72],[1184,30,48],[1330,34,82],[1384,56,56]].map(b=>block(...b)).join('')}"/>
      <path d="${prang(560,138,44)}${prang(498,74,17)}${prang(622,74,17)}M250 150v-22h9l5-20 5 6 39-31 39 31 5-6 5 20h9v22ZM274 118h68l-34-26ZM664 150V96h6V84h7q2-15 15-17l1-11 1 11q13 2 15 17h7v12h6v54Z"/>
      <path d="M786 150V20h4V8h2v12h24v26h-6v8h6v10h-10v8h10v12h-6v66Z"/><path d="${block(824,24,86)}${block(852,18,62)}${block(400,26,46)}${block(430,20,60)}${block(160,40,34)}${block(1096,30,44)}"/>
      <path fill="none" stroke="currentColor" stroke-width="3" d="M940 108a41 41 0 1 1 82 0 41 41 0 1 1-82 0ZM981 108 962 152M981 108l19 44"/>
      <path fill="none" stroke="currentColor" stroke-width="1.3" d="${Array.from({length:8},(_,i)=>{const a=i*Math.PI/8,c=41*Math.cos(a),s=41*Math.sin(a);return `M${(981-c).toFixed(1)} ${(108-s).toFixed(1)}L${(981+c).toFixed(1)} ${(108+s).toFixed(1)}`}).join('')}"/>
      <path d="M1262 150 1276 30l3-14 3 14 14 120h-7l-9-60h-4l-7 60ZM1080 138h360v5h-360Z"/>
      <path fill="none" stroke="currentColor" stroke-width="1.2" d="${Array.from({length:11},(_,i)=>`M1279 ${28+i*5}L${1096+i*15} 138M1279 ${28+i*5}L${1440-i*13} 138`).join('')}"/>
      <path d="M0 149q60-5 120 0t120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0 120 0V172H0Z"/></g>
    <g fill="#e8a94a"><path d="M558 60h4v5h-4zM558 84h4v5h-4zM796 34h4v4h-4zM804 58h3v4h-3zM796 88h4v4h-4zM832 80h4v4h-4zM832 98h4v4h-4zM840 116h4v4h-4zM689 92h4v5h-4zM681 112h4v5h-4zM697 112h4v5h-4zM306 104h5v7h-5zM437 104h4v4h-4zM408 118h4v4h-4zM1277 60h4v5h-4z"/></g></svg>`
  const boat = `<svg class="boat" viewBox="0 0 150 42" aria-hidden="true"><path fill="var(--berry)" d="M2 24q44 8 96 2 26-4 44-24-8 28-26 34H22Q8 34 2 24Z"/><path fill="#d79a3c" d="M34 12q24-8 52 0l-2 4H36Zm4 4h2v11h-2zm42 0h2v11h-2zM140 1q5 4 2 12-3-3-2-12Z"/><path fill="none" stroke="#8fa3b5" stroke-width="1.6" stroke-linecap="round" d="M12 40q8-4 16 0t16 0 16 0 16 0 16 0 16 0"/></svg>`
  const flags = '<div class="flags" aria-hidden="true"></div>'

  /* ---------- countdown to midnight in Bangkok ---------- */
  const midnight = Date.parse('2027-01-01T00:00:00+07:00')
  const left = () => {
    const s = Math.max(0,Math.ceil((midnight-Date.now())/1000))
    return [Math.floor(s/86400),Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60]
  }
  const count = `<div class="count-down" role="timer" aria-label="הזמן שנשאר עד חצות בבנגקוק"><p>עד חצות בבנגקוק</p>
    <ol>${['ימים','שעות','דקות','שניות'].map(t=>`<li><b>00</b><span>${t}</span></li>`).join('')}</ol></div>`
  function tick(){
    const box = document.querySelector('.count-down')
    if(midnight <= Date.now()){
      box.outerHTML = '<p class="happy">2027 כבר כאן. שנה טובה מבנגקוק!</p>'
      return
    }
    left().forEach((n,i)=>{
      const b = box.querySelectorAll('b')[i], t = String(n).padStart(2,'0')
      if(b.textContent!==t) b.textContent = t
    })
    setTimeout(tick,1000-Date.now()%1000)
  }

  const tipsCard = {id:'mistakes',label:'8 טעויות',caption:'מה בודקים לפני שיוצאים ולפני שמשלמים',cover:'train'}
  const all = [...groups,tipsCard]
  const current = all.find(g=>g.id===page)
  const card = g => `<a class="gate" data-kind="${g.id}" href="${path(g.id)}"><div class="pic">${photo(g.cover,{sizes:'(max-width:610px) 46vw, 270px'})}</div>
    <div class="info"><span class="seal">${icon(g.id)}</span><h3>${g.label}</h3><p>${g.caption}</p></div></a>`
  const onward = () => {
    const i = all.indexOf(current)
    return `<section class="gates onward">${flags}<div class="wrap"><h2>ממשיכים לחגוג</h2>
      <div class="grid">${[1,2,3,4].map(n=>card(all[(i+n)%all.length])).join('')}</div>
      <a class="help" href="${home}#choose">לכל הבילויים בבנגקוק ${arrow}</a></div></section>`
  }
  const nav = `<a href="${page?home:''}#choose">כל הבילויים</a><a href="${path('fireworks')}">זיקוקים בחינם</a><a href="${path('cruises')}">שיט בחצות</a><a href="${path('mistakes')}">8 טעויות שכדאי להכיר</a>`
  const switcher = page ? `<nav class="switch" aria-label="סוגי הבילוי"><div class="wrap">
    <a class="all" href="${home}#choose">כל הבילויים</a>
    <button class="choose" type="button" aria-controls="kinds" aria-expanded="false">${icon(page)}${current.label}${icon('chevron')}</button>
    <div id="kinds">${all.map(g=>`<a href="${path(g.id)}" ${g===current?'aria-current="page"':''}>${icon(g.id)}${g.label}</a>`).join('')}</div>
    <button class="share" type="button" aria-label="שיתוף העמוד">${icon('share')}<span>שיתוף</span></button></div></nav>` : ''

  const date = '<p class="date"><time datetime="2026-12-31">יום חמישי · 31 בדצמבר 2026</time></p>'
  const hero = page ? `<div class="cover inner" data-kind="${page}">${burst('b1')}${burst('b2')}
    <div class="wrap"><div class="say">${date}
      <h1>${mistakes?'8 טעויות בסילבסטר <em>בבנגקוק</em>':current.title}</h1>
      <p>${mistakes?'מה עושים לפני שיוצאים, מה בודקים לפני שמשלמים ואיך חוזרים למלון אחרי חצות.':current.intro}</p>
      ${current.help?help(current.help,current.helpText):''}</div>
      <div class="medal">${wreath}${photo(current.cover,{sizes:'(max-width:610px) 40vw, 300px',eager:true})}</div></div>${skyline}</div>`
  : `<div class="cover front">${photo('night',{hero:true})}${burst('b1')}${burst('b2')}
    <div class="wrap">${date}<h1>סילבסטר <em>בבנגקוק</em></h1>
      <p>איפה רואים זיקוקים, באיזה שיט נשארים על המים בחצות ואיפה רוקדים עד הבוקר הראשון של 2027.</p>${count}</div>${skyline}</div>`

  const stamp = `<div class="wrap stamp"><img src="${root}../../shared/omri.jpg" width="48" height="48" alt=""><div><b>עמרי · Thailand As Is</b><span>עודכן ב־28.12.2026 <i> · שעון בנגקוק</i></span></div>${boat}</div>`
  const facts = e => `<div class="facts"><span>${e.arrival?'הגעה ':e.collection?'חלוקה ':''}<bdi>${e.time}</bdi></span><strong><bdi>${e.price}</bdi></strong></div>`
  // Original spot illustrations for experiences without a licensed venue photo.
  const art = {
    vue:'<path d="M25 34h52L51 61Z" fill="#f98c71"/><path d="M51 61v20M37 81h28M48 49l19-30h9"/><circle cx="33" cy="33" r="11" fill="#ffce67"/><path d="m33 23 1 20m-10-9 19-2"/>',
    spectrum:'<path d="M25 23h15v27a7.5 7.5 0 0 1-15 0ZM60 23h15v27a7.5 7.5 0 0 1-15 0Z" fill="#eda85e"/><path d="M25 34h15M60 34h15M32 58v20m-9 0h18m27-20v20m-9 0h18M50 12v8m-8-7 3 6m13-6-3 6"/>',
    whiteparty:'<circle cx="51" cy="34" r="18" fill="#f89b78"/><path fill="#fff7dd" d="M19 50h62L50 32Zm5 7h52v6H24zm3 6v16h6V63m14 0v16h6V63m14 0v16h6V63M19 82h62"/>',
    sax:'<path d="M21 24h15q10 0 10 12v28q0 11 9 11t9-11V51H56l15-16 14 16h-9v13Q76 87 55 87T34 64V36H21Z" fill="#edb459"/><path d="M31 45h8m-8 9h8m-8 9h8m25-36v-9l13-4v9"/><circle cx="61" cy="27" r="3"/><circle cx="74" cy="23" r="3"/>',
    warehouse:'<path d="M19 78V39L50 17l31 22v39Z" fill="#b24847"/><path d="M30 78V44h40v34M32 46l17 31 19-31M50 47v28M12 80h76"/><circle cx="50" cy="32" r="5" fill="#ffca69"/>',
    tempo:'<circle cx="48" cy="51" r="32" fill="#182440"/><circle cx="48" cy="51" r="12" fill="#f58865"/><circle cx="48" cy="51" r="2"/><path d="M24 51q1-21 23-24M30 51q0-16 17-18M49 75q16-1 22-17M84 21v35L66 74l-4-4 6-6"/>',
    house:'<path d="M18 66V48a32 32 0 0 1 64 0v18M25 50a25 25 0 0 1 50 0"/><rect x="16" y="51" width="16" height="27" rx="6" fill="#ff966b"/><rect x="68" y="51" width="16" height="27" rx="6" fill="#ff966b"/><path d="M40 59v7m7-16v24m7-19v14m7-9v5"/>',
    aces:'<path d="M50 12v12"/><circle cx="50" cy="46" r="22" fill="#f58865"/><path d="M28 46h44M32 34h36M32 58h36M50 24q-20 22 0 44M50 24q20 22 0 44"/><path d="M22 86 34 70m44 16L66 70M50 88V76"/>',
    finch:'<path fill="#d36850" d="M17 51h66q-5 27-33 27T17 51Z"/><path d="M29 51q22-23 42 0M25 80h50M36 33q-9-7 0-14m13 12q-9-9 0-18m13 18q-6-7 2-13M21 59h58M26 62l8 8 8-8 8 8 8-8 8 8 7-8"/>',
    cinema:'<path d="M14 63a36 36 0 0 1 72 0Z" fill="#bd6049"/><path d="M28 63q0-29 22-36 22 7 22 36M19 72h62M25 80h50"/><path fill="#fff4ce" d="M45 40v16l13-8Z"/>',
    clock:'<circle cx="47" cy="47" r="32" fill="#142541"/><path d="M47 21v6m-26 20h6m20 26v-6m26-20h-6M47 34v13l-14-9"/><path fill="#ef8265" d="M53 55h36L71 72Z"/><path d="M71 72v14m-9 0h18"/>'
  }
  const picture = e => e.photo ? photo(e.photo) : `<svg class="art" aria-hidden="true" viewBox="0 0 100 100">
      <path fill="var(--ink)" d="M0 0h100v100H0z"/><path fill="#283958" d="M0 88 100 50v50H0Z"/>
      <path fill="#ffda8f" d="m15 15 2 6 6 2-6 2-2 6-2-6-6-2 6-2zm68 59 2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/>
      <g stroke="#ffdf9f" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none">${art[e.art]}</g></svg>`
  const spot = e => `<article class="spot" id="e${e.id}">
    ${picture(e)}
    <div class="heading"><p class="tag">${e.tag}</p><h2><bdi>${e.name}</bdi></h2>${facts(e)}</div>
    <div class="copy"><p class="availability${e.limited?' limited':''}">${ltr(e.status)}</p><p>${ltr(e.text)}</p><p class="tip">${ltr(e.tip)}</p>
    ${e.help?help(e.help,e.helpText):''}</div>
    <div class="actions">${urls['b'+e.id]?action('b'+e.id,e.action||'לכרטיסים',e.name):''}${action('m'+e.id,'למפה',e.name)}</div>
  </article>`
  const prices = g => g.items.some(e=>e.price!=='חינם')
  const category = g => `${stamp}<div class="list" data-kind="${g.id}"><div class="wrap">
    ${g.items.length>4?`<nav class="chips" aria-label="דילוג למקום ברשימה">${g.items.map(e=>`<a href="#e${e.id}"><bdi>${e.name}</bdi><span>${e.price}</span></a>`).join('')}</nav>`:''}
    <div class="spots ${g.items.length===3?'solo':''}">${g.items.map(spot).join('')}
    ${g.sold?`<aside class="sold"><h2>מה כבר אזל?</h2>${ltr(g.sold)}${g.id==='cruises'?action('boats','ללוח המלאי לפי ספינה'):''}</aside>`:''}</div>
    ${g.id==='fireworks'?`<aside class="cross">${icon('map')}<p><b>צריכים לחצות את הנהר?</b> מ־23:20 ועד סוף הזיקוקים נעצר המעבר גם למעבורות בקטע שבין Wat Thong Thammachat לגשר טקסין. עברו גדה מבעוד מועד.</p>${help('crossing','לפרטים')}</aside>`:''}
    ${prices(g)?'<p class="fine">המחירים בבאט לאדם, אלא אם צוין מחיר לקבוצה. הסימון <bdi>++</bdi> מציין תוספת שירות ומס. המלאי משתנה ומקום מובטח רק אחרי אישור ההזמנה.</p>':''}
    </div></div>${onward()}`
  const index = () => `${stamp}<section class="gates" id="choose"><div class="wrap"><h2>איך חוגגים?</h2><div class="grid">${all.map(card).join('')}</div></div></section>
    <section class="clock">${flags}<div class="wrap"><h2>הערב לפי השעון</h2>
      <ol>${clock.map(([time,text,href,label])=>`<li${href?'':' class="peak"'}>${href?'':burst('still')}<time><bdi>${time}</bdi></time><p>${text}</p>${href?`<a href="${root+href.replace('/','/'+file)}">${label} ${arrow}</a>`:''}</li>`).join('')}</ol></div></section>`
  const warning = (m,i) => `<section id="${m.id}" class="warning">
    <div class="count">0${i+1}</div><div class="story">
    <h2>${m.title}</h2><p class="risk">${ltr(m.risk)}</p>
    <h3>מה עושים?</h3><p>${ltr(m.fix)}</p>
    ${m.steps?`<dl>${m.steps.map(([title,text])=>`<div><dt><bdi>${title}</bdi></dt><dd>${ltr(text)}</dd></div>`).join('')}</dl>`:''}
    <p class="tip">${m.note}</p>
    <div class="actions">${m.links.map(([key,label])=>key.startsWith('#')?`<a class="help" href="${path(key.slice(1))}">${label} ${arrow}</a>`:action(key,label)).join('')}</div>
    </div><div class="visual">${picture(m)}</div>
  </section>`
  const advice = () => `${stamp}<div class="wrap advice"><nav class="chips" id="list" aria-label="דילוג לטעות">${mistakes.map((m,i)=>`<a href="#${m.id}">${icon(m.icon)}${['ICONSIAM','איפה עומדים','מוניות ורכבות','הזמנה מראש','שיט','חציית הנהר','CentralWorld','כרטיס לגג'][i]}</a>`).join('')}</nav>
    ${mistakes.map(warning).join('')}</div>${onward()}`
  const credits = () => `<details class="wrap credits"><summary>צילומים ורישיונות שימוש</summary>
    <p>צילומי ארכיון מ־Wikimedia Commons. התמונות הותאמו לגודל המסך, נחתכו ונדחסו. כל עיבוד מופץ ברישיון המקורי שמופיע לידו.</p>
    <ul>${[...used].map(k=>{const p=photos[k];return `<li>${external(p.src,esc(p.alt))} · <bdi>${esc(p.by)}</bdi> · ${external(p.url,p.license)}</li>`}).join('')}</ul></details>`
  const body = !page ? index() : mistakes ? advice() : category(current)
  document.body.innerHTML = TAI.header(home,nav)+switcher+`<main id="main">${hero}${body}${credits()}</main>`+
    TAI.footer(root+'../christmas-2026/'+file,root+'../../',all.map(g=>`<li><a href="${path(g.id)}">${g.label}</a></li>`).join('')).replace('יעדים','בילויים')+
    '<div class="toast" role="status"></div>'
  const $ = s => document.querySelector(s)
  TAI.nav($('[data-header]'))
  if(!page) tick()
  else {
    const choose = $('.choose')
    const open = on => choose.setAttribute('aria-expanded',on)
    choose.onclick = () => open(choose.getAttribute('aria-expanded')!=='true')
    addEventListener('click',e=>{if(!e.target.closest('.choose')) open(false)})
    addEventListener('keydown',e=>{if(e.key==='Escape' && choose.getAttribute('aria-expanded')==='true'){open(false);choose.focus()}})
    $('.share').onclick = async () => {
      const url = location.href.split('#')[0]
      try{
        if(navigator.share) return await navigator.share({title:document.title,url})
        await navigator.clipboard.writeText(url)
        $('.toast').textContent = 'הקישור הועתק'
        setTimeout(()=>$('.toast').textContent='',2400)
      }catch(err){if(err.name!=='AbortError') prompt('העתיקו את הקישור',url)}
    }
  }
  const anchor = location.hash === '#traffic' ? 'return' : location.hash.slice(1)
  if(anchor) document.getElementById(anchor)?.scrollIntoView({behavior:'instant'})
})()
