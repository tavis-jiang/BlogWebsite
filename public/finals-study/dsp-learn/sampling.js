/* Times in this illustration are measured in milliseconds. */
(() => {
  'use strict'
  const scope = document.querySelector('.dsp-lesson .ds-lab')
  if (!scope) return
  const el = sel => scope.querySelector(sel)
  const plot = el('[data-plot]')
  const buttons = [...scope.querySelectorAll('[data-step]')]
  // Both sine terms vanish at integer milliseconds, including the end point.
  const voltage = t => Number.isInteger(t) ? 0
    : 0.8 * Math.sin(Math.PI * t) + 0.2 * Math.sin(2 * Math.PI * t)
  const decimal = value => String(Number(value.toFixed(3))).replace('-', '−')
  const NS = 'http://www.w3.org/2000/svg'
  const svg = document.createElementNS(NS, 'svg')
  svg.setAttribute('role', 'img')
  svg.setAttribute('width', '100%')
  function node(tag, attrs, text) {
    const item = document.createElementNS(NS, tag)
    for (const [k, v] of Object.entries(attrs)) item.setAttribute(k, String(v))
    if (text !== undefined) item.textContent = text
    return item
  }
  let interval = 0.5, selected = 1
  let field = null, previousWidth = 0
  const end = 2
  const last = () => end / interval
  const put = (name, value) => { el('[data-value="' + name + '"]').textContent = String(value) }
  function draw(width) {
    const w = Math.max(200, Math.round(width || plot.clientWidth || 640))
    const narrow = w < 420
    const h = narrow ? 222 : 258
    const left = narrow ? 46 : 59, right = w - (narrow ? 15 : 22)
    const top = 29, bottom = h - 60
    const x = t => left + t / end * (right - left)
    const y = v => top + (1 - v) * (bottom - top) / 2
    const baseline = y(0)
    const content = document.createDocumentFragment()
    const add = (tag,attrs,text) => content.append(node(tag,attrs,text))
    const line = (x1,y1,x2,y2,cls) => add('line',{x1,y1,x2,y2,class:cls})
    const label = (x,y,text,cls='ds-tick',anchor='middle') =>
      add('text',{x,y,class:cls,'text-anchor':anchor},text)
    field = {x0:left,x1:right,w}
    previousWidth = w
    svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h)
    svg.setAttribute('height', h)
    svg.setAttribute('aria-label', '电压随时间变化。每隔 ' + interval + ' 毫秒采一次，共 ' +
      (last()+1) + ' 点。当前编号 ' + selected + '，时刻 ' + selected*interval +
      ' 毫秒，电压 ' + decimal(voltage(selected*interval)) + ' 伏。')
    const focusX = x(selected*interval)
    const focusV = voltage(selected*interval)
    const focusY = y(focusV)
    const spotlight = Math.min(30, (right-left) / last() * 0.78)
    add('rect',{x:focusX-spotlight/2,y:top-5,width:spotlight,height:h-top-2,rx:6,class:'ds-band'})
    label(1,15,'电压 / V','ds-axis','start')
    for (const v of [1,0,-1]) {
      line(left,y(v),right,y(v),v===0 ? 'ds-axis-line':'ds-grid')
      if (Math.abs(y(v)-focusY)>=16) label(left-10,y(v)+4,decimal(v),'ds-tick','end')
    }
    for (let i=0;i<=4;i++) {
      const t = i * 0.5
      line(x(t),top,x(t),bottom,'ds-grid')
      label(x(t),bottom+19,t,'ds-tick')
    }
    label(1,bottom+19,'t / ms','ds-axis','start')
    label(1,bottom+44,'编号 n','ds-axis','start')
    line(left-4,bottom+29,right+4,bottom+29,'ds-rule')
    let curve = ''
    const resolution = Math.ceil((right-left)/2)*2
    for (let i=0;i<=resolution;i++) {
      const t = end*i/resolution
      curve += (i?'L':'M') + x(t).toFixed(2) + ',' + y(voltage(t)).toFixed(2)
    }
    add('path',{d:curve,fill:'none',class:'ds-wave','data-wave':''})
    if (focusV !== 0) line(left,focusY,focusX,focusY,'ds-projection')
    add('text',{x:left-8,y:focusY+4,'text-anchor':'end','data-y-reading':'',class:'ds-y-selected'},decimal(focusV))
    for (let n=0;n<=last();n++) {
      const t=n*interval, px=x(t), py=y(voltage(t)), active=n===selected
      line(px,baseline,px,py,'ds-stem')
      if (active) add('circle',{cx:px,cy:py,r:9,class:'ds-halo'})
      const attrs={cx:px,cy:py,r:active?5:4.25,class:'ds-dot','data-dot':n}
      if (active) attrs['data-current']=''
      add('circle',attrs)
      add('text',{x:px,y:bottom+44,'text-anchor':'middle',class:active?'ds-n-selected':'ds-n','data-number':n},n)
    }
    svg.replaceChildren(content)
    if (!svg.parentNode) plot.replaceChildren(svg)
  }
  function update() {
    selected=Math.min(last(),Math.max(0,selected))
    for (const button of buttons) button.setAttribute('aria-pressed',String(Number(button.dataset.step)===interval))
    const t=interval*selected
    put('index',selected)
    put('time',decimal(t))
    put('voltage',decimal(voltage(t)))
    put('rate',1000/interval)
    put('count',last()+1)
    el('[data-first]').disabled=el('[data-prev]').disabled=selected===0
    el('[data-next]').disabled=selected===last()
    draw()
  }
  for (const button of buttons) button.addEventListener('click',() => {
    interval=Number(button.dataset.step)
    update()
  })
  el('[data-prev]').addEventListener('click',()=>{selected--;update()})
  el('[data-next]').addEventListener('click',()=>{selected++;update()})
  el('[data-first]').addEventListener('click',()=>{selected=0;update()})
  el('[data-reset]').addEventListener('click',()=>{interval=0.5;selected=1;update()})
  plot.addEventListener('click',event=>{
    const box=svg.getBoundingClientRect()
    if (!field || !box.width) return
    const offset=(event.clientX-box.left)/box.width*field.w
    selected=Math.round((offset-field.x0)/(field.x1-field.x0)*last())
    update()
  })
  update()
  scope.querySelectorAll('[data-controls]').forEach(n=>{n.hidden=false})
  if (typeof ResizeObserver!=='undefined') {
    const observer=new ResizeObserver(entries=>{
      const w=Math.round(entries[0].contentRect.width)
      if(w>0 && w!==previousWidth) draw(w)
    })
    observer.observe(plot)
  } else {
    window.addEventListener('resize',()=>draw(),{passive:true})
  }
})()
