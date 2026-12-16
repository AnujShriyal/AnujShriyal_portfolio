const toggle = document.querySelector('#toggle')
const menu = document.querySelector('#links')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
function setMenu(open){
  toggle.setAttribute('aria-expanded',open)
  toggle.textContent = open ? 'Close' : 'Menu'
}
toggle.onclick = () => setMenu(toggle.getAttribute('aria-expanded') !== 'true')
document.addEventListener('click',event=>{
  if(toggle.getAttribute('aria-expanded')==='true' && !toggle.contains(event.target)) setMenu(false)
})
document.addEventListener('keydown',event=>{
  if(event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true'){
    setMenu(false)
    toggle.focus()
  }
})
const frame = document.querySelector('.frame')
const buttons = [...document.querySelectorAll('.options button')]
let resize
function select(button){
  if(button.getAttribute('aria-pressed') === 'true') return
  const height = frame.getBoundingClientRect().height
  resize?.cancel()
  buttons.forEach(item=>{
    item.setAttribute('aria-pressed', item === button)
    document.getElementById(item.getAttribute('aria-controls')).hidden = item !== button
  })
  if(!reduced.matches){
    resize = frame.animate([{height:height+'px'},{height:frame.offsetHeight+'px'}],
      {duration:420,easing:'cubic-bezier(.2,.7,.2,1)'})
  }
}
buttons.forEach((button,index)=>{
  button.onclick = ()=>select(button)
  button.onkeydown = event=>{
    const step = {ArrowDown:1,ArrowUp:-1}[event.key]
    if(!step) return
    event.preventDefault()
    const next = buttons[(index+step+buttons.length)%buttons.length]
    next.focus()
    select(next)
  }
})
if(!reduced.matches && 'IntersectionObserver' in window){
  const heroObserver=new IntersectionObserver(([entry])=>{
    entry.target.classList.toggle('offscreen',!entry.isIntersecting)
  })
  heroObserver.observe(document.querySelector('header'))
  const observer = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('visible')
        observer.unobserve(entry.target)
      }
    })
  })
  document.querySelectorAll('.split>div,article,#contact,.collage,.bamboo,.gate,footer').forEach(element=>{element.classList.add("reveal");observer.observe(element)})
}

const motion = document.querySelector('#motion')
if(motion){
  const works = document.querySelector('#works')
  function setMotion(enabled){
    works.classList.toggle('paused',!enabled)
    if(enabled) works.classList.add('playing')
    motion.textContent=enabled?'Pause previews':'Play previews'
    motion.setAttribute('aria-pressed',!enabled)
  }
  setMotion(!reduced.matches)
  motion.onclick=()=>setMotion(works.classList.contains('paused'))
  reduced.addEventListener('change',()=>setMotion(!reduced.matches))
  if('IntersectionObserver' in window){
    const previewObserver=new IntersectionObserver(entries=>{
      for(const entry of entries) entry.target.classList.toggle('resting',!entry.isIntersecting)
    })
    works.querySelectorAll('.demo').forEach(demo=>previewObserver.observe(demo))
  }
  works.querySelectorAll('[aria-controls]').forEach(button=>{
    const notes=document.getElementById(button.getAttribute('aria-controls'))
    button.onclick=()=>{
      notes.hidden=!notes.hidden
      button.setAttribute('aria-expanded',!notes.hidden)
    }
  })
}


// Only track a fine pointer and let CSS handle compositing.
const light=document.querySelector('.light')
const finePointer=matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)')
let nextPaint=0
let pointer
function followPointer(event){
  pointer=event
  if(nextPaint) return
  nextPaint=requestAnimationFrame(()=>{
    nextPaint=0
    light.style.transform='translate3d('+pointer.clientX+'px,'+pointer.clientY+'px,0)'
    light.classList.add('on')
    light.classList.toggle('over',!!pointer.target.closest('a,button'))
  })
}
function hideLight(){
  cancelAnimationFrame(nextPaint)
  nextPaint=0
  light.classList.remove('on')
}
function syncPointer(){
  hideLight()
  if(finePointer.matches) document.addEventListener('pointermove',followPointer,{passive:true})
  else document.removeEventListener('pointermove',followPointer)
}
document.documentElement.addEventListener('pointerleave',hideLight)
window.addEventListener('blur',hideLight)
finePointer.addEventListener('change',syncPointer)
syncPointer()


const copyEmail=document.querySelector('#copyEmail')
let clearFeedback
copyEmail.onclick=async()=>{
  const address=copyEmail.previousElementSibling.querySelector('span')
  const status=copyEmail.nextElementSibling
  try{
    await navigator.clipboard.writeText(address.textContent)
    status.textContent='Email copied'
  }catch{
    const selection=window.getSelection()
    selection.selectAllChildren(address)
    status.textContent='Email selected. Copy to clipboard.'
  }
  clearTimeout(clearFeedback)
  clearFeedback=setTimeout(()=>{status.textContent=''},3000)
}
