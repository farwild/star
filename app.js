const $=id=>document.getElementById(id),canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d')
function stars(){canvas.width=innerWidth;canvas.height=innerHeight;for(let i=0;i<innerWidth*innerHeight/700;i++){ctx.fillStyle='rgba(226,225,255,'+Math.random()*.65+')';ctx.beginPath();ctx.arc(Math.random()*innerWidth,Math.random()*innerHeight,Math.random()*1.1,0,7);ctx.fill()}}
stars();window.onresize=stars
let art='<defs><radialGradient id="sun"><stop stop-color="#ffd380" stop-opacity=".3"/><stop offset="1" stop-color="#ffc065" stop-opacity="0"/></radialGradient></defs><g fill="none" stroke="#e9bd78" stroke-width=".8">'
for(let r of [190,203,240,245,273,282])art+='<circle r="'+r+'" opacity=".5"/>'
for(let i=0;i<360;i++)art+='<path opacity=".65" transform="rotate('+i+')" d="M0 -273v'+(i%15?i%5?5:11:22)+'"/>'
for(let i=0;i<12;i++)art+='<g transform="rotate('+i*30+')"><path opacity=".55" d="M52 -196L62 -232"/><text y="-216" fill="#efcc94" stroke="none" font-size="18" text-anchor="middle">'+'午未申酉戌亥子丑寅卯辰巳'[i]+'</text><circle cy="-282" r="3" fill="#edcc90"/><ellipse rx="116" ry="191" opacity=".14"/></g>'
art+='</g><circle cy="-110" r="79" fill="url(#sun)"/><path fill="#ffdfa4" d="M-15 -139A33 33 0 1 0 31 -101A31 31 0 0 1 -15 -139"/><path d="M-96 113L-64 94L-25 110L5 105L31 130L77 119L71 89L5 105" fill="none" stroke="#ffe29c" opacity=".7"/>'
for(let [x,y] of [[-96,113],[-64,94],[-25,110],[5,105],[31,130],[77,119],[71,89],[27,-126],[-188,-80],[180,60],[-236,146],[205,-190]])art+='<g transform="translate('+x+' '+y+')"><circle r="22" fill="url(#sun)"/><path d="M0 -10L2 -2L8 0L2 2L0 10L-2 2L-8 0L-2 -2Z" fill="#ffedbc"/></g>'
$('sky').innerHTML=art
const now=new Date();$('date').max=[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-')
;['早子','丑','寅','卯','辰','巳','午','未','申','酉','戌','亥','晚子'].forEach((n,i)=>{let t=h=>String(h).padStart(2,'0');$('hour').add(new Option(n+'时　'+t(Math.max(i*2-1,0))+':00 – '+t(Math.min(i*2,23))+':59',i))})
const meanings={紫微:'统筹全局，愿意承担决策责任。留意是否给他人足够的参与空间',天机:'善于比较方案、灵活应变。选项过多时，可以给决定设一个期限',太阳:'乐于分享与带动他人。主动付出时也要表达自己的需要',武曲:'重视效率和具体成果。除了数字，也可以留意过程中的感受',天同:'重视舒适与和谐。遇到分歧时，试着早点说出真实想法',廉贞:'在意原则与界限。遇到灰色地带，可以先确认双方的期待',天府:'喜欢稳妥安排资源。留一点试错空间，有助于发现新选择',太阴:'善于观察细节，重视安全感。可以把心里反复推敲的事写下来',贪狼:'好奇心强，喜欢探索不同体验。一个阶段专注一个目标更容易积累成果',巨门:'常通过追问和讨论弄清事情。先复述对方的观点，有助于减少误会',天相:'擅长协调不同立场，关注公平。照顾他人时也记得说明自己的底线',天梁:'重视责任，愿意为人提供支持。给建议之前，可以先问对方需要什么',七杀:'面对挑战时倾向于独立判断、迅速行动。重要决定前留出复核时间',破军:'愿意打破惯例、重建秩序。尝试改变时，先想清楚哪些部分值得保留'}
const topics={命宫:'性格与习惯|面对陌生任务，你通常先做什么',父母:'长辈与沟通|哪些来自长辈的期待，你也真心认同',福德:'内在满足|什么活动能让你真正放松',田宅:'居住与归属|怎样的居住空间让你感到安心',官禄:'事业与工作|什么样的工作环境更能发挥你的长处',仆役:'朋友与合作|合作开始前，你会如何分配责任',迁移:'外出与适应|进入新环境时，什么能帮你建立信心',疾厄:'日常节奏|忙碌时，你会为休息留出时间吗',财帛:'金钱与资源|哪些开支最能体现你的优先顺序',子女:'陪伴与培养|陪伴晚辈时，你如何平衡引导和放手',夫妻:'亲密关系|发生分歧时，你希望对方怎样回应',兄弟:'手足与同辈|你和同辈之间通常怎样互相支持'}
const pname=p=>p.name==='命宫'?p.name:p.name+'宫'
function show(d,h,g,demo){
const a=iztro.astro.bySolar(d,h,g,true,'zh-CN'),ps=a.palaces
$('home').hidden=true;$('result').hidden=false;$('title').textContent=demo?'示例命盘':'本命盘'
$('grid').innerHTML='<div id="center">'+g+' · '+a.fiveElementsClass+'<br>'+d+'<br>'+a.lunarDate+'<br>'+a.time+'<br>命主 '+a.soul+' · 身主 '+a.body+'</div>'
function read(i){
let p=ps[i],op=ps[(i+6)%12],empty=!p.majorStars.length,stars=empty?op.majorStars:p.majorStars,[topic,q]=topics[p.name].split('|')
document.querySelectorAll('.cell').forEach(b=>b.classList.toggle('active',+b.dataset.i===i))
let detail=[...p.majorStars,...p.minorStars].map(s=>s.name+(s.brightness?'·'+s.brightness:'')+(s.mutagen?' 化'+s.mutagen:'')).join('　')
$('reading').innerHTML='<small>'+p.heavenlyStem+p.earthlyBranch+'　大限 '+p.decadal.range.join('–')+' 岁</small><h2>'+pname(p)+' · '+topic+'</h2><p>'+(detail||'本宫无主星及辅星')+'</p><hr>'+(empty?'<p>本宫无主星，借对宫「'+pname(op)+'」的主星作参考。</p>':'')+stars.map(s=>'<h3>'+s.name+'</h3><p>'+meanings[s.name]+'。</p>').join('')+'<hr><small>结合「'+topic+'」想一想</small><p>'+q+'？</p>'
}
for(let i of [3,4,5,6,2,7,1,8,0,11,10,9]){
let p=ps[i],b=document.createElement('button');b.className='cell';b.dataset.i=i
b.innerHTML='<small>'+p.earthlyBranch+(p.isBodyPalace?' · 身宫':'')+'</small><b>'+pname(p)+'</b>'+(p.majorStars.map(s=>s.name).join(' ')||'空宫')+'<small>'+p.decadal.range.join('–')+'</small>'
b.onclick=()=>{read(i);if(innerWidth<=820)$('reading').scrollIntoView({block:'nearest'})};$('grid').append(b)
}
read(ps.findIndex(p=>p.name==='命宫'));scrollTo(0,0)
}
$('form').onsubmit=e=>{e.preventDefault();show($('date').value,+$('hour').value,$('form').elements.sex.value,false)}
$('demo').onclick=()=>show('2000-06-15',5,'女',true)
$('back').onclick=()=>{$('result').hidden=true;$('home').hidden=false;scrollTo(0,0)}
