(() => {
  const {esc, arrow, schedule, christmas:{destinations,events}} = TAI
  const slug = document.body.dataset.city
  const city = destinations.find(d => d.slug === slug)
  const root = city ? '../' : './'
  const base = root+'../../'
  const file = location.protocol === 'file:' ? 'index.html' : ''
  const path = (d) => root+(d ? d.slug+'/' : '')+file
  const home = path()
  const covers = {'bangkok':'06','chiang-mai':'04','phuket':'01','samui':'03','pattaya':'16'}
  const photo = (id,n=0) => events.find(e=>e.id===id)?.photos[n]
  const cover = slug==='samui' ? photo('03',2) : city ? photo(covers[slug]) : photo('02')
  const active = () => events.filter(e=>e.destination===slug && schedule.status(e)!=='ended')
  const colors = d => '--city:'+d.colors[0]+';--berry:'+d.colors[1]+';--gold:'+d.colors[2]
  if(city)document.body.style.cssText = colors(city)

  const icons = {
    share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m9 11 6-4M9 13l6 4"/>',
    map:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/>',
    next:'<path d="M12 4v16m-6-6 6 6 6-6"/>',
    chevron:'<path d="m6 9 6 6 6-6"/>',

    zoom:'<path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6"/>',
    close:'<path d="m5 5 14 14M19 5 5 19"/>'
  }
  const icon = key => `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[key]}</svg>`
  const share = (label,id='') => `<button class="share" data-share="${id}" aria-label="שיתוף ${esc(label)}">${icon('share')}${id?'':'שיתוף'}</button>`
  const selector = d => `<a href="${path(d)}" ${d===city?'aria-current="page"':''}>${d.name}</a>`
  const allDestinations = city ? home+'#destinations' : '#destinations'
  const nav = `<a href="${city?home:allDestinations}">${city?'שער המדריך':'כל היעדים'}</a>${city?'<a href="#filters">אירועים</a>':''}<a href="#contact">קשר</a>`
  const links = destinations.map(d=>`<li>${selector(d)}</li>`).join('')
  const topbar = city ? `<nav class="destinations" aria-label="בחירת יעד">
    <div class="wrap"><a class="all" href="${allDestinations}">כל היעדים</a>
    <button class="choose" aria-controls="cities" aria-expanded="false">${city.name} ${icon('chevron')}</button>
    <div id="cities">${destinations.map(selector).join('')}</div>${share(city.name)}</div></nav>` : ''

  function image(a,sizes,eager=false) {
    const src = n => root+'img/'+a.file+'-'+n+'.webp'
    return `<img src="${src(a.widths[0])}" srcset="${a.widths.map(n=>src(n)+' '+n+'w').join(', ')}" sizes="${sizes}"
      width="${a.w}" height="${a.h}" alt="${esc(a.altHe)}" style="object-position:${a.focalPoint}"
      ${eager?'fetchpriority="high"':'loading="lazy"'} decoding="async">`
  }
  function caption(a) {
    if(!a.credit)return ''
    return `ארכיון ${a.year} · <a href="${esc(a.source)}" target="_blank" rel="noopener" lang="en" dir="ltr">${a.credit}</a> · <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener" dir="ltr">CC BY-SA 3.0</a> · הותאם לגודל התצוגה`
  }
  function figure(a,sizes,eager=false){
    if(!a)return ''
    return `<figure class="${a.type}"><button class="photo" data-photo="${a.file}" aria-label="הגדלה · ${esc(a.altHe)}">${image(a,sizes,eager)}<span>${icon('zoom')}</span></button>
      ${a.credit?`<figcaption>${caption(a)}</figcaption>`:''}</figure>`
  }
  const heading = city?city.title:'כריסמס בתאילנד 2026'
  const pine = `<svg class="sprig" viewBox="0 0 118 48" aria-hidden="true">
    <g fill="none" stroke="#326354" stroke-width="2.4" stroke-linecap="round"><path d="M5 40Q46 16 93 20M38 26 54 8M48 24 69 5M55 23 81 10M70 20 95 12M72 20l23 10M62 22l21 13M50 24l19 13M38 27l16 15M25 31 37 15M25 32l14 9"/></g>
    <g fill="#b53540"><circle cx="18" cy="22" r="6"/><circle cx="30" cy="16" r="5"/><circle cx="29" cy="29" r="5"/></g>
    <path fill="#d49b39" d="M104 3q0 12 10 13-10 1-10 13-1-12-10-13 9-1 10-13"/></svg>`
  const lights = `<path d="M3 5Q68 50 135 5" fill="none" stroke="#215a46" stroke-width="2"/>
    <g fill="#e0a734" stroke="#fff" stroke-width="1.3"><ellipse cx="18" cy="18" rx="4" ry="6"/><ellipse cx="50" cy="31" rx="4" ry="6"/>
      <ellipse cx="87" cy="31" rx="4" ry="6"/><ellipse cx="120" cy="18" rx="4" ry="6"/>
      <g fill="#b52238"><circle cx="33" cy="26" r="5"/><circle cx="69" cy="34" r="6"/><circle cx="104" cy="26" r="5"/></g></g>`
  const coast = `<path d="M34 41A22 22 0 0 1 78 41" fill="#e7b653"/>
    <path d="M6 41q12-6 24 0t24 0 24 0 24 0 24 0M26 48q10-5 20 0t20 0 20 0 20 0M88 38Q89 22 102 15" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="3"/>
    <path d="M101 16Q93-2 79 7q13 0 20 10-19-10-25 7 13-7 26-6 12 4 13 16 6-13-9-18 17-4 24 3-7-14-25-5 7-11 15-10-10-6-17 12" fill="currentColor"/>
    <circle cx="101" cy="19" r="4" fill="#b62339"/>`
  const sparkle = `<path fill="#d8a43d" d="M19 1Q19 12 28 13 19 14 19 25 18 14 9 13 18 12 19 1M46 6q0 6 6 7-6 1-6 7-1-6-6-7 5-1 6-7"/>`
  const decorations = {
    bangkok:lights+`<path fill="currentColor" d="M48 20V10h5V4h6v20l4 1V13h9V1h6v23l5-2V11h6v9l-20 5Z"/>`,
    'chiang-mai':`<path fill="#21533e" d="M8 42 24 20h-8L34 1l18 19h-8l16 22H8m41-8 12-14h-6L69 6l14 14h-6l16 22H63Z"/>
      <path stroke="#f1cd7f" stroke-width="2" fill="none" d="m21 29 13 8 13-8m-21-9 8 5 8-5m21 3 7 5 6-5"/>
      <path fill="#b42939" d="m99 16 10-8 10 8-3 14h-14zm4 16h4v15h-4zm6 0h6v12h-6z"/><path stroke="#af8425" d="M109 1v8"/>`,
    phuket:coast+sparkle,
    samui:coast+`<g transform="scale(.48) translate(2 2)">${lights}</g>`,
    pattaya:`<g stroke="#b22949" stroke-linecap="round" stroke-width="3"><path d="M37 1v9m0 11v9M21 16h10m12 0h10M26 5l6 6m10 10 6 6m0-22-6 6M32 21l-6 6"/></g>
      <g transform="translate(48 2)">${sparkle}</g><path fill="currentColor" d="M10 41h104L91 53H28zm28-4 11-9h35l9 9z"/>`
  }
  const ornament = city?`<svg class="sprig" style="color:var(--city)" aria-hidden="true" viewBox="0 0 138 55">${decorations[slug]}</svg>`:pine
  const banner = `<div class="cover wrap ${cover?'':'plain'}">
    <div class="intro">${ornament}
    ${city?`<p class="kicker">כריסמס 2026 · ${city.name}</p>`:''}
    <h1>${city?heading:'כריסמס בתאילנד <bdi>2026</bdi>'}</h1>
    ${city?'':'<p class="question">איפה באמת שווה לחגוג?</p>'}
    <p class="lede">${city?city.intro:'מהשווקים של צ׳יאנג מאי ועד מסיבות החוף בקוסמוי, בחרו יעד ותכננו את ערב החג.'}</p>
    <div class="actions"><a class="btn" href="${city?'#filters':'#destinations'}">${city?'לאירועי החג':'לבחירת יעד'} ${icon('next')}</a>${city?'':share('המדריך')}</div>
    </div><div class="cover-image">${figure(cover,slug==='samui'?'(max-width:1280px) 100vw,1240px':'(max-width: 760px) 100vw, (max-width: 1200px) 55vw, 680px',true)}
    ${slug==='bangkok'?figure(photo('02',1),'(max-width:760px) 35vw, 260px',true):''}</div></div>`

  const bow = `<svg class="bow" viewBox="0 0 86 64" aria-hidden="true">
    <path fill="currentColor" d="M40 22Q36 42 13 48l13 2 3 12q13-13 15-36 2 22 16 32l2-12 15-2Q55 38 48 21Z"/>
    <path fill="currentColor" stroke="#671528" stroke-width="1.4" d="M43 21Q10-12 4 12t39 12Q81 38 82 15T43 21Z"/>
    <path fill="none" stroke="#fff" opacity=".55" stroke-width="2" d="M9 13q3-18 29 7m11 0Q75-5 77 12M39 25q-5 16-18 21m27-21q5 12 18 17"/>
    <path fill="#270212" opacity=".35" d="M39 23Q8 29 8 17q11-4 31 6m8 0q30 6 31-7-10-4-31 7"/>
    <rect x="36" y="15" width="14" height="15" rx="5" fill="currentColor" stroke="#edc279" stroke-width="2"/></svg>`
  function tickets(){
    return destinations.filter(d=>d!==city).map(d=>{
      const a=photo(d.slug==='bangkok'?'14':covers[d.slug])
      return `<a class="tk" style="${colors(d)}" href="${path(d)}" data-destination="${d.slug}">
        <div class="ticket-img">${image(a,'(max-width:760px) 100vw, (max-width:1100px) 50vw, 560px')}</div>
        <div class="ticket-info"><span class="ribbon">${bow}</span>
          <div><h3>${d.name}</h3><p>${d.caption}</p></div>${arrow}</div></a>`
    }).join('')
  }
  const sleigh = `<svg aria-hidden="true" class="sleigh" viewBox="0 0 174 54">
    <g fill="none" stroke="#bd8937" stroke-linecap="round" stroke-width="2">
      <path d="M115 38Q153 53 168 42M120 33l-1 6m38-3 3 8M110 24Q95 47 75 19L30 17"/>
      <path d="M104 38q-8 10-13 3m10-6q-5 9-10 6"/></g>
    <path fill="#aa2034" d="M105 21q12 11 28 7 16-3 19-14l14 1-12 23q-36 2-49-17"/>
    <path fill="#1f503d" d="M125 26V12h17v12zm15-3V7h10v10z"/><path stroke="#efc777" stroke-width="3" d="M133 11v15m-8-8h17m3-11v15"/>
    ${[0,44].map(x=>`<g transform="translate(${x} 0)" fill="#244d40" stroke="#244d40" stroke-width="2.5" stroke-linecap="round">
      <path d="M21 16q7 10 17 6t7 6q-14 8-21 1zM21 16q-10 4-9 0l7-5q6-2 4 5"/><path fill="none" d="M21 12l3-7m-1 5 7-3m-11 5-3-9m1 5-6-3M29 29l-8 2-5 8m13-11-10-3-9 4m31-2 8 9h8m-17-9 4 12h7m-6-15 5-5"/><circle fill="#bd1934" stroke="none" cx="11" cy="16" r="2.4"/></g>`).join('')}</svg>`
  const onward = `<section class="wrap onward" id="destinations"><h2>${city?'ממשיכים ליעד הבא':'איפה חוגגים?'}${city?'':sleigh}</h2><div class="tickets">${tickets()}</div></section>`
  const options = {'all':'הכול','24':'24.12','25':'25.12','26':'26–27.12','free':'חינם'}
  const filters = `<div id="filters" tabindex="-1" class="wrap"><h2>מתי אתם כאן?</h2>
    <div class="months" role="group" aria-label="סינון אירועים">${['all','24','25','26','free'].map(k=>`<button data-key="${k}" aria-pressed="false"><bdi>${options[k]}</bdi></button>`).join('')}</div>
    <p class="notice" role="status"></p></div><div id="list"></div>`
  document.body.insertAdjacentHTML('beforeend',TAI.header(home,nav)+topbar+
    `<main id="main">${banner}${city?filters:''}${onward}</main>`+
    TAI.footer(home,base,links).replace('class="ft"','class="ft" id="contact"')+
    `<div role="status" class="toast"></div><dialog aria-label="תמונה מוגדלת"><button class="close" aria-label="סגירה">${icon('close')}</button><div></div></dialog>`)
  const $ = s=>document.querySelector(s)
  TAI.nav($('.hd'))
  const mixed = s => esc(s).replace(/\d+(?:[.,:]\d+)*(?:–\d+(?:[.:]\d+)*)?\+{0,2}(?: ฿|%)?|[A-Za-zÀ-ž][A-Za-zÀ-ž0-9’]*(?: [A-Za-zÀ-ž0-9’]+)*/g,
      v=>`<bdi dir="ltr">${v}</bdi>`).replaceAll('; ', ' · ')
  const external = (href,label,cls='')=>`<a class="${cls}" target="_blank" rel="noopener noreferrer" href="${esc(href)}">${label}</a>`
  function event(e,shared){
    const {id,name,category,venue,photos}=e
    const main=category!=='party'
    const gallery=photos.filter(a=>a.placement!=='cover')
    const pictures=gallery.map(a=>figure(a,main?'(max-width:760px) 94vw, (max-width:1200px) 46vw, 560px':'(max-width:760px) 90vw, 340px')).join('')
    return `<article id="event-${id}" class="${pictures?'':'text-only'}" tabindex="-1">
      ${pictures?`<div class="pictures ${gallery.length>1?'pair':''}">${pictures}</div>`:''}
      <div class="copy"><div class="line"><h3 dir="ltr" lang="en">${esc(name)}</h3>${share(name,'event-'+id)}</div>
        <p class="place">${icon('map')} <bdi>${esc(venue)}</bdi></p>
        <p>${mixed(e.copyHe)}</p>
        <dl><dt>מתי</dt><dd>${mixed(e.hoursText)}</dd><dt>מחיר</dt><dd>${mixed(e.priceText)}</dd></dl>
        <p class="tip">${mixed(e.tipHe)}</p>
        ${e.menus?`<div class="menus">${e.menus.map(menu=>external(menu.url,esc(menu.label))).join('')}</div>`:''}
        <div class="actions">${e.mapsUrl.map((url,i)=>external(url,icon('map')+(e.mapsUrl.length===1?'ניווט':i?'לטיילת':'לקניון'),'map')).join('')}
        ${e.poolDetail?external(e.poolDetail,'מסיבת הבריכה'+arrow,'btn'):''}
        ${e.detail&&!shared?external(e.detail,(e.poolDetail?'הופעת הלילה':id==='33'||id==='25'?'להזמנה':id==='30'?'פרטים (PDF)':'פרטים')+arrow,'btn'):''}</div>
      </div></article>`
  }
  const filtersForUrl = ()=>new URL(location.href).searchParams.get('when')||'all'
  function render(){
    if(!city)return
    const key=Object.hasOwn(options,filtersForUrl())?filtersForUrl():'all'
    const list=active().filter(e=>schedule.matches(e,key))
    const shown=list.filter(e=>e.displayStatus==='listed')
    const pending=list.filter(e=>e.displayStatus==='proposed')
    const sections=[
      ['main','האירועים המרכזיים',shown.filter(e=>e.category==='main')],
      ['extra','עוד חוויה חגיגית',shown.filter(e=>e.category==='extra')],
      ['party','מסיבות וחיי לילה',shown.filter(e=>e.category==='party')],
      ['party proposed','עוד מסיבות ואירועי חוף',pending]
    ]
    document.querySelectorAll('[data-key]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.key===key))
    $('.notice').textContent=key==='free'?'גם באירועים עם כניסה חופשית ייתכנו פעילויות בתשלום.':''
    $('#list').innerHTML=sections.filter(s=>s[2].length).map(([cls,title,items])=>{
      const shared=slug==='pattaya' && cls==='party' && items.every(e=>e.detail===items[0].detail) && items[0].detail
      return `<section class="group ${cls}"><div class="wrap"><h2>${title}</h2>
        <div class="rows">${items.map(e=>event(e,shared)).join('')}</div>
        ${shared?`<div class="parties-link">${external(shared,'פרטים על כל המסיבות ואירועים נוספים'+arrow,'btn')}</div>`:''}
        </div></section>`
    }).join('')||
      `<p class="empty wrap">${key==='all'?'אירועי החג ביעד הזה הסתיימו.':'לא נמצאו אירועים מתאימים. <button class="btn" data-key="all">לכל האירועים</button>'}</p>`
    const {shortcut,label}=document.body.dataset
    if(shortcut){
      const actions=$('.intro .actions')
      actions.querySelector('.shortcut')?.remove()
      if(document.getElementById(shortcut)){
        const link=document.createElement('a')
        link.className='btn shortcut'
        link.href='#'+shortcut
        link.textContent=label
        actions.append(link)
      }
    }
    const anchor=location.hash.slice(1)
    if(/^event-\d\d$/.test(anchor)&&!document.getElementById(anchor))
      $('.notice').textContent='האירוע המבוקש אינו זמין בתצוגה הנוכחית.'
  }
  const jump=()=>{
    const target=document.getElementById(location.hash.slice(1))
    if(target)target.scrollIntoView({behavior:'instant'})
  }
  render()
  if(location.hash)requestAnimationFrame(jump)
  window.addEventListener('popstate',()=>{render();jump()})
  const choose=$('.choose')
  function toggle(open){
    if(!choose)return
    choose.setAttribute('aria-expanded',open)
    $('#cities').classList.toggle('expanded',open)
  }
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&choose?.getAttribute('aria-expanded')==='true'){toggle(false);choose.focus()}
  })
  document.addEventListener('focusin',e=>{
    if(!e.target.closest('.destinations'))toggle(false)
    if(!e.target.closest('.hd')&&$('.hd.open'))$('.menu').click()
  })
  const modal=$('dialog')
  const close=()=>modal.close()
  $('.close').onclick=close
  modal.onclick=e=>{if(e.target===modal)close()}
  modal.onclose=()=>{$('dialog div').replaceChildren()}
  let timer
  async function send(id){
    const url=new URL(location.href)
    url.searchParams.delete('when')
    url.hash=id
    const title=id?document.getElementById(id).querySelector('h3').textContent:heading
    try{
      if(navigator.share)return await navigator.share({title,url:url.href})
      await navigator.clipboard.writeText(url.href)
      $('.toast').textContent='הקישור הועתק'
      clearTimeout(timer)
      timer=setTimeout(()=>$('.toast').textContent='',2400)
    }catch(err){if(err.name!=='AbortError')window.prompt('העתיקו את הקישור',url.href)}
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest('button')
    if(choose && b===choose){toggle(choose.getAttribute('aria-expanded')!=='true');return}
    toggle(false)
    if(!b)return
    if(b.hasAttribute('data-share'))send(b.dataset.share)
    if(b.dataset.photo){
      const a=events.flatMap(e=>e.photos).find(a=>a.file===b.dataset.photo)
      $('dialog div').innerHTML=image(a,'95vw',true)+(a.credit?`<p>${caption(a)}</p>`:'')
      modal.showModal()
    }
    if(b.dataset.key){
      const url=new URL(location.href)
      if(b.dataset.key==='all')url.searchParams.delete('when')
      else url.searchParams.set('when',b.dataset.key)
      url.hash='filters'
      if(url.href!==location.href)history.pushState(null,'',url)
      render()
      document.querySelector('[data-key="'+b.dataset.key+'"]').focus({preventScroll:true})
      jump()
    }
  })
  document.addEventListener('error',e=>{
    const img=e.target
    if(img.tagName!=='IMG')return
    const article=img.closest('article')
    const group=img.closest('.pictures')
    ;(img.closest('figure,.ticket-img')||img).remove()
    if(group&&!group.children.length){group.remove();article.classList.add('text-only')}
    if(!$('.cover-image img'))$('.cover').classList.add('plain')
  },true)
  // Re-evaluate after returning to a tab left open over midnight or event end.
  const visibleIds=()=>active().map(e=>e.id+(schedule.matches(e,'free')?'f':'')).join()
  let previous=visibleIds()
  function tick(){
    const current=visibleIds()
    if(previous!==current){
      previous=current
      render()
    }
  }
  window.addEventListener('pageshow',tick)
  document.addEventListener('visibilitychange',tick)
  if(city)setInterval(tick,15000)
})()
