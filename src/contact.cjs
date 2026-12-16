const {createElement:h}=require('react')
const icons={
  Instagram:'M7 3h10q4 0 4 4v10q0 4-4 4H7q-4 0-4-4V7q0-4 4-4Z M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M17.5 6.5v.3',
  LinkedIn:'M5 9v11 M5 4v.3 M10 20V9m0 5a5 5 0 0 1 10 0v6',
  Discord:'M8 5Q6 5 4 6Q1 11 1.5 17L6 19l1.3-2 M16 5q2 0 4 1 3 5 2.5 11L18 19l-1.3-2 M6 16q6 3 12 0 M7 7q5-2 10 0 M9 12v1 M15 12v1',
  GitHub:'M9 22v-3c-4 1-4-2-6-2.5 M15 22v-3.5q0-1.8-1-2.5c4-.5 7-2 7-6q0-2.5-2-4 .5-1.7-.2-4Q16 2.3 14.5 4a13 13 0 0 0-5 0Q7 2.3 5.2 2 4.5 4.3 5 6q-2 1.5-2 4c0 4 3 5.5 7 6q-1 .8-1 3',
  copy:'M9 9H21V21H9Z M5 15H3V3H15V5',
  arrow:'M5 19 19 5 M5 5h14v14',
  mail:'M2 5h20v14H2z M2 6l10 8 10-8'
}
function icon(name){
  return h('svg',{width:24,height:24,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:name==='LinkedIn'?3:1.8,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true},h('path',{d:icons[name]}))
}
module.exports=({mail,github,star})=>{
  const profiles=[
    ['LinkedIn','https://www.linkedin.com/in/anuj-shriyal-5155a8314/'],
    ['Instagram','https://www.instagram.com/anuj_98_s/'],
    ['Discord','https://discord.com/users/724983481251135589'],
    ['GitHub',github]
  ]
  return function Contact(){
    return h('section',{id:'contact','aria-labelledby':'talk-title'},
      h('div',{className:'eyebrow'},star(),'Contact'),
      h('div',{className:'connect'},
        h('div',{className:'invite'},
          h('h2',{id:'talk-title'},'Let’s talk',h('em',null,'.')),
          h('p',null,'Have a design brief, a security project or an internship in mind?'),
          h('div',{className:'mailbox'},
            h('a',{href:mail},icon('mail'),h('span',null,mail.slice(7))),
            h('button',{type:'button',id:'copyEmail','aria-label':'Copy email address',title:'Copy email address'},icon('copy')),
            h('span',{role:'status'}))),
        h('ul',{className:'profiles','aria-label':'Social profiles'},
          profiles.map(([name,href])=>h('li',{key:name},
            h('a',{href,target:'_blank',rel:'noopener noreferrer'},icon(name),name,icon('arrow')))))))
  }
}
