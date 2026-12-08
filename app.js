let lang='en',stars=Number(localStorage.getItem('psaStars')||0),best=Number(localStorage.getItem('psaBest')||0),currentMode='choose',questions=[],index=0,score=0,answered=false;
const bank={
choose:[
{q:'She ___ to school every day.',a:['go','goes','going','gone'],c:1,h:'She = he / she / it'},
{q:'My friends ___ football after school.',a:['plays','play','playing','played'],c:1,h:'My friends = they'},
{q:'Tom ___ his teeth every morning.',a:['brush','brushes','brushing','brushs'],c:1,h:'Add -es after -sh'},
{q:'We ___ English on Sunday.',a:['studies','study','studys','studying'],c:1,h:'We + base verb'},
{q:'The cat ___ milk.',a:['like','liking','likes','liks'],c:2,h:'The cat = it'}],
fill:[
{q:'He ___ (watch) TV at night.',a:['watch','watches','watchs','watching'],c:1,h:'He + verb + es'},
{q:'I ___ (eat) breakfast at 7.',a:['eats','eating','eat','ate'],c:2,h:'I + base verb'},
{q:'Sara ___ (study) English.',a:['studys','study','studies','studying'],c:2,h:'Consonant + y → ies'},
{q:'They ___ (live) in Jordan.',a:['lives','live','living','lived'],c:1,h:'They + base verb'},
{q:'Dad ___ (fix) the car.',a:['fix','fixes','fixs','fixing'],c:1,h:'Add -es after x'}],
true:[
{q:'He play football every day.',a:['True','False'],c:1,h:'Correct: He plays football.'},
{q:'They go to school by bus.',a:['True','False'],c:0,h:'They + go'},
{q:"She doesn't likes pizza.",a:['True','False'],c:1,h:"After doesn't, use like."},
{q:'Do you speak English?',a:['True','False'],c:0,h:'Do + you + base verb'},
{q:'My brother watches cartoons.',a:['True','False'],c:0,h:'Brother = he; add -es'}],
order:[
{q:'Put the words in order: (every day / reads / Ali / books)',a:['Ali reads books every day.','Reads Ali every day books.','Every day books Ali reads.','Ali read books every day.'],c:0,h:'Start with the subject: Ali'},
{q:'Put the words in order: (like / I / apples)',a:['Like I apples.','I apples like.','I like apples.','Apples I likes.'],c:2,h:'Subject + verb + object'},
{q:'Put the words in order: (does / she / swim / ?)',a:['She swim does?','Does she swim?','Does swim she?','She does swims?'],c:1,h:'Does + subject + base verb?'},
{q:'Put the words in order: (doesn’t / he / coffee / drink)',a:["He doesn't drink coffee.","He doesn't drinks coffee.","Doesn't he coffee drink.","He drink doesn't coffee."],c:0,h:"Doesn't + base verb"},
{q:'Put the words in order: (usually / we / early / get up)',a:['Usually get up we early.','We gets up early usually.','We usually get up early.','We usually gets up early.'],c:2,h:'We + base verb'}],
boss:[
{q:'Mona ___ her homework every evening.',a:['do','does','doing','dos'],c:1,h:'She = does'},
{q:'___ your parents work in a hospital?',a:['Does','Do','Are','Is'],c:1,h:'Parents = they'},
{q:"Omar doesn't ___ spicy food.",a:['likes','like','liking','liked'],c:1,h:"After doesn't: base verb"},
{q:'The sun ___ in the east.',a:['rise','rises','rising','rised'],c:1,h:'A fact: it rises'},
{q:'Which sentence is correct?',a:['She go to bed early.','She goes to bed early.','She going to bed early.','She does goes to bed early.'],c:1,h:'She + goes'}
]};
const names={choose:['🎯 Pick the Answer','🎯 اختر الإجابة'],fill:['✏️ Fill the Gap','✏️ أكمل الفراغ'],true:['⚡ True or False','⚡ صح أم خطأ'],order:['🧩 Word Builder','🧩 رتّب الكلمات'],boss:['🏆 Final Boss','🏆 التحدي النهائي']};
function tr(en,ar){return lang==='en'?en:ar}
function showScreen(id){document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));document.getElementById(id).classList.add('active');window.scrollTo(0,0);updateHome()}
function updateHome(){document.getElementById('homeStars').textContent=stars;document.getElementById('homeBest').textContent=best+'%'}
document.getElementById('langBtn').onclick=()=>{lang=lang==='en'?'ar':'en';document.documentElement.lang=lang;document.body.classList.toggle('rtl',lang==='ar');document.getElementById('langBtn').textContent=lang==='en'?'العربية':'English';document.querySelectorAll('[data-en]').forEach(el=>el.innerHTML=el.dataset[lang]);if(document.getElementById('game').classList.contains('active'))renderQuestion();updateHome()};
function startQuiz(mode){currentMode=mode;questions=[...bank[mode]];index=0;score=0;document.getElementById('gameScore').textContent=score;document.getElementById('levelName').textContent=names[mode][lang==='en'?0:1];showScreen('game');renderQuestion()}
function renderQuestion(){let q=questions[index];answered=false;document.getElementById('questionCount').textContent=tr(`Question ${index+1} / ${questions.length}`,`السؤال ${index+1} من ${questions.length}`);document.getElementById('progressBar').style.width=(index/questions.length*100)+'%';document.getElementById('questionText').textContent=q.q;document.getElementById('questionHint').textContent=lang==='en'?'Choose the best answer!':'اختر الإجابة الأفضل!';document.getElementById('mascot').textContent=['🦊','🐼','🦄','🐸','🐯'][index%5];document.getElementById('feedback').textContent='';document.getElementById('nextBtn').disabled=true;document.getElementById('nextBtn').textContent=index===questions.length-1?tr('See my result 🏆','اعرض نتيجتي 🏆'):tr('Next question →','السؤال التالي ←');let box=document.getElementById('answers');box.innerHTML='';q.a.forEach((a,i)=>{let b=document.createElement('button');b.className='answer';b.textContent=a;b.onclick=()=>chooseAnswer(i);box.appendChild(b)})}
function chooseAnswer(n){if(answered)return;answered=true;let q=questions[index],buttons=[...document.querySelectorAll('.answer')];buttons.forEach((b,i)=>{b.disabled=true;if(i===q.c)b.classList.add('correct');else if(i===n)b.classList.add('wrong')});if(n===q.c){score++;document.getElementById('gameScore').textContent=score;document.getElementById('feedback').textContent=tr('🌟 Correct! Great job!','🌟 إجابة صحيحة! أحسنت!');document.getElementById('feedback').style.color='#168451'}else{document.getElementById('feedback').textContent=tr('💡 Not quite! '+q.h,'💡 ليست صحيحة. '+q.h);document.getElementById('feedback').style.color='#bd5266'}document.getElementById('nextBtn').disabled=false}
function nextQuestion(){if(!answered)return;index++;if(index<questions.length)renderQuestion();else finish()}
function finish(){let pct=Math.round(score/questions.length*100);stars+=score;best=Math.max(best,pct);localStorage.setItem('psaStars',stars);localStorage.setItem('psaBest',best);document.getElementById('finalScore').textContent=score+'/'+questions.length;document.getElementById('starsResult').textContent=pct===100?'⭐⭐⭐':pct>=60?'⭐⭐':'⭐';document.getElementById('resultMessage').textContent=pct===100?tr('Perfect! You are a Grammar Champion!','ممتاز! أنت بطل القواعد!'):pct>=60?tr('Great effort! Keep practising!','جهد رائع! واصل التدريب!'):tr('Good try! Review the rule and try again.','محاولة جيدة! راجع القاعدة وحاول مجدداً.');document.getElementById('progressBar').style.width='100%';showScreen('result')}
updateHome();
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
