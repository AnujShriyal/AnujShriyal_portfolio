// Illustrative sequences with fictional sample data, rendered as inline SVG.
const {createElement:h}=require('react')
const red='#ef4253', muted='#aaa8af'
const rect=(x,y,width,height,fill='#19191f',rx=10,stroke='#47464c',className)=>h('rect',{x,y,width,height,rx,fill,stroke,className})
const line=(d,stroke='#eee',strokeWidth=2,className)=>h('path',{d,stroke,strokeWidth,fill:'none',strokeLinecap:'round',strokeLinejoin:'round',className})
const dot=(cx,cy,r,fill='#eee',className)=>h('circle',{cx,cy,r,fill,className})
const txt=(x,y,text,fontSize=18,fill='#eee',className)=>h('text',{x,y,fontSize,fill,className},text)
const series=(n,fn)=>Array.from({length:n},(_,i)=>h('g',{key:i},fn(i)))
const state=(x,y,a,b)=>h('g',null,txt(x,y,a,18,'#fff','beforeState'),txt(x,y,b,18,'#fff','afterState'))
const bar=(x,y,w)=>h('g',null,rect(x,y,w,5,'#39373c',2,'none'),rect(x,y,w,5,red,2,'none','meter'))
function share(){
 return h('g',null,
  rect(48,53,363,173),line('M77 82h29l14 14v42H77z M106 82v15h14 M86 111h24 M86 121h17'),
  txt(140,104,'Case notes.pdf',22),txt(140,131,'2.4 MB    /    AES-256',15,muted),
  bar(77,159,305),state(77,199,'Encrypting file…','Ready to share'),
  h('g',{className:'lift'},rect(264,194,245,99,'#eee',10,'none'),
  txt(284,224,'ONE-TIME CODE',14,'#5e5960'),
  series(6,i=>h('g',null,rect(284+i*35,237,29,37,'#dad7d8',4,'none'),txt(292+i*35,263,'482915'[i],21,'#15141a','pinDigit d'+i)))))
}
function vault(){
 return h('g',null,
  rect(123,55,309,216,'#151519',20),
  rect(203,43,149,24,'#303035',5),series(9,i=>line('M'+(219+i*15)+' 49v12',muted,3)),
  txt(153,108,'SECUROKEY',16,muted),txt(288,108,'BME VAULT',15,'#ff7983'),dot(398,102,5,red,'pulse'),
  rect(150,128,255,79,'#09090b',5),
  line('M176 159v-8a11 11 0 0 1 22 0v8',red,3,'shackle'),
  rect(169,160,36,29,red,4,'none'),dot(187,173,3,'#09090b'),
  series(4,i=>dot(242+40*i,169,7,'#ddd','digit d'+i)),
  state(154,247,'Enter PIN','Vault unlocked'),line('M364 241h29m-8-8 8 8-8 8',red,3))
}
function trace(){
 const route='M63 172L175 106 278 183 393 119 495 176'
 return h('g',null,
  line('M63 172L174 242 278 183 298 67 393 119 426 244 495 176 M175 106L174 242M175 106L298 67M278 183L426 244','#55535b',1),
  line(route,'#833343',3),line(route,red,4,'pathTrace'),
  ...[[174,242],[298,67],[426,244],[63,172],[175,106],[278,183],[393,119],[495,176]].map(([x,y],i)=>h('g',{key:i},
   dot(x,y,i<3?10:19,i<3?'#444249':'#e5e1df'),dot(x,y,i<3?6:15,'#16161b'),dot(x,y,i<3?2:5,i<3?muted:red))),
  txt(36,136,'Wallet',16),txt(444,142,'Exchange',16),state(33,301,'Tracing transfers…','4 hops to exchange'))
}
function phish(){
 return h('g',null,rect(65,44,400,226),
  line('M91 72h34v25H91z M91 72l17 14 17-14',red),
  txt(140,91,'Inbox',20),txt(357,90,'09:41 AM',14,muted),
  line('M65 115H465','#47464c',1),txt(91,151,'Verify your account now',22),
  txt(91,181,'support@notice.example',16,muted),
  rect(92,205,220,8,'#44434a',3,'none'),rect(92,226,152,8,'#44434a',3,'none'),
  line('M65 119H465',red,2,'scanLine'),
  h('g',{className:'lift'},rect(277,215,230,70,'#a61b29',9,'none'),
  line('M298 238l12-4 12 4v10q0 11-12 18-12-7-12-18z M310 243v8m0 5v1'),
  state(338,256,'Scanning…','Phishing risk')))
}
function study(){
 return h('g',null,
  h('circle',{cx:160,cy:160,r:100,stroke:'#37353b',strokeWidth:7,fill:'#111114'}),
  h('circle',{cx:160,cy:160,r:100,stroke:red,strokeWidth:7,fill:'none',strokeLinecap:'round',transform:'rotate(-90 160 160)',className:'timer'}),
  txt(130,133,'FOCUS',15,muted),txt(97,185,'24:59',46,'#eee','beforeState'),txt(97,185,'25:00',46,'#eee','afterState'),
  txt(307,100,'Study streak',21),series(21,i=>rect(307+i%7*28,122+Math.floor(i/7)*28,21,21,['#3b3036','#742833','#c32839','#322830'][i*7%4],4,'none',i===20?'pulse':undefined)),
  state(307,247,'Session active','+ 50 XP earned'))
}
function bme(){
 const bits='01001001'
 const order=[4,0,6,2,7,1,3,5]
 return h('g',null,
  rect(44,33,462,264,'#141418',12),
  txt(76,73,'notes.txt',20),txt(356,73,'BIT GROUPS',14,muted),
  series(8,i=>{
    const x=96+51*i, end=96+51*order[i]
    const d='M'+x+' 125 C'+x+' 170 '+end+' 145 '+end+' 192'
    return h('g',null,
      line(d,'#4b3a42',1.5),line(d,i%2?red:'#e6d9de',1.7,'bitRoute'),
      rect(x-17,89,34,35,'#292831',5),txt(x-6,114,bits[i],20),
      rect(end-17,192,34,35,i%2?'#841f2c':'#36333c',5,'none'),
      txt(end-6,217,bits[i],20))
  }),
  state(76,269,'Grouping bits…','notes.txt.bme'),
  h('g',{className:'afterState'},dot(392,261,9,red),dot(392,261,4,'#141418'),
    line('M402 261h28m-4 0v8m-8-8v5',red,4),txt(441,267,'Key',16)))
}
const scenes={BME:bme,ShareMate:share,SecuroKey:vault,ChainTrace:trace,PhishShield:phish,'Study Quest':study}
module.exports=function Demo({title}){
 return h('div',{className:'demo','aria-hidden':true},
  h('svg',{viewBox:'0 0 550 330'},scenes[title]()))
}

