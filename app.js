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
installReports(ps,read);read(ps.findIndex(p=>p.name==='命宫'));scrollTo(0,0)
}
$('form').onsubmit=e=>{e.preventDefault();show($('date').value,+$('hour').value,$('form').elements.sex.value,false)}
$('demo').onclick=()=>show('2000-06-15',5,'女',true)
$('back').onclick=()=>{$('result').hidden=true;$('home').hidden=false;scrollTo(0,0)}

// 每个主题取三个不同的观察角度。星曜文字依次对应财运、爱情、健康、事业、人际、家庭。
const lenses = {
紫微:['你可能更愿意统筹一整笔钱，尤其重视支出能否换来长期主动权。一起花钱时，别让负责安排变成独自买单。','你可能习惯用安排未来来表达认真。定行程之前，先问对方最期待一起做什么，给彼此都留出选择权。','习惯做决定的人，休息时也容易惦记全局。试着把一次活动的安排全交给别人，观察自己能否安心参与。','你可能喜欢把分散的人和资源组织成一个项目。带团队时，分清哪些决定必须亲自做，哪些能交给伙伴。','你容易成为聚会的召集人。偶尔让别人定时间地点，也能听见平时较少发言的朋友的想法。','你可能习惯为家人做长远打算。重大安排先问每个人的优先项，再决定谁来负责。'],
天机:['你容易发现不同的变现方法，也容易在工具、课程和试验上反复投入。可以先核对上一次尝试带来了什么实际回报。','你可能很会推敲对方的言外之意。消息回复慢时，先问清对方的节奏，少让猜测替你下结论。','脑子里同时转着几套计划时，休息也像在做选择。把没做完的事记在纸上，看看哪种活动能让注意力回到当下。','你可能喜欢拆问题、做研究和改流程。给探索设一个交付日期，避免一直比较方案。','你常能替别人想到好几条路。朋友倾诉时，先问一句想听建议还是只想聊一聊。','面对搬家或日程变化，你可能擅长想备选方案。和家人约好什么时候拍板，可以少一些反复。'],
太阳:['你的付出容易被人看见，分享经验和服务他人可能成为价值来源。先说清哪些是人情帮忙，哪些属于有偿工作。','你可能用主动关心和陪伴表达爱。留意自己付出很多时，是否也说清了想得到怎样的回应。','安排别人的事可能占满一天。回想最近一次真正属于自己的空闲，看看它有没有被临时请求打断。','公开表达、教学或面对客户的环节可能让你更有参与感。展示成果时，也把幕后投入和分工讲清楚。','你可能很快把新人带进圈子。热心介绍资源前，先征求双方的同意。','你可能经常主动照顾家人。让其他人也有固定负责的事，关心才能相互流动。'],
武曲:['你可能习惯用数字衡量付出。比较两份工作时，把准备、沟通和返工时间也记进去，才看得清实际时薪。','你可能通过解决问题来表达可靠。对方说累时，可以先听听发生了什么，再讨论如何处理。','你可能喜欢用完成量衡量一天。试着也记下做完事情后的感受，看看安排是否留有余地。','你可能在目标明确、结果可核对的任务中更能发挥。谈项目时先确认验收标准和资源上限。','你重视说到做到。遇到做事节奏不同的人，明确约定交付日期，比默默等待更省心。','你可能乐于管理家庭账目。定期一起看账单，也给每个人留一点自主安排的空间。'],
天同:['舒适和便利可能是你愿意花钱的地方。看看近一个月的小额续费，哪些仍在给生活带来实际便利？','你可能向往轻松、能一起享受日常的关系。为了气氛和睦而答应之前，问问自己是否真的愿意。','没有任务的空闲可能让你感觉放松。留意哪种消遣结束后更自在，哪种只是让时间过去。','你可能很在意团队氛围，也擅长让合作更顺畅。遇到不合理的临时任务，试着说出你需要调整的地方。','一起吃饭、散步这类低压力的相处，可能更容易让你建立信任。偶尔也主动提出自己的偏好。','你可能愿意把家营造成一个放松的地方。遇到家务分歧，约一个具体时间谈，别让小事一直悬着。'],
廉贞:['你可能特别在意利益分配是否公平。与熟人合作时，提前写清成本、分成和退出条件，能减少日后摩擦。','你可能很看重承诺与个人界限。把对隐私、社交和独处的期待说清楚，比用试探确认心意更直接。','当现实安排和个人原则冲突时，可以留意自己是否反复回想。给这件事设一个讨论时间，其他时间先放下。','你可能善于发现流程里的模糊地带。遇到职责交叉的任务，先把决定权和责任谈清楚。','你重视信任和分寸。朋友要求你替人保密或传话时，可以明确哪些事你愿意参与。','你可能对家庭规则有清晰想法。区分共同约定和个人习惯，能给同住的人更多余地。'],
天府:['你可能更看重收入的稳定感和手中可调动的资源。盘点已有工具、技能和固定支出，看看哪些资源一直闲置。','你可能通过稳定的日常建立信任。除了守约和照顾生活，也可以直接问问对方最近最期待什么变化。','熟悉的环境和可预期的安排可能让你更自在。忙碌的一周里，保留一个不被临时安排挤掉的休息时段。','你可能擅长维护长期项目、分配资源和稳定交付。定期检查旧流程是否还值得保留。','你可能偏爱长期、稳定的交往。朋友依赖你的安排时，偶尔也让他们承担组织工作。','你可能把居住稳定和物品齐备看得很重。添置新物品之前，先商量谁会用、放哪里、谁维护。'],
太阴:['你可能善于发现细小的成本变化，也重视钱带来的安心感。区分真正需要的保障和为了缓解不安而重复购买的东西。','你容易留意语气和细节，也可能期待对方自然察觉你的需要。把期待说成一个具体请求，对方更容易回应。','安静、少打扰的空间可能对你很重要。观察一天中哪些声音、消息或安排最常打断独处。','你可能在细节打磨、文字、分析或设计中找到成就感。把看不见的修改过程记录下来，让贡献更清楚。','你可能更容易在一对一交流中建立信任。留意对方是否也愿意听你说自己的事。','家里的光线、安静程度和个人空间可能影响你的舒适感。先从一个常用角落开始调整。'],
贪狼:['你可能愿意为新体验、人际往来和兴趣付费。回看一笔新鲜感过去后的消费，想想自己还会不会再选一次。','你可能容易被有共同兴趣、能带来新体验的人吸引。也留意平淡日子里，两个人能否自在相处。','丰富的活动可能让你兴奋，也容易把休息日排满。试着比较热闹聚会和安静独处之后的感受。','你可能喜欢跨领域合作和接触新机会。挑一个有明确成果的方向深入，其他想法先记下来。','你容易因兴趣认识新朋友。想把认识变成熟悉，可以安排一次具体的后续见面。','你可能喜欢在家聚会或尝试新布置。预先和同住的人商量安静时间及收拾分工。'],
巨门:['表达、解释复杂问题和谈判可能是你创造价值的方式。报价时写明修改次数和交付范围，减少口头理解的差异。','你可能通过把问题谈透来确认关系。争论时先复述对方在意的事，再解释自己的立场，看看误会出在哪里。','一段没说清的对话可能占用你的空闲。分开记下已知事实和自己的推测，看看还有什么值得当面确认。','你可能擅长发现漏洞、澄清需求和说服他人。指出问题时附上一个可执行的改法，更容易推动合作。','你可能喜欢深入讨论，也在意措辞准确。若气氛突然变紧，先确认大家是在讨论观点还是表达感受。','你可能习惯把家事讲出道理。发生争执时，一次只谈眼前一件事，避免翻出积累的旧账。'],
天相:['你可能擅长协调合作中的资源与报酬。别漏算沟通、排期和善后所花的时间，这些也是你的投入。','你可能很在意关系是否对等。与其逐件计算谁做得多，可以讨论哪一件事最让彼此感到负担。','频繁配合别人的日程，可能让自己的休息被切碎。看看哪些邀约可以换到更合适的时间。','你可能善于协调各方、把控品质。接手协调工作前，确认自己能调动哪些资源。','你容易成为朋友之间的调解者。双方有矛盾时，先确认他们是否都希望你参与。','你可能常在家人之间平衡意见。轮流主持家庭讨论，也让自己的偏好有机会被听见。'],
天梁:['你可能愿意靠经验、指导和长期口碑积累价值。记录别人反复来请教的问题，看看哪些经验能整理成清晰的服务。','你可能容易扮演照顾者。主动帮忙前先问对方需要什么，也给对方照顾你的机会。','承担照顾责任时，可能连空闲都在惦记别人。列一件可以请人分担的事，给自己留出完整的休息时间。','你可能喜欢带新人、处理疑难或守住质量标准。把经验写成清单，可以减少重复救场。','朋友遇到难题可能愿意听你的经验。说完建议后，给对方自己选择的空间。','你可能很重视长辈和晚辈的需要。把照料责任摊开讨论，避免长期只落在一个人身上。'],
七杀:['你可能愿意为有挑战的目标集中投入。遇到时间紧的机会，先列明最坏情况下要付出的金钱和时间，再判断是否适合。','你可能喜欢直接、独立的相处方式。决定关系下一步之前，给对方足够时间考虑，也明确自己的节奏。','高强度任务结束后，你可能马上寻找下一个目标。可以留意从忙碌切换到放松通常需要多久。','你可能喜欢独立负责难题、快速做决定。把关键节点提前同步给同事，能减少独自承担的压力。','你可能欣赏干脆、敢承担的人。面对需要更多时间的人，可以约好答复时间，避免把沉默当成拒绝。','你可能习惯迅速解决家中突发状况。影响全家的决定，记得留出共同讨论的时间。'],
破军:['你可能愿意为转型、更换工具或尝试新模式投入。把一次性成本和后续维护分开记，看看改变真正需要多少资源。','关系中你可能很重视成长和改变。想打破旧习惯时，先谈一个双方愿意试行的小变化，再一起回顾体验。','日程突然改变时，原有的放松方式可能跟着中断。找一个在换环境时也能保留的小习惯。','你可能擅长重新设计低效流程。先在小范围试行，再用前后结果说明改变的价值。','你可能在新环境中很快认识伙伴。转换圈子时，想想哪些旧关系值得主动维系。','你可能享受重新布置或改变生活方式。先试一处可恢复的调整，再决定是否扩大范围。']
}
const reports=[
 ['财运','金钱与资源','财帛|用钱与留钱|0','官禄|收入从哪里来|3','田宅|长期积累与生活成本|5','回看最近一个月的收入和开销，把最耗时间的一项工作、最值得的一笔消费和最少使用的一件物品写下来。三者放在一起，你最想改变哪一项？'],
 ['爱情','亲密关系','夫妻|你期待的相处方式|1','命宫|你如何表达在乎|1','福德|亲密与独处的平衡|2','单身时，可以写下三个让你感到被尊重的具体行为。有伴侣时，试着各自说出最近一次感到被理解的时刻，再约定下周想一起做的一件小事。'],
 ['健康','身心与日常节奏','疾厄|忙碌时的生活节奏|2','福德|什么能让你放松|2','官禄|工作中的精力消耗|3','选一个普通工作日和一个休息日，各记下最放松与最疲惫的时刻。对照当时的活动、环境和人际互动，看看哪件事可以少安排一次。'],
 ['事业','职业与成长','官禄|适合发挥的工作方式|3','迁移|进入新环境|4','财帛|如何衡量工作回报|0','找一件近期做得顺手的任务，写下你解决了什么问题、谁因此受益、结果能否展示。把它整理成一段能在面试或谈合作时使用的经历。'],
 ['人际','朋友与合作','仆役|交友与合作偏好|4','兄弟|同辈之间的分寸|4','命宫|你在群体中的角色|3','回想最近一次合作，分别写下谁在决定、谁在执行、谁在收尾。如果几项都落在同一个人身上，下次开始前可以怎样重新分工？'],
 ['家庭','家人与归属','田宅|家的舒适感|5','父母|和长辈沟通|5','子女|陪伴晚辈与传递经验|4','挑一件经常反复出现的家事，说出自己希望保留的习惯和愿意调整的部分。独居时，也可以用这个问题梳理自己与家人的联系频率。']
]
function installReports(ps,read){
 const board=$('grid').parentElement, reading=$('reading')
 if(!$('sections')){
  const style=document.createElement('style')
  style.textContent=`
  #result{row-gap:20px;align-content:start}
  #sections,#report{grid-column:1/-1}
  #sections{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px}
  #sections button{flex:1;white-space:nowrap;background-color:#16203b;padding:11px 6px;border-radius:9px;color:#c5cfe6}
  #sections button.active{color:#ffe1aa;background:#3b322e}
  #report{padding:clamp(17px,3vw,34px);scroll-margin-top:12px}
  #report p{line-height:1.9;margin:9px 0 15px}
  #report h2{margin:5px 0 16px}
  .angles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}
  .angle{border-top:1px solid #a8b3ce44;padding-top:18px}
  .angle button{font-size:14px;padding:7px 0;text-align:left;color:#bfcde8;white-space:normal}
  .angle b{color:#f5d8a2;font-weight:500}
  .exercise{background:#0d162998;padding:18px;border-radius:12px;margin:12px 0}
  #report .exercise p{margin:6px 0}
  #report .row button{padding:10px 0}
  #report .notice{color:#e8cca3;font-size:14px}
  @media(max-width:820px){#sections{display:grid;grid-template-columns:repeat(3,1fr);margin-bottom:16px}#sections button:first-child{grid-column:1/-1}.angles{display:block}.angle{margin-top:14px}#report h3{font-size:19px}#report h2{font-size:22px}#report .row{gap:12px}}
  `
  document.head.append(style)
  board.insertAdjacentHTML('beforebegin','<nav id="sections" aria-label="命盘与分类解读"></nav>')
  reading.insertAdjacentHTML('afterend','<article class="panel" id="report" aria-live="polite" hidden></article>')
 }
 const nav=$('sections'), report=$('report')
 nav.replaceChildren()
 function select(k,focusPalace){
  const chart=k===-1
  board.hidden=reading.hidden=!chart;report.hidden=chart
  Array.from(nav.children).forEach((b,j)=>{b.classList.toggle('active',j===k+1);b.setAttribute('aria-pressed',String(j===k+1))})
  if(chart){if(focusPalace!=null)read(focusPalace);return}
  const [label,title,...parts]=reports[k],exercise=parts.pop()
  const blocks=parts.map((part,j)=>{
   const [name,heading,lens]=part.split('|'),i=ps.findIndex(p=>p.name===name),p=ps[i]
   const borrowed=!p.majorStars.length,source=borrowed?ps[(i+6)%12]:p
   const basis=pname(p)+(borrowed?'空宫，借'+pname(source):'')+' · '+source.majorStars.map(s=>s.name+(s.mutagen?'化'+s.mutagen:'')).join('、')
   return '<section class="angle"><h3>'+heading+'</h3><button data-palace="'+i+'">'+basis+' ↗</button>'+source.majorStars.map(s=>'<p><b>'+s.name+'</b>　'+lenses[s.name][lens]+'</p>').join('')+'</section>'
  })
  report.innerHTML='<div class="row"><small>'+($('title').textContent)+'　/　'+label+'</small><button id="editBirth">修改出生信息</button></div><h2>'+title+'</h2>'+(k===2?'<p class="notice">命盘无法判断身体状况或疾病风险。如有不适，请咨询医生。</p>':k===0?'<p class="notice">以下只讨论金钱习惯，无法预测收益，不构成投资建议。</p>':'')+'<p>'+summaryFor(k,parts,ps)+'</p><div class="angles">'+blocks.join('')+'</div><div class="exercise"><h3>试着做一次</h3><p>'+exercise+'</p></div><small>按三个宫位的主星分别解读，点击宫位可回看原盘。四化仅作标注。内容仅供文化体验与自我观察。</small><div class="row"><button id="toChart">← 十二宫命盘</button><button id="nextTopic">继续看'+reports[(k+1)%reports.length][0]+' →</button></div>'
  $('editBirth').onclick=()=>$('back').click()
  $('toChart').onclick=()=>{select(-1);nav.scrollIntoView()}
  $('nextTopic').onclick=()=>{select((k+1)%reports.length);nav.scrollIntoView()}
  report.querySelectorAll('[data-palace]').forEach(b=>b.onclick=()=>{select(-1,+b.dataset.palace);nav.scrollIntoView()})
 }
 ;['十二宫命盘',...reports.map(r=>r[0])].forEach((name,i)=>{
  const b=document.createElement('button');b.textContent=name;b.onclick=()=>select(i-1);nav.append(b)
 })
 select(-1)
}

const starFocus={
 紫微:'掌握方向',天机:'保留选择',太阳:'主动付出',武曲:'看见成果',天同:'享受日常',廉贞:'明确边界',天府:'保持稳定',太阴:'照顾细节',贪狼:'探索新鲜感',巨门:'把话说清楚',天相:'兼顾公平',天梁:'承担责任',七杀:'独立决定',破军:'打破惯例'
}
function summaryFor(k,parts,ps){
 const [a,b,c]=parts.map(part=>{
  const i=ps.findIndex(p=>p.name===part.split('|')[0])
  const p=ps[i].majorStars.length?ps[i]:ps[(i+6)%12]
  return p.majorStars.map(s=>'「'+starFocus[s.name]+'」').join('和')
 })
 return [
  '从财帛宫看，你花钱时可能更看重'+a+'。放到工作中，'+b+'可能是你创造收入的方式。遇到长期支出时，再从'+c+'的角度想一想，这笔钱能否让日常生活更接近你的期待？',
  '在亲密关系里，你可能期待'+a+'，自己表达爱意时却更习惯'+b+'。这两种需要能否被彼此看见，值得聊一聊。谈到个人空间，也别忽略自己对'+c+'的需要。',
  '从生活节奏看，可以观察自己在忙碌时有多在意'+a+'。工作中若把很多精力放在'+c+'上，休息时可以试试换个方向，把'+b+'留给自己的生活。',
  '工作中，你可能更愿意把力气花在'+a+'上。进入新团队时，'+b+'可能影响你建立信任的方式。衡量一份工作是否值得长期投入，还可以问自己，它能否满足你对'+c+'的期待？',
  '朋友相处时，你可能很重视'+a+'。面对熟悉的同辈，你又可能格外在意'+b+'。一起做事时，试着把自己希望'+c+'的想法提前说出来。',
  '对你来说，家的舒适感可能与'+a+'有关。与长辈相处时，你可能更重视'+b+'，在陪伴晚辈时又更强调'+c+'。留意这些习惯会怎样影响一家人的共同决定。'
 ][k]
}
