const {createElement:h} = require('react')
const {projects,experience} = require('./content.cjs')

module.exports = ({link,star,art,design,github})=>{
  function Projects(){
    const Demo = require('./previews.cjs')
    return h('main',{className:'showcase'},
      h('div',{id:'works'},
        h('div',{className:'controls'},
          h('span',null,'01 — '+String(projects.length).padStart(2,'0')),
          h('button',{id:'motion',type:'button','aria-pressed':false},'Pause previews')),
        projects.map(({title,field,stack,intro,detail,note,url},i)=>
          h('article',{className:'feature',key:title,id:title.toLowerCase().replaceAll(' ','-')},
            h('div',{className:'description'},
              h('div',{className:'counter'},'Project 0'+(i+1),h('span'),star()),
              h('h2',null,title),h('small',null,field),h('p',null,intro),
              h('div',{className:'stack'},stack.split('/').map(t=>h('span',{key:t},t.trim()))),
              h('div',{className:'projectLinks'},
                h('button',{type:'button','aria-controls':'note'+i,'aria-expanded':false},'Project notes'),
                title==='SecuroKey'&&link('#bme','Explore BME ↓'),
                title==='BME'&&link('#securokey','See SecuroKey ↑'),
                url&&link(url,'Visit site ↗')),
              h('div',{id:'note'+i,hidden:true},h('p',null,detail),h('p',null,note))),
            h(Demo,{title})))),
      h('div',{className:'hands'},art('hands1800.webp','A human hand and a robotic hand sketching together')))
  }

  function Bio(){
    const Icon=require('./emblems.cjs')
    return h('main',{className:'story'},
      h('div',{className:'preface'},
        h('div',{className:'opening'},
          h('p',null,'I’m ',h('strong',null,'Anuj Shriyal.'),' I started with posters and thumbnails. Now I build web apps and hardware, usually with a security question in mind.'),
          h('div',{className:'bioLinks'},link(design,'Design portfolio ↗','inline'),
            h('a',{href:'Anuj_Shriyal_resume.pdf',download:true,className:'inline'},'Download résumé ↓'))),
        h('div',{className:'collage'},art('portrait256.webp','','blurred'),art('flowers580.webp','','lilies'))),
      h('section',{className:'record','aria-labelledby':'career'},
        h('h2',{id:'career'},art('experience.svg','Experience & education'),star(),h('span')),
        experience.map(([period,title,place,text],i)=>h('article',{key:title},
          h(Icon,{index:i}),h('div',{className:'role'},h('h3',null,title),h('strong',null,place),h('p',null,text)),
          h('span',{className:'period'},period)))),
      h('div',{className:'bamboo'},
        h('img',{loading:'lazy',alt:'',src:'art/ink1920.webp',srcSet:'art/ink960.webp 960w, art/ink1120.webp 1120w, art/ink1920.webp 1920w',sizes:'(max-width:740px) 140vw, 100vw'}),
        art('trying.svg','At least I’m trying.')))
  }
  return {Projects,Bio}
}
