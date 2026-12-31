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
    map:'M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
    share:'M15 5a3 3 0 1 0 6 0 3 3 0 1 0-6 0ZM3 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0Zm12 7a3 3 0 1 0 6 0 3 3 0 1 0-6 0Zm-6-8 6-4m-6 6 6 4',
    chevron:'m6 9 6 6 6-6',
    out:'M5 19 19 5M6 5h13v13'
  }
  const icon = key => `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${icons[key]}"/></svg>`
  const src = (key,n) => `${root}img/${key}-${n}.webp`
  const set = key => photos[key].w.map(n=>`${src(key,n)} ${n}w`).join(', ')
  // sizes: how wide the photo is drawn. phone: another photo for narrow screens. first: part of the opening screen.
  const photo = (key,sizes,{first=false,phone=''}={}) => {
    used.add(key)
    if(phone) used.add(phone)
    const {alt,w,h} = photos[key]
    const img = `<img src="${src(key,w[0])}" srcset="${set(key)}" sizes="${sizes}" width="${w[w.length-1]}" height="${h}" alt="${esc(alt)}" ${first?'fetchpriority="high"':'loading="lazy"'} decoding="async">`
    return phone ? `<picture><source media="(max-width:700px)" srcset="${set(phone)}" sizes="100vw">${img}</picture>` : img
  }
  const external = (href,label,cls='',title='') => `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer" class="${cls}" ${title?`aria-label="${esc(title)}"`:''}>${label}</a>`
  const action = (key,label,name='') => {
    const map = key.startsWith('m')
    return external(urls[key],(map ? icon('map') : '')+label+(map?'':icon('out')),map?'pin':'buy',name?label+' · '+name:'')
  }
  const help = (id,label) => `<a class="help" href="${tips}#${id}">${label} ${arrow}</a>`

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

  const tipsCard = {id:'mistakes',label:'8 טעויות',caption:'מה בודקים לפני שיוצאים ולפני שמשלמים',cover:'ride'}
  const all = [...groups,tipsCard]
  const current = all.find(g=>g.id===page)
  const card = (g,sizes) => `<a class="tile" data-kind="${g.id}" href="${path(g.id)}">${photo(g.cover,sizes)}
    <div><h3>${g.label}</h3><p>${g.caption}</p></div></a>`
  const onward = () => {
    const i = all.indexOf(current)
    return `<section class="onward"><div class="wrap"><h2>עוד דרכים לחגוג</h2>
      <div class="row">${[1,2,3,4].map(n=>card(all[(i+n)%all.length],'(max-width:700px) 46vw, 280px')).join('')}</div>
      <a class="help" href="${home}#choose">לכל הבילויים בבנגקוק ${arrow}</a></div></section>`
  }
  const nav = `<a href="${page?home:''}#choose">כל הבילויים</a><a href="${path('fireworks')}">זיקוקים בחינם</a><a href="${path('cruises')}">שיט בחצות</a><a href="${path('mistakes')}">8 טעויות שכדאי להכיר</a>`
  const switcher = page ? `<nav class="switch" aria-label="סוגי הבילוי"><div class="wrap">
    <a class="all" href="${home}#choose">כל הבילויים</a>
    <button class="choose" type="button" aria-controls="kinds" aria-expanded="false">${current.label}${icon('chevron')}</button>
    <div id="kinds">${all.map(g=>`<a href="${path(g.id)}" ${g===current?'aria-current="page"':''}>${g.label}</a>`).join('')}</div>
    <button class="share" type="button" aria-label="שיתוף העמוד">${icon('share')}<span>שיתוף</span></button></div></nav>` : ''

  /* ---------- parts every category page arranges in its own way ---------- */
  const date = '<p class="date"><time datetime="2026-12-31">יום חמישי · 31 בדצמבר 2026</time></p>'
  const stamp = `<div class="wrap stamp"><img src="${root}../../shared/omri.jpg" width="44" height="44" alt=""><p><b>עמרי · Thailand As Is</b><span>עודכן ב־31.12.2026 · שעון בנגקוק</span></p></div>`
  const say = title => `<div class="say">${date}<h1>${title||current.title}</h1><p class="lead">${current.intro}</p>${current.help?help(current.help,current.helpText):''}</div>`
  const time = e => `<span class="time">${e.arrival?'הגעה ':e.collection?'חלוקה ':''}<bdi>${ltr(e.time)}</bdi></span>`
  const price = e => `<strong class="price"><bdi>${e.price}</bdi></strong>`
  const facts = e => `<p class="facts">${time(e)}${price(e)}</p>`
  const name = e => `<p class="tag">${ltr(e.tag)}</p><h2><bdi>${e.name}</bdi></h2>`
  const copy = e => `<div class="copy"><p class="stock${e.limited?' limited':''}">${ltr(e.status)}</p><p>${ltr(e.text)}</p><p class="tip">${ltr(e.tip)}</p>${e.help?help(e.help,e.helpText):''}</div>`
  const actions = e => {
    const key = e.linkId || e.id
    const [category,id,label] = e.related || []
    return `<div class="actions">${urls['b'+key]?action('b'+key,e.action||'לכרטיסים',e.name):''}
      ${(e.more||[]).map((k,i,m)=>i%2?'':external(urls[k],m[i+1]+icon('out'),'pin')).join('')}
      ${category?`<a class="pin" href="${path(category)}#e${id}">${label} ${arrow}</a>`:''}
      ${action('m'+key,e.mapLabel||'למפה',e.name)}</div>`
  }
  // 21:00–01:00 becomes a large start time with the end below it.
  const hours = e => {
    const [from,sep,to] = e.time.split(/(–| \/ )/)
    return `<p class="hours"><bdi>${from}</bdi>${to?`<span>${sep==='–'?'עד':'או'} <bdi>${to}</bdi></span>`:''}</p>`
  }
  const jump = g => `<nav class="jump" aria-label="דילוג למקום ברשימה">${g.items.map(e=>`<a href="#e${e.id}"><bdi>${e.name}</bdi><span><bdi>${e.price}</bdi></span></a>`).join('')}</nav>`
  const sold = g => g.sold?`<aside class="sold"><h2>מה כבר אזל?</h2><div>${ltr(g.sold)}${g.id==='cruises'?`<div class="actions">${action('boats','ללוח המוכר לפי ספינה')}<a class="help" href="${path('early')}#e99">לארוחות הערב על הנהר ${arrow}</a></div>`:''}</div></aside>`:''
  const fine = '<p class="fine">המחירים בבאט לאדם, אלא אם צוין מחיר לקבוצה. הסימון <bdi>++</bdi> מציין תוספת שירות ומס. ״בזמן הבדיקה״ פירושו 31 בדצמבר 2026, בין 14:19 ל־14:45 בבנגקוק. המלאי משתנה ומקום מובטח רק אחרי אישור ההזמנה.</p>'
  const half = '(max-width:820px) 100vw, 50vw'

  const layouts = {
    // Free viewpoints told as full-size photo stories on a night-black page.
    fireworks:g => `<div class="cover">${photo('night','100vw',{first:true,phone:'sky'})}<div class="wrap">${say()}</div></div>${stamp}
      <div class="wrap views">${g.items.map(e=>`<article class="view" id="e${e.id}"><figure>${photo(e.photo,'(max-width:820px) 100vw, 620px')}</figure>
        <div>${name(e)}${facts(e)}${copy(e)}${actions(e)}</div></article>`).join('')}
      <aside class="showtime" id="e77"><figure>${photo('arun','(max-width:820px) 100vw, 620px')}</figure>
        <div><p class="tag">למי שכבר מצא תצפית מול המקדש</p><h2>Wat Arun</h2>
        <p>הקרנות על מקדש השחר מ־19:00 עד 23:45, אלף רחפנים ב־23:30 ושבע דקות של זיקוקים בחצות.</p>
        <p class="tip">צופים מהגדה שממול, רק במקום שמותר לעמוד בו. אין אישור שטה טיין או פארק נגרפירום יהיו פתוחים בחצות, או שאפשר להיכנס למקדש. המפה מסמנת את המקדש עצמו.</p>
        ${actions({id:77,name:'Wat Arun',action:'לשעות המופע',mapLabel:'למיקום המקדש'})}</div></aside>
      <aside class="note"><h2>צריכים לחצות את הנהר?</h2><p>מ־23:20 ועד סוף הזיקוקים נעצר המעבר גם למעבורות בקטע שבין Wat Thong Thammachat לגשר טקסין. עברו גדה מבעוד מועד.</p>${help('crossing','לפרטים')}</aside></div>`,

    // A street-festival poster: one block of colour, city stages.
    city:g => `<div class="cover"><div class="wrap">${say()}<figure>${photo('central','(max-width:820px) 100vw, 760px',{first:true})}</figure></div></div>${stamp}
      <div class="wrap stages">${g.items.map(e=>`<article class="stage" id="e${e.id}"><header>${name(e)}${hours(e)}${price(e)}</header>
        <figure>${photo(e.photo,'(max-width:820px) 100vw, 360px')}</figure>${copy(e)}${actions(e)}</article>`).join('')}</div>`,

    // A pier timetable under one wide view of the river.
    cruises:g => `<div class="cover"><figure>${photo('fleet','100vw',{first:true})}</figure><div class="wrap">${say()}</div></div>${stamp}
      <div class="wrap board">${jump(g)}${g.items.map(e=>`<article class="sail" id="e${e.id}">${e.photo?`<figure>${photo(e.photo,'(max-width:610px) 100vw, 340px')}</figure>`:''}${hours(e)}<header>${name(e)}</header>${price(e)}${copy(e)}${actions(e)}</article>`).join('')}
      ${fine}</div><div class="aboard"><div class="wrap"><figure>${photo('deck','(max-width:820px) 100vw, 440px')}</figure>${sold(g)}</div></div>`,

    // Places ordered by the list, each led by its floor number.
    roofs:g => `<div class="cover"><figure>${photo('skybar',half,{first:true})}</figure>${say()}</div>${stamp}
      <div class="wrap">${jump(g)}<div class="floors">${g.items.map(e=>`<article class="floor" id="e${e.id}">${e.photo?`<figure>${photo(e.photo,'(max-width:820px) 100vw, 600px')}</figure>`:''}
        <p class="storey"><span>קומה</span><bdi>${e.floor}</bdi></p><div>${name(e)}${facts(e)}${copy(e)}${actions(e)}</div></article>`).join('')}</div>${sold(g)}${fine}</div>`,

    // A club line-up. An event without a photo of its own venue shows no photo.
    parties:g => `<div class="cover"><figure class="club-scene">${photo('whiteparty','100vw',{first:true})}</figure><div class="wrap">${say()}</div></div>${stamp}
      <div class="wrap">${jump(g)}<div class="lineup">${g.items.map(e=>`<article class="act" id="e${e.id}">${e.photo?`<figure>${photo(e.photo,'(max-width:610px) 100vw, 400px')}</figure>`:''}<header>${name(e)}</header><div class="door">${hours(e)}${price(e)}</div>${copy(e)}${actions(e)}</article>`).join('')}</div>${sold(g)}${fine}</div>`,

    // A printed menu beside a laid table.
    dinner:g => `<div class="cover"><figure>${photo('table',half,{first:true})}</figure>${say()}</div>${stamp}
      <div class="wrap menu-card">${g.items.map(e=>`<article class="course" id="e${e.id}">${e.photo?`<figure>${photo(e.photo,'(max-width:800px) 100vw, 760px')}</figure>`:''}<header>${name(e)}</header><p class="line">${time(e)}<i></i>${price(e)}</p>${copy(e)}${actions(e)}</article>`).join('')}
      ${fine}</div><div class="wrap table-side">${sold(g)}</div>`,

    // A chronological list with the start times visible before each description.
    early:g => `<div class="cover"><div class="wrap">${say()}</div></div>${stamp}
      <div class="wrap afternoons">${g.items.map((e,i)=>`<article class="outing" id="e${e.id}">
        <figure>${photo(e.photo,'(max-width:670px) 32vw, 300px',{first:i===0})}</figure>
        <header>${name(e)}${facts(e)}</header>
        ${copy(e)}${actions(e)}</article>`).join('')}${fine}</div>`

  }

  const warning = (m,i) => `<section id="${m.id}" class="warning"><figure>${photo(m.photo,'(max-width:820px) 100vw, 480px')}</figure><div class="story"><p class="count">${i+1}</p>
    <h2>${m.title}</h2><p class="risk">${ltr(m.risk)}</p>
    <h3>מה עושים?</h3><p>${ltr(m.fix)}</p>
    ${m.steps?`<dl>${m.steps.map(([title,text])=>`<div><dt><bdi>${title}</bdi></dt><dd>${ltr(text)}</dd></div>`).join('')}</dl>`:''}
    <p class="tip">${m.note}</p>
    <div class="actions">${m.links.map(([key,label])=>key.startsWith('#')?`<a class="help" href="${path(key.slice(1))}">${label} ${arrow}</a>`:action(key,label)).join('')}</div>
    </div></section>`
  const advice = () => `<div class="cover"><div class="wrap"><div class="say">${date}<h1><b>8</b> טעויות בסילבסטר בבנגקוק</h1>
      <p class="lead">מה עושים לפני שיוצאים, מה בודקים לפני שמשלמים ואיך חוזרים למלון אחרי חצות.</p></div><figure>${photo('stuck','(max-width:820px) 100vw, 600px',{first:true})}</figure></div></div>${stamp}
    <div class="wrap advice"><nav id="list" aria-label="דילוג לטעות"><ol>${mistakes.map((m,i)=>`<li><a href="#${m.id}">${['ICONSIAM','איפה עומדים','מוניות ורכבות','הזמנה מראש','שיט','חציית הנהר','CentralWorld','כרטיס לגג'][i]}</a></li>`).join('')}</ol></nav>
    ${mistakes.map(warning).join('')}</div>`

  const index = () => `<div class="cover"><video muted loop playsinline preload="none" poster="${src('burst',1080)}" aria-label="${photos.burst.alt}"></video>
      <div class="wrap">${date}<h1>סילבסטר <em>בבנגקוק</em></h1>
      <p class="lead">איפה רואים זיקוקים, באיזה שיט נשארים על המים בחצות ואיפה רוקדים עד הבוקר הראשון של 2027.</p>${count}</div></div>${stamp}
    <section class="wrap choose-one" id="choose"><h2>איך חוגגים?</h2><div class="mosaic">${all.map(g=>card(g,'(max-width:700px) 92vw, 640px')).join('')}</div></section>
    <section class="clock">${photo('gold','(max-width:820px) 100vw, 60vw')}<div class="wrap"><h2>הערב לפי השעון</h2>
      <ol>${clock.map(([time,text,href,label])=>`<li${href?'':' class="peak"'}><time><bdi>${time}</bdi></time><p>${text}</p>${href?`<a href="${root+href.replace('/','/'+file)}">${label} ${arrow}</a>`:''}</li>`).join('')}</ol></div></section>`

  const credits = () => `<details class="wrap credits"><summary>מקורות הצילומים</summary>
    <p>תמונות שלא מופיעות ברשימה הן מחומר הווידאו של Thailand As Is. שאר הצילומים נחתכו ונדחסו. כשיש רישיון חופשי הוא מופיע ליד הצילום, והעיבוד מופץ באותו רישיון.</p>
    <ul>${[...used].filter(k=>photos[k].by).map(k=>{const p=photos[k];return `<li>${external(p.src,esc(p.alt))} · ${p.license?'':'מקור: '}<bdi>${esc(p.by)}</bdi>${p.license?' · '+external(p.url,p.license):''}</li>`}).join('')}</ul></details>`
  const body = !page ? index() : (mistakes ? advice() : layouts[page](current))+onward()
  document.body.innerHTML = TAI.header(home,nav)+switcher+`<main id="main">${body}${credits()}</main>`+
    TAI.footer(root+'../christmas-2026/'+file,root+'../../',all.map(g=>`<li><a href="${path(g.id)}">${g.label}</a></li>`).join('')).replace('יעדים','בילויים')+
    '<div class="toast" role="status"></div>'
  const $ = s => document.querySelector(s)
  TAI.nav($('[data-header]'))
  if(!page){
    tick()
    // The opening clip loads after the page, plays only while on screen, and stays a still photo when motion or data is limited.
    const clip = $('video')
    if(!matchMedia('(prefers-reduced-motion:reduce)').matches && !navigator.connection?.saveData) addEventListener('load',()=>{
      clip.src = root+'img/show.mp4'
      new IntersectionObserver(([e])=>e.isIntersecting?clip.play().catch(()=>{}):clip.pause()).observe(clip)
    })
  } else {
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
