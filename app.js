'use strict';
/* Kana Grid — hiragana, katakana, 2,136 jōyō kanji, JLPT vocab, SRS. */
const KANA_ROWS=[
 ['Vowels','あいうえお','アイウエオ',['a','i','u','e','o']],
 ['K row','かきくけこ','カキクケコ',['ka','ki','ku','ke','ko']],
 ['S row','さしすせそ','サシスセソ',['sa','shi','su','se','so']],
 ['T row','たちつてと','タチツテト',['ta','chi','tsu','te','to']],
 ['N row','なにぬねの','ナニヌネノ',['na','ni','nu','ne','no']],
 ['H row','はひふへほ','ハヒフヘホ',['ha','hi','fu','he','ho']],
 ['M row','まみむめも','マミムメモ',['ma','mi','mu','me','mo']],
 ['Y row','やゆよ','ヤユヨ',['ya','yu','yo']],
 ['R row','らりるれろ','ラリルレロ',['ra','ri','ru','re','ro']],
 ['W row + n','わをん','ワヲン',['wa','wo','n']],
 ['Dakuten G','がぎぐげご','ガギグゲゴ',['ga','gi','gu','ge','go']],
 ['Dakuten Z','ざじずぜぞ','ザジズゼゾ',['za','ji','zu','ze','zo']],
 ['Dakuten D','だぢづでど','ダヂヅデド',['da','ji','zu','de','do']],
 ['Dakuten B','ばびぶべぼ','バビブベボ',['ba','bi','bu','be','bo']],
 ['Handakuten P','ぱぴぷぺぽ','パピプペポ',['pa','pi','pu','pe','po']],
 ['Combos 1','きゃきゅきょしゃしゅしょちゃちゅちょ','キャキュキョシャシュショチャチュチョ',['kya','kyu','kyo','sha','shu','sho','cha','chu','cho']],
 ['Combos 2','にゃにゅにょひゃひゅひょみゃみゅみょ','ニャニュニョヒャヒュヒョミャミュミョ',['nya','nyu','nyo','hya','hyu','hyo','mya','myu','myo']],
 ['Combos 3','りゃりゅりょぎゃぎゅぎょじゃじゅじょ','リャリュリョギャギュギョジャジュジョ',['rya','ryu','ryo','gya','gyu','gyo','ja','ju','jo']],
 ['Combos 4','びゃびゅびょぴゃぴゅぴょ','ビャビュビョピャピュピョ',['bya','byu','byo','pya','pyu','pyo']],
];
const MNEMONIC={あ:'A with a loop — "a" for antenna',い:'Two eels — "i"',う:'A boxer ducking — "u"',え:'An exotic bird — "e"',お:'A golf ball on a tee — "o"',
か:'A kite with a string — "ka"',き:'A key — "ki"',く:'A cuckoo beak — "ku"',け:'A keg — "ke"',こ:'Two koi — "ko"',
さ:'A sack slung over — "sa"',し:'A fishing hook — "shi"',す:'A swing loop — "su"',せ:'A mouth saying "se"',そ:'A zigzag stitch — "so"',
た:'"ta" — a ta-da flourish',ち:'A cheerleader — "chi"',つ:'A tsunami wave — "tsu"',て:'A hand (te) shape — "te"',と:'A toe with a nail — "to"',
な:'A nun praying — "na"',に:'A knee — "ni"',ぬ:'Noodles looped — "nu"',ね:'A cat tail curl — "ne"',の:'A "no" sign swirl — "no"',
は:'A ha-ha laugh face — "ha"',ひ:'A heel — "hi"',ふ:'Mt Fuji — "fu"',へ:'A hill peak — "he"',ほ:'A hose — "ho"',
ま:'A mast with sails — "ma"',み:'"mi" — musical notes',む:'A cow mooing — "mu"',め:'An eye (me) — "me"',も:'More hooks — "mo"',
や:'A yak — "ya"',ゆ:'A unique fish — "yu"',よ:'A yo-yo — "yo"',
ら:'A rabbit ear — "ra"',り:'Reeds in water — "ri"',る:'A loop-de-loop route — "ru"',れ:'A resting figure — "re"',ろ:'A road with no loop — "ro"',
わ:'A wasp — "wa"',を:'"wo" — used only as particle',ん:'An "n" hum — "n"'};
const CONFUSION_PAIRS=[['シ','ツ'],['ソ','ン'],['あ','お'],['さ','き'],['は','ほ'],['ぬ','め'],['れ','ね'],['る','ろ'],['い','り'],['ク','タ'],['ウ','ワ'],['コ','ユ']];
const KANA_READING={}; // kana -> romaji
for(const[,h,k,r]of KANA_ROWS){const hs=[...h],ks=[...k];
  // combos are 2-char units; split by romaji count
  const split=s=>{const out=[];let i=0;while(i<s.length){if('ゃゅょャュョ'.includes(s[i+1]||'')){out.push(s.slice(i,i+2));i+=2}else{out.push(s[i]);i++}}return out};
  split(h).forEach((c,i)=>KANA_READING[c]=r[i]);split(k).forEach((c,i)=>KANA_READING[c]=r[i]);}
KANA_READING['っ']='(small tsu: doubles next consonant)';KANA_READING['ッ']=KANA_READING['っ'];
KANA_READING['ー']='(long vowel mark)';
const ROMAJI2KANA={};for(const[k,v]of Object.entries(KANA_READING))if(v.length<=3&&!ROMAJI2KANA[v])ROMAJI2KANA[v]=k;
// variants
Object.assign(ROMAJI2KANA,{si:'し',ti:'ち',tu:'つ',hu:'ふ',zi:'じ',di:'ぢ',du:'づ',sya:'しゃ',syu:'しゅ',syo:'しょ',tya:'ちゃ',tyu:'ちゅ',tyo:'ちょ',jya:'じゃ',jyu:'じゅ',jyo:'じょ',zya:'じゃ',zyu:'じゅ',zyo:'じょ',nn:'ん',n:'ん',wo:'を',o:'お',la:'ぁ',li:'ぃ',lu:'ぅ',le:'ぇ',lo:'ぉ',xa:'ぁ',xi:'ぃ',xu:'ぅ',xe:'ぇ',xo:'ぉ',xtsu:'っ',ltsu:'っ'});
function romajiToKana(input){
  let s=String(input||'').toLowerCase().replace(/[\s'-]/g,'');let out='';let i=0;
  while(i<s.length){
    if(/[぀-ヿ]/.test(s[i])){out+=s[i];i++;continue}
    // double consonant -> small tsu (not n)
    if(s[i]===s[i+1]&&!'aiueon'.includes(s[i])){out+='っ';i++;continue}
    if(s.startsWith('tch',i)){out+='っ';i++;continue}
    let matched=false;
    for(const len of[3,2,1]){const sub=s.substr(i,len);
      if(sub==='n'&&i+1<s.length&&'aiueoy'.includes(s[i+1]))continue;
      if(ROMAJI2KANA[sub]){out+=ROMAJI2KANA[sub];i+=len;matched=true;break}}
    if(!matched){out+=s[i];i++}
  }
  return out;
}
const kataToHira=s=>String(s).replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60));
const hiraToKata=s=>String(s).replace(/[ぁ-ゖ]/g,c=>String.fromCharCode(c.charCodeAt(0)+0x60));
function readingMatches(input,expectedList){
  const got=kataToHira(romajiToKana(input).trim());
  return expectedList.some(e=>{const exp=kataToHira(e);
    return got===exp||got.replace(/を/g,'お')===exp.replace(/を/g,'お')||got.replace(/づ/g,'ず')===exp.replace(/づ/g,'ず')||got.replace(/ぢ/g,'じ')===exp.replace(/ぢ/g,'じ')});
}
function meaningMatches(input,meanings){
  const norm=s=>s.toLowerCase().replace(/^(to|a|an|the)\s+/,'').replace(/[^a-z0-9 ]/g,'').trim();
  const got=norm(input);if(!got)return false;
  const parts=meanings.flatMap(m=>String(m).split(/[,;/()]/)).map(norm).filter(Boolean);
  return parts.some(p=>p===got||p.includes(got)&&got.length>=3||got.includes(p)&&p.length>=3);
}
/* SRS (SM-2 like) */
const DAY=86400000;
function srsNew(now){return{ease:2.5,interval:0,due:now,reps:0,lapses:0,intro:now}}
function srsGrade(item,grade,now){ // grade 0 again 1 hard 2 good 3 easy
  const it={...item};
  if(grade===0){it.lapses++;it.ease=Math.max(1.3,it.ease-0.2);it.interval=0;it.due=now+10*60000}
  else{
    if(it.reps===0)it.interval=grade===3?4:1;
    else if(it.reps===1)it.interval=grade===1?2:grade===3?7:3;
    else it.interval=Math.max(1,Math.round(it.interval*it.ease*(grade===1?0.7:grade===3?1.35:1)));
    it.ease=Math.min(2.8,Math.max(1.3,it.ease+(grade===3?0.1:grade===1?-0.15:0)));
    it.due=now+it.interval*DAY;
  }
  it.reps++;return it;
}
function stageOf(it){if(!it)return 0;if(it.interval>=60)return 4;if(it.interval>=14)return 3;if(it.interval>=3)return 2;return 1}
if(typeof module!=='undefined')module.exports={KANA_ROWS,KANA_READING,romajiToKana,readingMatches,meaningMatches,srsNew,srsGrade,stageOf,kataToHira,hiraToKata};

/* ---------- browser app ---------- */
if(typeof document!=='undefined'){
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let KANJI=null,VOCAB=null,kanjiByChar={},vocabById={};
let S=load();
function load(){try{const s=JSON.parse(localStorage.getItem('kanagrid.v1'));if(s&&s.items)return s}catch(e){}
  return{items:{},settings:{newPerDay:20},stats:{byDay:{},correct:0,total:0},confusion:{},learnedRows:0}}
function save(){localStorage.setItem('kanagrid.v1',JSON.stringify(S));renderHead()}
async function loadData(){if(KANJI)return;const[k,v]=await Promise.all([fetch('data/kanji.json').then(r=>r.json()),fetch('data/vocab.json').then(r=>r.json())]);
  KANJI=k;VOCAB=v;loadStrokeKana();k.forEach(x=>kanjiByChar[x[0]]=x);v.forEach(x=>vocabById[x[0]+'|'+x[1]]=x)}

/* ----- stroke order (KanjiVG, CC BY-SA 3.0) + sentences (Tatoeba, CC BY 2.0 FR) ----- */
let STROKE_KANA=null,STROKE_KANJI=null,SENT=null;
const _loading={};
function loadJsonOnce(key,url,set){if(!_loading[key])_loading[key]=fetch(url).then(r=>r.json()).then(d=>{set(d);return d}).catch(()=>null);return _loading[key]}
const loadStrokeKana=()=>STROKE_KANA?Promise.resolve(STROKE_KANA):loadJsonOnce('sk','data/strokes-kana.json',d=>STROKE_KANA=d);
const loadStrokeKanji=()=>STROKE_KANJI?Promise.resolve(STROKE_KANJI):loadJsonOnce('sj','data/strokes-kanji.json',d=>STROKE_KANJI=d);
const loadSentences=()=>SENT?Promise.resolve(SENT):loadJsonOnce('sent','data/sentences.json',d=>SENT=d);
const isKanaChar=c=>/[\u3040-\u30ff]/.test(c);
function strokeHtml(chars){return `<div class="strokewidget" data-chars="${esc(chars)}">
  <div class="strokebox"><span class="muted small">loading stroke order…</span></div>
  <div class="strokecontrols">
    <button data-act="play" title="Replay stroke order">▶ Replay</button>
    <button data-act="numbers" title="Toggle stroke numbers"># Numbers</button>
    <select data-act="speed" title="Animation speed"><option value="0.5">0.5×</option><option value="1" selected>1×</option><option value="2">2×</option></select>
    ${[...chars].length===1?'<button data-act="trace" title="Trace over the ghost">✎ Trace</button><button data-act="checktrace" style="display:none">Check trace</button><button data-act="cleartrace" style="display:none">Clear</button>':''}
  </div><div class="tracemsg muted small"></div></div>`}
function initStrokeWidgets(){document.querySelectorAll('.strokewidget:not(.mounted)').forEach(el=>{el.classList.add('mounted');mountStroke(el)})}
async function mountStroke(el){
  const chars=[...el.dataset.chars];
  const needKana=chars.some(isKanaChar),needKanji=chars.some(c=>!isKanaChar(c));
  const [kana,kanji]=await Promise.all([needKana?loadStrokeKana():null,needKanji?loadStrokeKanji():null]);
  const box=el.querySelector('.strokebox');if(!box.isConnected)return;
  let any=false;
  box.innerHTML=chars.map(ch=>{
    const paths=(isKanaChar(ch)?kana:kanji)?.[ch];
    if(!paths)return `<div class="charwrap"><div class="glyph" style="font-size:64px">${esc(ch)}</div></div>`;
    any=true;
    const ghost=paths.map(d=>`<path class="ghost" d="${d}"/>`).join('');
    const ink=paths.map(d=>`<path class="ink" d="${d}"/>`).join('');
    const nums=paths.map((d,i)=>{const m=d.match(/^[Mm](-?[\d.]+),(-?[\d.]+)/);
      return m?`<text class="snum" x="${+m[1]-4}" y="${+m[2]-3}">${i+1}</text>`:''}).join('');
    return `<div class="charwrap"><svg viewBox="0 0 109 109" role="img" aria-label="Stroke order for ${esc(ch)}">
      <line class="gridline" x1="54.5" y1="0" x2="54.5" y2="109"/><line class="gridline" x1="0" y1="54.5" x2="109" y2="54.5"/>
      ${ghost}${ink}<g class="snums" style="display:none">${nums}</g></svg>
      <canvas class="tracecanvas" style="display:none"></canvas></div>`}).join('');
  if(!any){box.innerHTML='<span class="muted small">No stroke data for this character.</span>';return}
  const play=()=>{const speed=+el.querySelector('[data-act=speed]').value||1;let delay=0;
    el.querySelectorAll('svg').forEach(svg=>{svg.querySelectorAll('.ink').forEach(path=>{
      const len=path.getTotalLength();const dur=Math.max(0.18,len/(150*speed));
      path.style.transition='none';path.style.strokeDasharray=len;path.style.strokeDashoffset=len;
      path.getBoundingClientRect();
      path.style.transition=`stroke-dashoffset ${dur}s linear ${delay}s`;
      path.style.strokeDashoffset='0';delay+=dur+0.18/speed})})};
  el.querySelector('[data-act=play]').onclick=play;
  el.querySelector('[data-act=numbers]').onclick=e=>{el.querySelectorAll('.snums').forEach(g=>{
    g.style.display=g.style.display==='none'?'':'none'});e.currentTarget.classList.toggle('on')};
  const traceBtn=el.querySelector('[data-act=trace]');
  if(traceBtn){let userPts=[],drawing=false,ctx=null,canvas=null;
    const setup=()=>{canvas=el.querySelector('.tracecanvas');const wrap=el.querySelector('.charwrap');
      const r=wrap.getBoundingClientRect();canvas.width=r.width*2;canvas.height=r.height*2;
      canvas.style.display='';ctx=canvas.getContext('2d');
      ctx.lineWidth=7;ctx.lineCap='round';ctx.strokeStyle='#58a6ff'};
    traceBtn.onclick=()=>{setup();userPts=[];
      el.querySelector('[data-act=checktrace]').style.display='';
      el.querySelector('[data-act=cleartrace]').style.display='';
      el.querySelector('.tracemsg').textContent='Draw over the ghost character, stroke by stroke.'};
    const pos=e=>{const r=canvas.getBoundingClientRect();
      return[(e.clientX-r.left)*canvas.width/r.width,(e.clientY-r.top)*canvas.height/r.height]};
    el.addEventListener('pointerdown',e=>{if(!ctx||e.target!==canvas)return;drawing=true;
      const[x,y]=pos(e);userPts.push([x,y]);ctx.beginPath();ctx.moveTo(x,y);e.preventDefault()});
    el.addEventListener('pointermove',e=>{if(!drawing)return;const[x,y]=pos(e);
      userPts.push([x,y]);ctx.lineTo(x,y);ctx.stroke()});
    el.addEventListener('pointerup',()=>drawing=false);
    el.querySelector('[data-act=cleartrace]').onclick=()=>{if(ctx)ctx.clearRect(0,0,canvas.width,canvas.height);userPts=[]};
    el.querySelector('[data-act=checktrace]').onclick=()=>{
      if(!userPts.length){el.querySelector('.tracemsg').textContent='Draw something first.';return}
      const scale=canvas.width/109;let total=0,hit=0;
      el.querySelectorAll('.ghost').forEach(path=>{const L=path.getTotalLength();
        for(let d=0;d<=L;d+=4){const pt=path.getPointAtLength(d);total++;
          const gx=pt.x*scale,gy=pt.y*scale;
          if(userPts.some(([x,y])=>(x-gx)**2+(y-gy)**2<(16*scale/2)**2))hit++}});
      const pct=total?Math.round(100*hit/total):0;
      el.querySelector('.tracemsg').innerHTML=`Trace coverage: <b>${pct}%</b> of the ghost strokes — ${pct>=80?'excellent shape.':pct>=55?'close; watch the parts you missed.':'keep practicing; replay the animation and follow along.'}`};
  }
  play();
}
function sentenceHtml(expr,count=2){
  if(!SENT)return `<div class="sentencebox" data-expr="${esc(expr)}" data-count="${count}"></div>`;
  const list=SENT[expr];if(!list||!list.length)return '';
  return list.slice(0,count).map(([ja,en,matched])=>{
    const i=ja.indexOf(matched);
    const jaHtml=i>=0?esc(ja.slice(0,i))+'<mark>'+esc(matched)+'</mark>'+esc(ja.slice(i+matched.length)):esc(ja);
    return `<div class="sentence"><div class="ja">${jaHtml}</div><div class="en muted">${esc(en)}</div></div>`}).join('')
    +'<div class="muted small sentattr">Example sentence'+(Math.min(count,list.length)>1?'s':'')+' from Tatoeba (CC BY 2.0 FR)</div>';
}
function initSentenceWidgets(){const els=document.querySelectorAll('.sentencebox:not(.mounted)');
  if(!els.length)return;els.forEach(el=>el.classList.add('mounted'));
  loadSentences().then(()=>els.forEach(el=>{if(el.isConnected)el.outerHTML=sentenceHtml(el.dataset.expr,+el.dataset.count||2)}))}
const now=()=>Date.now();
const dueItems=()=>Object.entries(S.items).filter(([,it])=>it.due<=now()).sort((a,b)=>a[1].due-b[1].due);
function itemInfo(id){
  if(id.startsWith('kh:')||id.startsWith('kk:')){const k=id.slice(3);return{type:'kana',glyph:k,reading:KANA_READING[k],script:id[1]==='h'?'Hiragana':'Katakana'}}
  if(id.startsWith('kj:')){const k=kanjiByChar[id.slice(3)];if(!k)return null;
    return{type:'kanji',glyph:k[0],meanings:k[1],on:k[2],kun:k[3],strokes:k[4],jlpt:k[5],freq:k[6],radicals:k[7]}}
  if(id.startsWith('v:')){const w=vocabById[id.slice(2)];if(!w)return null;
    return{type:'vocab',glyph:w[0],reading:w[1],meanings:[w[2]],jlpt:w[3]}}
  return null}
function renderHead(){const due=dueItems().length;const learned=Object.keys(S.items).length;
  const kj=Object.keys(S.items).filter(i=>i.startsWith('kj:')).length;
  $('#headstats').innerHTML=`<span class="hstat"><b>${due}</b> due</span><span class="hstat"><b>${learned}</b> items</span><span class="hstat"><b>${kj}</b>/2136 kanji</span>`;
  const b=$('#duebadge');b.textContent=due||'';b.style.display=due?'':'none'}
let tab='today';
document.querySelectorAll('#tabs button').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;
  document.querySelectorAll('#tabs button').forEach(x=>x.classList.toggle('on',x===b));render()});
async function render(){renderHead();
  if(tab==='today')return viewToday();if(tab==='learn')return viewLearn();
  if(tab==='review')return viewReview();if(tab==='chart')return viewChart();
  if(tab==='browse')return viewBrowse();if(tab==='speed')return viewSpeed();if(tab==='data')return viewData()}
/* ----- curriculum ----- */
function nextLessonBatch(){
  // kana rows first: hiragana all rows, then katakana all rows
  for(const script of['h','k'])for(let r=0;r<KANA_ROWS.length;r++){
    const units=kanaUnits(KANA_ROWS[r][script==='h'?1:2]);
    const ids=units.map(u=>(script==='h'?'kh:':'kk:')+u);
    if(ids.some(id=>!S.items[id]))return{kind:'kana',title:(script==='h'?'Hiragana':'Katakana')+' — '+KANA_ROWS[r][0],ids:ids.filter(id=>!S.items[id])}}
  if(!KANJI)return null;
  const limit=S.settings.newPerDay||20;
  const newKanji=KANJI.filter(k=>!S.items['kj:'+k[0]]).slice(0,Math.max(5,Math.round(limit/2)));
  const known=new Set(Object.keys(S.items).filter(i=>i.startsWith('kj:')).map(i=>i.slice(3)));
  newKanji.forEach(k=>known.add(k[0]));
  const newVocab=VOCAB.filter(w=>!S.items['v:'+w[0]+'|'+w[1]]&&[...w[0]].every(c=>!kanjiByChar[c]||known.has(c))).slice(0,Math.max(5,limit-newKanji.length));
  const ids=[...newKanji.map(k=>'kj:'+k[0]),...newVocab.map(w=>'v:'+w[0]+'|'+w[1])];
  return ids.length?{kind:'kanji',title:'Kanji batch (by frequency) + words',ids}:null}
function kanaUnits(s){const out=[];let i=0;while(i<s.length){if('ゃゅょャュョ'.includes(s[i+1]||'')){out.push(s.slice(i,i+2));i+=2}else{out.push(s[i]);i++}}return out}
/* ----- Today ----- */
function viewToday(){const due=dueItems().length;const learned=Object.keys(S.items).length;
  const mastered=Object.values(S.items).filter(it=>it.interval>=60).length;
  const days=Object.keys(S.stats.byDay).sort();let streak=0;const d=new Date();
  for(;;){const key=d.toISOString().slice(0,10);if(S.stats.byDay[key]){streak++;d.setDate(d.getDate()-1)}else if(streak===0&&key===new Date().toISOString().slice(0,10)){d.setDate(d.getDate()-1)}else break}
  const retention=S.stats.total?Math.round(100*S.stats.correct/S.stats.total):null;
  const kjMastered=Object.entries(S.items).filter(([id,it])=>id.startsWith('kj:')&&it.interval>=21).length;
  const forecast=Array.from({length:14},(_,i)=>{const start=new Date();start.setHours(0,0,0,0);
    const a=start.getTime()+i*DAY,b=a+DAY;
    return Object.values(S.items).filter(it=>i===0?it.due<b:it.due>=a&&it.due<b).length});
  const maxF=Math.max(1,...forecast);
  $('#main').innerHTML=`
  <div class="card"><h2>${due?due+' reviews due':'All caught up 🎉'}</h2>
    <p class="muted">Ten minutes a day. Reviews first, then new items — that's the whole system.</p>
    <div class="row"><button class="bigbtn" onclick="go('review')" ${due?'':'disabled'}>Review (${due})</button>
    <button class="bigbtn alt" onclick="go('learn')">Learn new</button></div></div>
  <div class="statgrid">
    <div class="stat"><b>${learned}</b><span>items introduced</span></div>
    <div class="stat"><b>${mastered}</b><span>mastered (60d+ interval)</span></div>
    <div class="stat"><b>${streak}</b><span>day streak</span></div>
    <div class="stat"><b>${retention===null?'—':retention+'%'}</b><span>retention</span></div>
    <div class="stat"><b>${kjMastered}</b><span>kanji at 21d+ / 2136</span></div>
    <div class="stat"><b>${Math.round(100*kjMastered/2136)}%</b><span>of jōyō kanji solid</span></div>
  </div>
  <div class="card"><h3>Road to newspapers</h3>
    <div class="bar"><i style="width:${Math.min(100,100*kjMastered/2000)}%"></i></div>
    <p class="muted small">Newspapers assume the full 2,136 jōyō kanji. Milestones: ~500 kanji covers most everyday text, ~1,000 magazine articles with effort, 2,000+ newspapers comfortably. Curriculum order is by frequency, so early kanji pay off fastest.</p>
    <h3>Review forecast (14 days)</h3>
    <div class="forecast">${forecast.map((n,i)=>`<div class="${i===0?'today':''}" style="height:${Math.max(4,100*n/maxF)}%" title="${n}"></div>`).join('')}</div>
    <div class="flabels">${forecast.map((n,i)=>`<span>${i===0?'now':'+'+i}</span>`).join('')}</div>
    <p class="muted small">${forecast.map((n,i)=>i===0?n+' due now':null).filter(Boolean).join('')} · peak ${maxF}/day</p></div>
  <div class="card"><h3>Confusion pairs</h3><p class="muted small">Pairs learners mix up — drill them head-to-head. Your own misses are tracked too.</p>
    <div class="row">${CONFUSION_PAIRS.slice(0,6).map(p=>`<button class="bigbtn alt" onclick="drillPair('${p[0]}','${p[1]}')">${p[0]} vs ${p[1]}</button>`).join('')}</div>
    <div id="drill"></div></div>`}
window.go=t=>{tab=t;document.querySelectorAll('#tabs button').forEach(x=>x.classList.toggle('on',x.dataset.tab===t));render()};
window.drillPair=(a,b)=>{let n=0,score=0;const el=$('#drill');
  const ask=()=>{if(n>=8){el.innerHTML=`<p><b>Drill done: ${score}/8.</b> ${score===8?'Clean.':'The pair is still biting — it will come back in reviews.'}</p>`;return}
    const target=Math.random()<0.5?a:b;n++;
    el.innerHTML=`<div class="prompt"><div class="glyph">${target}</div><p class="muted">Type the reading (${n}/8)</p>
    <input type="text" id="drillin" autocomplete="off" autocapitalize="none"><div class="preview" id="drillpv"></div>
    <button class="bigbtn" id="drillgo">Check</button> <span id="drillfb"></span></div>`;
    const inp=$('#drillin');inp.focus();
    inp.oninput=()=>$('#drillpv').textContent=romajiToKana(inp.value);
    const check=()=>{const ok=readingMatches(inp.value,[KANA_READING[target]]);
      if(ok)score++;else{S.confusion[target]=(S.confusion[target]||0)+1;save()}
      $('#drillfb').innerHTML=ok?'<b style="color:var(--green)">✓</b>':`<b style="color:var(--red)">✗ ${target} = ${KANA_READING[target]}</b>`;
      setTimeout(ask,ok?500:1400)};
    $('#drillgo').onclick=check;inp.onkeydown=e=>{if(e.key==='Enter')check()}};
  ask()};
/* ----- Learn ----- */
async function viewLearn(){await loadData();const batch=nextLessonBatch();
  if(!batch){$('#main').innerHTML='<div class="card"><h2>Curriculum complete 🏆</h2><p class="muted">Every kana, kanji and word introduced. Reviews keep it alive.</p></div>';return}
  let idx=0;const ids=batch.ids;
  const show=()=>{if(idx>=ids.length){$('#main').innerHTML=`<div class="card"><h2>Lesson done</h2>
      <p class="muted">${ids.length} new items added to your review queue — they're due now, while they're fresh.</p>
      <button class="bigbtn" onclick="go('review')">Review them</button></div>`;save();return}
    const id=ids[idx],info=itemInfo(id);
    if(!S.items[id])S.items[id]=srsNew(now());
    let body='';
    if(info.type==='kana')body=`<div class="glyph">${info.glyph}</div>${strokeHtml(info.glyph)}<div class="reading">${info.reading}</div>
      <div class="chips"><span class="chip">${info.script}</span></div>
      ${MNEMONIC[info.glyph]?`<p class="muted">${esc(MNEMONIC[info.glyph])}</p>`:''}
      <p class="muted small">Say it out loud. Picture the shape. You'll type this reading in reviews.</p>`;
    else if(info.type==='kanji')body=`<div class="glyph">${info.glyph}</div>${strokeHtml(info.glyph)}
      <div class="meaning">${esc(info.meanings.join(' · '))}</div>
      <div class="chips"><span class="chip">On <b>${esc(info.on.map(hiraToKata).join('、')||'—')}</b></span>
      <span class="chip">Kun <b>${esc(info.kun.join('、')||'—')}</b></span>
      <span class="chip">${info.strokes} strokes</span>${info.jlpt?`<span class="chip">JLPT N${info.jlpt}</span>`:''}
      ${info.freq?`<span class="chip">freq #${info.freq}</span>`:''}</div>
      ${info.radicals.length?`<p class="muted">Built from: <b>${esc(info.radicals.join(' + '))}</b></p>`:''}
      ${exampleWords(info.glyph)}`;
    else body=`<div class="glyph word">${esc(info.glyph)}</div><div class="reading">${esc(info.reading)}</div>
      <div class="meaning">${esc(info.meanings[0])}</div>
      <div class="chips"><span class="chip">JLPT N${info.jlpt}</span></div>
      ${[...info.glyph].length<=4?strokeHtml(info.glyph):''}${sentenceHtml(info.glyph,2)}`;
    $('#main').innerHTML=`<div class="card"><p class="muted small">${esc(batch.title)} · ${idx+1}/${ids.length}</p>
      <div class="prompt">${body}</div>
      <div class="row" style="justify-content:center"><button class="bigbtn" id="nextbtn">${idx+1<ids.length?'Got it — next':'Got it — finish'}</button>
      ${'speechSynthesis' in window?'<button class="bigbtn alt" id="saybtn">🔊 Hear it</button>':''}</div></div>`;
    initStrokeWidgets();initSentenceWidgets();
    $('#nextbtn').onclick=()=>{idx++;save();show()};
    const sb=$('#saybtn');if(sb)sb.onclick=()=>speak(info.type==='kanji'?(info.kun[0]||info.on[0]||info.glyph):info.type==='vocab'?info.reading:info.glyph)};
  show()}
function exampleWords(ch){const ws=VOCAB.filter(w=>w[0].includes(ch)).slice(0,4);
  return ws.length?`<p class="muted small">Words using it: ${ws.map(w=>`<b>${esc(w[0])}</b>（${esc(w[1])}）${esc(w[2].split(',')[0])}`).join(' · ')}</p>`:''}
function speak(text){try{const u=new SpeechSynthesisUtterance(text);u.lang='ja-JP';u.rate=0.85;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
/* ----- Review ----- */
let session=null;
async function viewReview(){await loadData();await loadSentences();
  if(!session||!session.queue.length){const due=dueItems().map(([id])=>id).filter(id=>itemInfo(id));
    if(!due.length){$('#main').innerHTML=`<div class="card"><h2>Nothing due</h2><p class="muted">Reviews are scheduled by spaced repetition. Learn new items or come back later.</p>
      <button class="bigbtn" onclick="go('learn')">Learn new</button></div>`;return}
    session={queue:due.slice(0,200),done:0,correct:0}}
  askNext()}
function questionFor(id){const info=itemInfo(id),it=S.items[id];
  if(info.type==='kana')return{info,kind:'reading',prompt:`Type the reading`,expected:[info.reading]};
  if(info.type==='kanji'){const readingTurn=it.reps%2===1;
    return readingTurn?{info,kind:'reading',prompt:'Type a reading (on or kun)',expected:[...info.on,...info.kun]}
      :{info,kind:'meaning',prompt:'Type the meaning',expected:info.meanings}}
  if(SENT&&SENT[info.glyph]&&it.reps%7===6)return{info,kind:'sentence',prompt:'Type the reading of the highlighted word',expected:[info.reading],sentence:SENT[info.glyph][0]};
  const listening=it.reps%5===4&&'speechSynthesis' in window;
  if(listening)return{info,kind:'listening',prompt:'Listen, then type what you heard (reading)',expected:[info.reading]};
  return it.reps%2===0?{info,kind:'reading',prompt:'Type the reading',expected:[info.reading]}
    :{info,kind:'meaning',prompt:'Type the meaning',expected:info.meanings}}
function askNext(){if(!session.queue.length){const{done,correct}=session;session=null;save();
    $('#main').innerHTML=`<div class="card"><h2>Session complete</h2><p>${correct}/${done} correct first try.</p>
    <div class="row"><button class="bigbtn" onclick="go('today')">Today</button><button class="bigbtn alt" onclick="go('learn')">Learn more</button></div></div>`;return}
  const id=session.queue[0],q=questionFor(id),info=q.info;
  const glyphHtml=q.kind==='sentence'?`<div class="sentence big"><div class="ja">${(()=>{const[ja,,m]=q.sentence;const i=ja.indexOf(m);return i>=0?esc(ja.slice(0,i))+'<mark>'+esc(m)+'</mark>'+esc(ja.slice(i+m.length)):esc(ja)})()}</div></div>`
    :q.kind==='listening'?'<div class="glyph">🔊</div>':`<div class="glyph ${info.type==='vocab'?'word':''}">${esc(info.glyph)}</div>`;
  $('#main').innerHTML=`<div class="card"><p class="muted small">${session.done+1} · ${session.queue.length} left · ${info.type}${info.jlpt?' · JLPT N'+info.jlpt:''}</p>
    <div class="prompt">${glyphHtml}<p class="muted">${q.prompt}</p>
    ${q.kind==='listening'?'<button class="bigbtn alt" id="replay">🔊 Play again</button>':''}</div>
    <input type="text" id="ans" autocomplete="off" autocapitalize="none" placeholder="${q.kind==='meaning'?'meaning in English':'romaji or tap kana below'}">
    <div class="preview" id="pv"></div>
    <div class="row"><button class="bigbtn" id="check">Check</button>
    <button class="bigbtn alt" id="kbdtoggle">Tap-kana keyboard</button></div>
    <div id="kbd"></div><div id="fb"></div></div>`;
  const inp=$('#ans');inp.focus();
  inp.oninput=()=>$('#pv').textContent=q.kind==='meaning'?'':romajiToKana(inp.value);
  if(q.kind==='listening'){speak(info.reading);$('#replay').onclick=()=>speak(info.reading)}
  $('#kbdtoggle').onclick=()=>toggleKbd(inp);
  let checked=false;
  const check=()=>{if(checked)return;checked=true;
    const ok=q.kind==='meaning'?meaningMatches(inp.value,q.expected):readingMatches(inp.value,q.expected);
    session.done++;if(ok)session.correct++;
    S.stats.total++;if(ok)S.stats.correct++;
    const today=new Date().toISOString().slice(0,10);S.stats.byDay[today]=(S.stats.byDay[today]||0)+1;
    if(!ok&&info.type==='kana'){S.confusion[info.glyph]=(S.confusion[info.glyph]||0)+1}
    const answerText=info.type==='kana'?`${info.glyph} = ${info.reading}`
      :info.type==='kanji'?`${info.glyph} — ${info.meanings.join(' · ')} · on ${info.on.map(hiraToKata).join('、')} · kun ${info.kun.join('、')}`
      :`${info.glyph}（${info.reading}）— ${info.meanings[0]}`;
    $('#fb').innerHTML=`<div class="feedback ${ok?'ok':'bad'}">${ok?'✓ Correct':'✗ Not quite'} — ${esc(answerText)}</div>
      ${info.type==='vocab'?sentenceHtml(info.glyph,1):strokeHtml(info.glyph)}
      <div class="grades">${['Again','Hard','Good','Easy'].map((g,i)=>`<button data-g="${i}" class="${(ok?2:0)===i?'suggest':''}">${g}<small>${['10 min','short','normal','long'][i]}</small></button>`).join('')}</div>`;
    initStrokeWidgets();initSentenceWidgets();
    document.querySelectorAll('.grades button').forEach(b=>b.onclick=()=>{
      S.items[id]=srsGrade(S.items[id],+b.dataset.g,now());
      session.queue.shift();
      if(+b.dataset.g===0)session.queue.push(id);
      save();askNext()});
    save()};
  $('#check').onclick=check;inp.onkeydown=e=>{if(e.key==='Enter')check()}}
let kbdScript='h';
function toggleKbd(inp){const el=$('#kbd');if(el.innerHTML){el.innerHTML='';return}
  const rows=KANA_ROWS.slice(0,15);
  el.innerHTML=`<div class="kbd"><div class="ktools">
    <button id="kbscript">${kbdScript==='h'?'Switch to katakana':'Switch to hiragana'}</button>
    <button id="kbback">⌫</button><button id="kbsmall">っ</button><button id="kblong">ー</button></div>
    ${rows.map(r=>`<div class="krow">${kanaUnits(r[kbdScript==='h'?1:2]).map(u=>`<button data-k="${u}">${u}</button>`).join('')}</div>`).join('')}</div>`;
  el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{inp.value+=b.dataset.k;inp.dispatchEvent(new Event('input'));inp.focus()});
  $('#kbscript').onclick=()=>{kbdScript=kbdScript==='h'?'k':'h';el.innerHTML='';toggleKbd(inp)};
  $('#kbback').onclick=()=>{inp.value=[...inp.value].slice(0,-1).join('');inp.dispatchEvent(new Event('input'))};
  $('#kbsmall').onclick=()=>{inp.value+=kbdScript==='h'?'っ':'ッ';inp.dispatchEvent(new Event('input'))};
  $('#kblong').onclick=()=>{inp.value+='ー';inp.dispatchEvent(new Event('input'))}}
/* ----- Chart ----- */
async function viewChart(){await loadData();
  const gojuon=script=>KANA_ROWS.slice(0,10).map(r=>`<div class="gojuon" style="margin-bottom:6px">${
    kanaUnits(r[script==='h'?1:2]).map(u=>{const it=S.items[(script==='h'?'kh:':'kk:')+u];
      return `<div class="gcell s${stageOf(it)}"><span class="k">${u}</span><span class="r">${KANA_READING[u]||''}</span></div>`}).join('')}</div>`).join('');
  const kjCells=KANJI.map(k=>{const it=S.items['kj:'+k[0]];
    return `<button class="kcell s${stageOf(it)}" title="${k[0]} — ${esc(k[1][0]||'')}" onclick="kanjiDetail('${k[0]}')">${k[0]}</button>`}).join('');
  const counts=[0,0,0,0,0];KANJI.forEach(k=>counts[stageOf(S.items['kj:'+k[0]])]++);
  $('#main').innerHTML=`
  <div class="card"><h2>Hiragana</h2>${gojuon('h')}<h2>Katakana</h2>${gojuon('k')}
    <div class="legend"><span><i style="background:var(--panel2)"></i>not started</span><span><i style="background:var(--red)"></i>new</span><span><i style="background:var(--amber)"></i>learning</span><span><i style="background:var(--blue)"></i>known</span><span><i style="background:var(--green)"></i>mastered</span></div></div>
  <div class="card"><h2>All 2,136 jōyō kanji</h2>
    <p class="muted small">Ordered by frequency — top-left is what newspapers use most. ${counts[4]} mastered · ${counts[3]} known · ${counts[2]} learning · ${counts[1]} new · ${counts[0]} untouched. Tap any kanji.</p>
    <div class="kanjigrid">${kjCells}</div><div id="kdetail"></div></div>`}
window.kanjiDetail=ch=>{const k=kanjiByChar[ch];if(!k)return;const it=S.items['kj:'+ch];
  const el=$('#kdetail')||$('#main');
  el.innerHTML=`<div class="card detail" style="margin-top:14px"><div class="prompt"><div class="glyph">${ch}</div>${strokeHtml(ch)}
    <div class="meaning">${esc(k[1].join(' · '))}</div>
    <div class="chips"><span class="chip">On <b>${esc(k[2].map(hiraToKata).join('、')||'—')}</b></span>
    <span class="chip">Kun <b>${esc(k[3].join('、')||'—')}</b></span><span class="chip">${k[4]} strokes</span>
    ${k[5]?`<span class="chip">JLPT N${k[5]}</span>`:''}${k[6]?`<span class="chip">freq #${k[6]}</span>`:''}
    <span class="chip">${it?'interval '+it.interval+'d · '+it.reps+' reviews':'not introduced yet'}</span></div>
    ${k[7].length?`<p class="muted">Components: ${esc(k[7].join(' + '))}</p>`:''}${exampleWords(ch)}</div></div>`;
  initStrokeWidgets();
  el.scrollIntoView({behavior:'smooth',block:'nearest'})};

window.vocabDetail=async(exprEnc,readingEnc)=>{const expr=decodeURIComponent(exprEnc),reading=decodeURIComponent(readingEnc);
  const w=vocabById[expr+'|'+reading];if(!w)return;await loadSentences();
  const el=$('#kdetail')||$('#main');
  el.innerHTML=`<div class="card detail" style="margin-top:14px"><div class="prompt">
    <div class="glyph word">${esc(w[0])}</div>${[...w[0]].length<=4?strokeHtml(w[0]):''}
    <div class="reading">${esc(w[1])}</div><div class="meaning">${esc(w[2])}</div>
    <div class="chips"><span class="chip">JLPT N${w[3]}</span></div>
    ${sentenceHtml(w[0],2)||'<p class="muted small">No example sentence in the corpus for this word yet.</p>'}
    </div></div>`;
  initStrokeWidgets();initSentenceWidgets();
  el.scrollIntoView({behavior:'smooth',block:'nearest'})};
/* ----- Browse ----- */
async function viewBrowse(){await loadData();
  $('#main').innerHTML=`<div class="card"><h2>Dictionary</h2>
    <input type="search" id="q" placeholder="Search kanji, word, reading, or meaning…">
    <div id="results"><p class="muted small">${KANJI.length} kanji · ${VOCAB.length} words. Try 日, ねこ, or "water".</p></div>
    <div id="kdetail"></div></div>`;
  const inp=$('#q');inp.focus();
  inp.oninput=()=>{const q=inp.value.trim().toLowerCase();const el=$('#results');
    if(!q){el.innerHTML='';return}
    const khits=KANJI.filter(k=>k[0]===q||k[1].some(m=>m.toLowerCase().includes(q))||k[2].includes(q)||k[3].includes(q)).slice(0,12);
    const vhits=VOCAB.filter(w=>w[0].includes(q)||w[1].includes(q)||w[2].toLowerCase().includes(q)).slice(0,20);
    el.innerHTML=khits.map(k=>`<div class="result" onclick="kanjiDetail('${k[0]}')"><span class="w">${k[0]}</span>
      <span class="muted">${esc(k[1].join(' · '))} · ${esc(k[2].map(hiraToKata).join('、'))} ${esc(k[3].join('、'))}</span></div>`).join('')
      +vhits.map(w=>`<div class="result" onclick="vocabDetail('${encodeURIComponent(w[0])}','${encodeURIComponent(w[1])}')"><span class="w">${esc(w[0])}</span> <span class="muted">（${esc(w[1])}）${esc(w[2])} · N${w[3]}</span></div>`).join('')
      ||'<p class="muted">No matches.</p>'}}
/* ----- Speed ----- */
async function viewSpeed(){await loadData();
  const pool=VOCAB.filter(w=>S.items['v:'+w[0]+'|'+w[1]]);
  const words=(pool.length>=10?pool:VOCAB.filter(w=>w[3]===5));
  $('#main').innerHTML=`<div class="card"><h2>Speed reading</h2>
    <p class="muted">60 seconds. Type each word's reading as fast as you can — fluency is speed, not just accuracy.
    ${pool.length<10?'(Using N5 words until you have learned more.)':''}</p>
    <div class="timer" id="stime">60</div><div class="prompt"><div class="glyph word" id="sword">—</div></div>
    <input type="text" id="sin" autocomplete="off" autocapitalize="none" placeholder="reading…" disabled>
    <div class="preview" id="spv"></div>
    <div class="row"><button class="bigbtn" id="sstart">Start</button><span id="sscore" class="muted"></span></div></div>`;
  let score=0,attempts=0,cur=null,end=0,timer=null;
  const next=()=>{cur=words[Math.floor(Math.random()*words.length)];$('#sword').textContent=cur[0];$('#sin').value='';$('#spv').textContent=''};
  $('#sstart').onclick=()=>{score=0;attempts=0;end=Date.now()+60000;$('#sin').disabled=false;$('#sin').focus();next();
    clearInterval(timer);timer=setInterval(()=>{const left=Math.max(0,Math.ceil((end-Date.now())/1000));
      $('#stime').textContent=left;
      if(left<=0){clearInterval(timer);$('#sin').disabled=true;$('#sword').textContent='—';
        $('#sscore').innerHTML=`<b>${score} correct</b> of ${attempts} attempted in 60s`}},250)};
  $('#sin').oninput=e=>{$('#spv').textContent=romajiToKana(e.target.value);
    if(cur&&readingMatches(e.target.value,[cur[1]])){score++;attempts++;$('#sscore').textContent=score+' correct';next()}};
  $('#sin').onkeydown=e=>{if(e.key==='Enter'&&cur){attempts++;next()}}}
/* ----- Data ----- */
function viewData(){
  $('#main').innerHTML=`<div class="card"><h2>Settings & data</h2>
    <label>New items per lesson batch <input type="text" id="newlimit" value="${S.settings.newPerDay}" style="max-width:110px;display:inline-block"></label>
    <button class="bigbtn alt" id="saveset">Save</button>
    <h3>Export / import</h3><p class="muted small">Progress is stored only in this browser. Export a backup; import it on another device.</p>
    <textarea id="io" placeholder="Exported JSON appears here; paste JSON here to import"></textarea>
    <div class="row"><button class="bigbtn alt" id="exp">Export</button>
    <button class="bigbtn alt" id="dl">Download backup</button>
    <button class="bigbtn alt" id="imp">Import</button>
    <button class="bigbtn alt" id="wipe" style="border-color:var(--red)">Reset all progress</button></div>
    <p id="datamsg" class="muted"></p>
    <h3>How it works</h3><p class="muted small">Hiragana rows, then katakana, then kanji in frequency order interleaved with words built from kanji you know.
    Reviews use SM-2 spaced repetition: Again resets, Good grows the interval by your ease factor, Easy grows it faster.
    Answer by typing romaji (shi/si, chi/ti, tsu/tu all accepted) or tapping the kana keyboard.
    Confusion pairs you miss are tracked (${Object.keys(S.confusion).length} so far) and can be drilled from Today.</p></div>`;
  $('#saveset').onclick=()=>{S.settings.newPerDay=Math.max(5,Math.min(60,+$('#newlimit').value||20));save();$('#datamsg').textContent='Saved.'};
  $('#exp').onclick=()=>{$('#io').value=JSON.stringify(S);$('#datamsg').textContent='Exported — copy it somewhere safe.'};
  $('#dl').onclick=()=>{const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));
    a.download='kana-grid-backup.json';a.click()};
  $('#imp').onclick=()=>{try{const s=JSON.parse($('#io').value);
      if(!s.items)throw 0;S=s;save();$('#datamsg').textContent='Imported.';renderHead()}
    catch(e){$('#datamsg').textContent='That JSON does not look like a Kana Grid backup.'}};
  $('#wipe').onclick=()=>{if(confirm('Erase all Kana Grid progress in this browser?')){
    localStorage.removeItem('kanagrid.v1');S=load();save();render()}}}
render();loadData().then(renderHead).catch(()=>{});
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
}
