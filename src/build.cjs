process.env.NODE_ENV = 'production'
const fs = require('node:fs')
const write = require('./write.cjs')
const {createElement:h} = require('react')
const {renderToStaticMarkup} = require('react-dom/server')
fs.mkdirSync('dist/art',{recursive:true})
const assets=require('./art.cjs')
for(const path of ['src/style.css','src/interact.js','Resume/Anuj_Shriyal_resume.pdf']){
  write('dist/'+path.split('/').pop(),fs.readFileSync(path))
}
const github='https://github.com/AnujShriyal'
const design='https://lordxdesign.netlify.app/'
const mail='mailto:shriyalanuj@gmail.com'
const link=(href,label,className)=>h('a',{href,className},label)
const art=(file,alt='',className)=>h('img',{src:'art/'+file,alt,className,loading:'lazy',decoding:'async',...assets.responsive(file)})
const lettering=(name,alt)=>h('img',{src:'art/'+name+'.svg',alt})
const star=()=>h('i',{'aria-hidden':true,className:'star'})
const projectLink=label=>link('projects.html',label)
function Nav({active}){
  const item=(href,label)=>h('a',{href,'aria-current':active===label?'page':undefined},label)
  return h('nav',{'aria-label':'Main'},
    link('index.html',h('img',{src:'art/logo180.webp',alt:'Lord home'}),'logo'),
    h('button',{id:'toggle','aria-expanded':false,'aria-controls':'links'},'Menu'),
    h('div',{id:'links'},item('index.html','Home'),item('projects.html','Projects'),item(design,'Designs'),item('about.html','About'),item('#contact','Contact')),
    link('#contact','Let’s Talk','talk'))
}
function Hero(){
  return h('header',{id:'home'},
    h('img',{className:'sky',src:'art/hero1920.webp',srcSet:'art/hero1280.webp 1280w, art/hero1920.webp 1920w',sizes:'(max-width: 740px) 1200px, 100vw',alt:'',fetchPriority:'high'}),
    h(Nav,{active:'Home'}),
    h('div',{className:'dust','aria-hidden':true},Array.from({length:16},(_,i)=>h('b',{key:i,style:{left:(i*37%97+1)+'%',top:(i*23%74+14)+'%',animationDelay:-i*1.7+'s',animationDuration:7+i%6+'s'}}))),
    h('div',{className:'rail'},star()),
    h('div',{className:'intro'},
      lettering('intro','I’m'),
      h('h1',null,lettering('name','Anuj Shriyal'),star()),
      lettering('alias','Aka Lord, Draken, SkyLyn'),
      h('p',null,'A computer science student, designer',h('br'),'& cybersecurity enthusiast.'),
      h('div',{className:'actions'},projectLink('Explore my work'),h('a',{href:'Anuj_Shriyal_resume.pdf',download:true},'Download Resume'))),
    h('aside',null,star(),'Design.',h('br'),'Develop.',h('br'),'Secure.'),
    link('#timeline',lettering('journey','“Witness a Larper’s Journey”'),'journey'))
}
const groups=[
  ['Cybersecurity','Blockchain forensics','Cryptography','Steganography','Hardware security','Threat mitigation','OSINT','SIEM (SOC)','Splunk basics'],
  ['Languages & Systems','Python','C / C++','JavaScript','Java','SQL','HTML & CSS','Linux / Bash','Active Directory','Arduino'],
  ['Frameworks','React','FastAPI','Flask','Tailwind CSS','Next.js'],
  ['Tools','Burp Suite','Wireshark','Git & GitHub','VS Code','Postman','Figma','Photoshop','Premiere Pro','Canva']
]
const title=(file,label)=>h('h2',null,art(file+'.svg',label),h('span'),star())
function Skills(){
  return h('section',{id:'skills',className:'split'},
    h('div',null,title('skills','Skills'),
      h('div',{className:'options'},groups.map(([label],i)=>
        h('button',{key:i,'aria-pressed':i===0,'aria-controls':'list'+i},
          art('s'+i+'.svg',label),h('span',{'aria-hidden':true},'→')))),
      art('ridge1400.webp','','ridge')),
    h('div',{className:'frame',style:{'--ornament':'url(art/frame1024.webp)'},'aria-live':'polite'},
      groups.map(([label,...items],i)=>h('div',{key:i,id:'list'+i,hidden:i!==0},
        h('h3',null,label),star(),h('ul',null,items.map(item=>h('li',{key:item},item)))))))
}
function About(){
  return h('section',{id:'about',className:'split'},
    h('div',null,title('about','About me'),
      h('p',null,'I’m Anuj, a final-year computer science student at Lokmanya Tilak College of Engineering in Navi Mumbai.'),
      h('p',null,'I started out making thumbnails and posters. After 50+ freelance designs, I still spend too long nudging type around in Photoshop. I also lead design for my college council.'),
      h('p',null,'These days, I split my time between design and security.'),link('about.html','More about me ↗','inline')),
    h('div',{className:'driver'},art('quote.svg','It’s not luck, it’s ME.'),art('driver736.webp'),h('div',null,star())))
}
const years=[
 ['1st Year','2023','I joined LTCE and spent my first year figuring out where I fit in computer science.'],
 ['2nd Year','2024','I developed an interest in graphic design and landed my first freelance design job.'],
 ['3rd Year','2025','I became interested in cybersecurity and started exploring the field.'],
 ['4th Year','2026','I took part in hackathons, CTFs, and the Business Model Summit. I plan to take part in even more events.'],
 ['Graduation','2027','Expected B.E. in Computer Science and Engineering.']
]
function Timeline(){
  return h('section',{id:'timeline'},h('h2',null,'Timeline',h('em',null,'…')),
    h('div',{className:'history'},art('leap936.webp'),years.map(([title,date,text])=>
      h('article',{key:date},h('h3',null,title,' ',h('small',null,'–'),' ',date),h('p',null,text)))))
}

const Contact=require('./contact.cjs')({mail,github,star})
function Footer(){
  return h('footer',null,link('#home',art('logo180.webp','Lord — back to top'),'signature'),
    h('small',null,'© 2026 Anuj Shriyal'),star(),h('small',null,'Navi Mumbai, IN'),link('#home','Back to top ↑'))
}
function WorkHero(){
 return h('header',{id:'home',className:'workHero'},
   h('img',{className:'sky',src:'art/wings1920.webp',srcSet:'art/wings1200.webp 1200w, art/wings1920.webp 1920w',sizes:'(max-width:740px) 1200px, 100vw',fetchPriority:'high',alt:''}),
   h(Nav,{active:'Projects'}),
   h('div',{className:'rail'},star()),
   h('h1',null,lettering('script','Projects'),star()),
   h('aside',null,star(),lettering('motto','Don’t Quit')),
   h('div',{className:'workIntro'},link('#works',lettering('selected','Selected works')),
      link(github,'More on GitHub ↗')),
   h('a',{href:'#works',className:'descend','aria-label':'Scroll to projects'},'↓'))
}
function AboutHero(){
 return h('header',{id:'home',className:'bioHero'},
   h(Nav,{active:'About'}),
   h('h1',null,lettering('biotitle','About me.')),
   h('img',{src:'art/car1920.webp',srcSet:'art/car960.webp 960w, art/car1920.webp 1920w',sizes:'100vw',fetchPriority:'high',alt:'Black race car in profile',className:'car'}),
   h('div',{className:'rail'},star()))
}
const {Projects,Bio}=require('./pages.cjs')({link,star,art,design,github})
for(const [file,active,content] of [
  ['index','Home',h('main',null,h(Skills),h(About),h(Timeline),h('div',{className:'gate'},h('img',{alt:'',src:'art/gate1600.webp',srcSet:'art/gate800.webp 800w, art/gate1600.webp 1600w',loading:'lazy'}),art('vie.svg','C’est la vie')))],
  ['projects','Projects',h(Projects)],
  ['about','About',h(Bio)]
]){
const page=h('html',{lang:'en'},h('head',null,h('meta',{charSet:'utf-8'}),
 h('meta',{name:'viewport',content:'width=device-width, initial-scale=1'}),
 h('title',null,(active==='Home'?'':active+' | ')+'Anuj Shriyal — Design, Development & Cybersecurity'),
 h('meta',{name:'description',content:'Anuj Shriyal is a designer and computer science student in Navi Mumbai working on encrypted file sharing, hardware security and blockchain forensics.'}),
 h('link',{rel:'icon',href:'art/logo180.webp'}),h('link',{rel:'stylesheet',href:'style.css'}),h('script',{defer:true,src:'interact.js'})),
 h('body',null,h('div',{className:'light','aria-hidden':true},star()),h('div',{className:'progress','aria-hidden':true}),
    file==='index'?h(Hero):file==='projects'?h(WorkHero):h(AboutHero),
    content,h(Contact),h(Footer)))
write('dist/'+file+'.html','<!doctype html>'+renderToStaticMarkup(page))
}
