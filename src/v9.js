
/* ===== v9: split screen, key words, hint, exam marks, folding lessons and list ===== */
(function(){var st=document.createElement("style");st.textContent=
".qt9{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 12px}.qt9 button{font:inherit;font-size:14px;border:var(--hair) solid var(--line2);background:var(--white);color:var(--med);border-radius:18px;padding:7px 14px;cursor:pointer}.qt9 button[aria-pressed=true]{border-color:var(--p500);color:var(--p550)}"+
".kw9{background:none;color:inherit;text-decoration:underline;text-decoration-color:#e0a100;text-decoration-thickness:3px;text-underline-offset:4px}"+
".hint9{background:var(--white);border:var(--hair) solid var(--line);border-radius:12px;padding:14px 16px;margin:0 0 12px;line-height:1.55}.hint9 .ps9{margin-top:12px;border-top:var(--hair) solid var(--line);padding-top:12px}.hint9 .bl9{filter:blur(5px);user-select:none;color:var(--sub)}.hint9 .ln-btn{margin-top:10px;display:inline-block}.hint9 small{color:var(--sub)}"+
".cont9 small{display:block;font-size:13px;font-weight:normal;opacity:.75;margin-top:2px;line-height:1.35}"+
".la-h th,.la-h td{border:1px solid var(--line)}.la-h table{border-radius:10px}.la-h .pn9{display:block;margin:0;box-shadow:none}.la-h>.pn9,.la-h .fl9~.pn9{margin:14px 0}.la-h .pn9>:first-child{margin-top:0}.la-h .pn9>:last-child{margin-bottom:0}.la-h .pn9>strong{display:block;margin-bottom:8px}.la-h hr{border:0;border-top:1px solid var(--line);margin:14px 0}.bad9{font-size:14px;color:var(--bad);border:1px dashed currentColor;border-radius:10px;padding:8px 12px}.la-b h2.fold9{cursor:pointer;display:flex;align-items:center;gap:12px;flex-wrap:nowrap}.la-b h2.fold9:before{content:'+';flex:none;width:22px;color:var(--p500);font-weight:500;text-align:center}.la-b h2.fold9.open9:before{content:'\\2212'}.la-b h2.fold9 .ed9b{flex:none}@media(hover:hover){.la-b h2.fold9{position:relative}.la-b h2.fold9 .ed9b{position:absolute;right:0;top:50%;transform:translateY(-50%);margin:0;padding-left:16px;background:var(--white);flex-wrap:nowrap;opacity:0!important;pointer-events:none}.la-b h2.fold9:hover .ed9b{opacity:1!important;pointer-events:auto}}@media(hover:none){.la-b h2.fold9:has(.ed9b){flex-wrap:wrap}.la-b h2.fold9 .ed9b{flex-basis:100%;margin-left:34px;opacity:1}}.sec9{display:none}.sec9.open9{display:block}"+
"@media (prefers-color-scheme:dark){:root:not([data-theme=light]) .la-h img,:root:not([data-theme=light]) .la-h .fig img{background:#fff;padding:14px;box-sizing:border-box}:root:not([data-theme=light]) .la-h th,:root:not([data-theme=light]) .la-h td{border-color:#46525a}:root:not([data-theme=light]) .la-h figcaption{color:#b9c0c6}:root:not([data-theme=light]) .ln-btn.pri{background:#1f8059}:root:not([data-theme=light]) .la-h .cb{background:#17263a}:root:not([data-theme=light]) .la-h .cb.t{background:#15302a}:root:not([data-theme=light]) .la-h .cb.a{background:#33290f}:root:not([data-theme=light]) .la-h .cb.r{background:#381d20}:root:not([data-theme=light]) .la-h .cb.p{background:#2a2140}:root:not([data-theme=light]) .la-h .nd9.pg9{background:#15302a}:root:not([data-theme=light]) .la-h .pn9.pg9{background:#15302a}:root:not([data-theme=light]) .la-h .bs9{background:#17382a;color:#86e0b0}:root:not([data-theme=light]) .la-h .bi9{background:#1a2d4d;color:#a5c8ff}:root:not([data-theme=light]) .la-h .bd9{background:#42201f;color:#ffaca4}:root:not([data-theme=light]) .ed9b i,:root:not([data-theme=light]) .ed9bar i{color:#8fdcbb}:root:not([data-theme=light]) .ed9b i.bad{background:#42201f;color:#ffaca4}:root:not([data-theme=light]) .ed9b{opacity:.8}}:root[data-theme=dark] .la-h img,:root[data-theme=dark] .la-h .fig img{background:#fff;padding:14px;box-sizing:border-box}:root[data-theme=dark] .la-h th,:root[data-theme=dark] .la-h td{border-color:#46525a}:root[data-theme=dark] .la-h figcaption{color:#b9c0c6}:root[data-theme=dark] .ln-btn.pri{background:#1f8059}:root[data-theme=dark] .la-h .cb{background:#17263a}:root[data-theme=dark] .la-h .cb.t{background:#15302a}:root[data-theme=dark] .la-h .cb.a{background:#33290f}:root[data-theme=dark] .la-h .cb.r{background:#381d20}:root[data-theme=dark] .la-h .cb.p{background:#2a2140}:root[data-theme=dark] .la-h .nd9.pg9{background:#15302a}:root[data-theme=dark] .la-h .pn9.pg9{background:#15302a}:root[data-theme=dark] .la-h .bs9{background:#17382a;color:#86e0b0}:root[data-theme=dark] .la-h .bi9{background:#1a2d4d;color:#a5c8ff}:root[data-theme=dark] .la-h .bd9{background:#42201f;color:#ffaca4}:root[data-theme=dark] .ed9b i,:root[data-theme=dark] .ed9bar i{color:#8fdcbb}:root[data-theme=dark] .ed9b i.bad{background:#42201f;color:#ffaca4}:root[data-theme=dark] .ed9b{opacity:.8}"+
".ex9{display:inline-block;margin-left:8px;font-size:12px;font-weight:bold;color:#7a4f00;background:#ffedb8;border-radius:10px;padding:2px 9px;cursor:pointer;vertical-align:middle}.exb9{background:rgba(224,161,0,.14);border-radius:6px}";
document.head.appendChild(st)})();

function row9(d){var m=d&&d[9];if(!m||!m.id)return null;return DB.questions.filter(function(r){return r.id===m.id})[0]||null}
function xtra9(d){var r=row9(d);return (r&&r.extra)||{}}

/* ---------- key words and hint ---------- */
var KW9={},HT9x={};
function mark9(root,words){words.forEach(function(w){if(!w)return;var it=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),n;
 while((n=it.nextNode())){if(n.parentNode.closest(".tag,.kw9"))continue;var i=n.nodeValue.toLowerCase().indexOf(String(w).toLowerCase());if(i<0)continue;
  var a=n.splitText(i);a.splitText(String(w).length);var m=document.createElement("mark");m.className="kw9";a.parentNode.replaceChild(m,a);m.appendChild(a);break}})}
function tools9(){
 if(S.v!=="block"||S.done)return;var c=cur();if(!c)return;var M=$("mid"),stem=M.querySelector(".stem");if(!stem)return;
 var k=key(c.s,c.q),x=xtra9(c.d),done=isDone(k),test=S.bm==="test"&&!S.submitted,keys=Array.isArray(x.keys)?x.keys:[],hint=typeof x.hint==="string"?x.hint:"";
 if(test||(!keys.length&&!hint))return;
 var bar=document.createElement("div");bar.className="qt9";
 bar.innerHTML=(keys.length?'<button type="button" id="kwb9" aria-pressed="'+!!KW9[k]+'">Key words</button>':'')+(hint&&!done?'<button type="button" id="htb9" aria-pressed="'+!!HT9x[k]+'">Hint</button>':'');
 var first=M.querySelector(".conf")||M.querySelector(".opt");first.parentNode.insertBefore(bar,first);
 if(KW9[k])mark9(stem,keys);
 var kb=$("kwb9");if(kb)kb.onclick=function(){KW9[k]=!KW9[k];renderMid(true)};
 var hb=$("htb9");if(hb)hb.onclick=function(){HT9x[k]=!HT9x[k];renderMid(true)};
 if(hint&&!done&&HT9x[k])hintBox9(c,hint,bar)}
var _rm9k=renderMid;renderMid=function(){var r=_rm9k.apply(this,arguments);try{tools9()}catch(e){console.error(e)}return r};
/* the lesson passage comes from the server, which counts the 3 free looks; nothing paid is in the page */
var PS9={};
function hintBox9(c,hint,bar){
 var box=document.createElement("div");box.className="hint9";box.innerHTML='<div>'+h(hint)+'</div><div class="ps9" hidden></div>';bar.parentNode.insertBefore(box,bar.nextSibling);
 var qid=c.d[9]&&c.d[9].id;if(!qid||!cl()||!xtra9(c.d).passage)return;
 var l=lessonOf(c.s,c.q),m=modOf(c.d),go='openLsn('+c.s+','+m+',\''+jq(l)+'\')';
 var put=function(r){if(!r||!box.isConnected)return;var el=box.querySelector(".ps9");
  if(r.passage){el.hidden=false;el.innerHTML='<small>From the lesson</small><div>'+h(r.passage)+'</div>'+(r.full?'<div class="ln-btn" onclick="'+go+'">Read the lesson</div>':'<div><small>'+r.left+' free look'+(r.left===1?'':'s')+' left</small></div>')}
  else if(r.left>0){el.hidden=false;el.innerHTML='<small>From the lesson</small><div class="bl9" aria-hidden="true">The lesson explains this point in a short passage, with the detail that separates the right option from the others.</div><div class="ln-btn pri" id="open9">Show it ('+r.left+' free left)</div>';el.querySelector("#open9").onclick=function(){ask(true)}}};
 var ask=function(open){cl().rpc("hint_section",{p_q:qid,p_open:open}).then(function(r){if(!r.error&&r.data){if(r.data.passage)PS9[qid]=r.data;put(r.data)}},function(){})};
 if(PS9[qid])put(PS9[qid]);else ask(false)}

/* ---------- home: continue where you stopped, in the profile card ---------- */
function left9(u,m,l){var t=0,a=0;Q[u].forEach(function(d,q){if((m!=null&&modOf(d)!==m)||(l!=null&&lessonOf(u,q)!==l))return;t++;if(S.ans[key(u,q)]!==undefined)a++});return {t:t,a:a}}
/* last block if it is not finished, otherwise a lesson that was started and not finished */
function stop9(){var l=S.last;
 if(l&&typeof l.b==="number"&&Q[l.b]){var n=left9(l.b,l.m,l.l);if(n.t&&n.a<n.t)return {u:l.b,m:l.m,l:l.l,n:n,last:true}}
 var us=visUnits(),best=null;us.forEach(function(u){if(!Q[u])return;var seen={};Q[u].forEach(function(d,q){var m=modOf(d),t=lessonOf(u,q),k=m+"|"+t;if(t==null||seen[k])return;seen[k]=1;var n=left9(u,m,t);if(n.a&&n.a<n.t&&(!best||n.a/n.t>best.n.a/best.n.t))best={u:u,m:m,l:t,n:n}})});return best}
var STOP9=null;function goStop9(){var x=STOP9;if(!x)return;if(x.last)return resume();openBlock(x.u,x.m,"tutor",x.l)}
function cont9(){var el=$("home"),old=el&&el.querySelector('.mc [onclick="editProfile()"]');if(!old)return;var x=STOP9=stop9();if(!x){old.remove();return}
 var name=x.l!=null?x.l:x.m!=null?MODS[x.m]:SUBJ[x.u][1];
 old.outerHTML='<div class="btn sec cont9" style="margin-top:10px" role="button" tabindex="0" onclick="goStop9()" onkeydown="if(event.key===\'Enter\')goStop9()"><span>Continue where you stopped</span><small>'+h(name)+' \u00b7 '+x.n.a+' of '+x.n.t+' answered</small></div>'}
var _rh9x=renderHome;renderHome=function(){var r=_rh9x.apply(this,arguments);try{cont9()}catch(e){console.error(e)}return r};

/* ---------- lessons: sections open on click, and "in the exam" marks ---------- */
var OP9={};
document.addEventListener('error',function(e){var i=e.target;if(!i||i.tagName!=='IMG'||!i.closest('.la-h'))return;var f=i.closest('figure')||i;f.style.display='none';if(isAdm()&&!f.dataset.x9){f.dataset.x9=1;var n=document.createElement('p');n.className='bad9';n.textContent='Picture not found, hidden from students: '+(i.alt||'no name');f.parentNode.insertBefore(n,f)}},true);
function fold9(){var art=document.querySelector("#left .la-b");if(!art)return;var u=S.lu,lk=S.lk;if(!lk)return;var base=u+"|"+lk.m+"|"+lk.l;
 [].forEach.call(art.querySelectorAll(":scope > h2[id^='lsn-s']"),function(h2){if(h2.classList.contains("fold9"))return;
  var box=document.createElement("div");box.className="sec9";var n=h2.nextSibling;while(n&&!(n.nodeType===1&&(n.tagName==="H2"||n.classList.contains("la-done")||n.classList.contains("la-pn")))){var nx=n.nextSibling;box.appendChild(n);n=nx}
  h2.parentNode.insertBefore(box,h2.nextSibling);h2.classList.add("fold9");h2.tabIndex=0;h2.setAttribute("role","button");
  var k=base+"|"+h2.id,open=OP9[k]!==undefined?OP9[k]:true;
  var set=function(v){OP9[k]=v;h2.classList.toggle("open9",v);box.classList.toggle("open9",v);h2.setAttribute("aria-expanded",v)};set(open);
  h2.set9=set;h2.onclick=function(e){if(e.target.closest(".ed9b"))return;set(!OP9[k])};h2.onkeydown=function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();set(!OP9[k])}}});
 exam9(art,u,lk)}
/* a mark shows only where a question has been tied to that exact block of the lesson */
function exam9(art,u,lk){Q[u].forEach(function(d,q){if(modOf(d)!==lk.m||lessonOf(u,q)!==lk.l)return;var r=row9(d),b=r&&r.extra&&r.extra.block;if(!r||!b||!r.exam_source||!/^[\w-]+$/.test(b))return;
 var el=art.querySelector('[data-block-id="'+b+'"]');if(!el||el.querySelector('.ex9'))return;el.classList.add("exb9");
 var tag=document.createElement("span");tag.className="ex9";tag.tabIndex=0;tag.setAttribute("role","button");tag.textContent="In the exam";tag.title=r.exam_source;
 tag.onclick=function(){S.unit=u;S.pm=lk.m;openBlock(u,lk.m,undefined,lk.l);var i=blockQs().map(function(p){return key(p[0],p[1])}).indexOf(key(u,q));if(i>0)pickQ(i)};el.appendChild(tag)})}
var _rlp9x=renderLessonPage;renderLessonPage=function(){var r=_rlp9x.apply(this,arguments);try{fold9()}catch(e){console.error(e)}return r};
var _ls9=lsnScroll;lsnScroll=function(i){var h2=document.getElementById("lsn-s"+i);if(h2&&h2.set9)h2.set9(true);_ls9(i)};

/* ---------- question on one half, explanation and comments on the other; no question list ---------- */
(function(){var st=document.createElement("style");st.textContent=
"#mid .conf{display:none}body.v-block #left{display:none}body.v-block #mid{left:0!important}"+
"@media (min-width:756px){body.v-block #mid{right:0!important;transform:none!important;opacity:1!important}body.v-block:not(.split9) #exp{transform:translate3d(105%,0,0)!important}body.v-block.split9 #mid{right:50%!important}body.v-block.split9 #exp{width:50%!important;transform:none!important}body.v-block.split9 #mid .mact .btn[onclick='openExp()']{display:none}body.v-block.done9 #exp .et .hb{display:none}}"+
"#exp .rep,#exp .sh9,#exp .rp9,#exp .ed-q7{display:none!important}"+
".tk9{margin-top:12px;padding-top:12px;border-top:var(--hair) solid var(--line)}"+
"#mid .mt .hb.save9 svg{width:22px;height:22px}#mid .mt .hb.save9.on svg{fill:#e8a800;stroke:#e8a800}";
document.head.appendChild(st)})();
var LAST9=null;
function split9(){
 var b=document.body,c=S.v==="block"&&!S.done?cur():null,k=c?key(c.s,c.q):null,done=!!c&&isDone(k);
 if(k!==LAST9){LAST9=k;if(!done)b.classList.remove("exp-open")}
 b.classList.toggle("done9",done);var kh=$("mid").querySelector(".kh");if(kh&&kh.innerHTML.indexOf("F flag")>-1)kh.innerHTML=kh.innerHTML.replace("F flag","F save");b.classList.toggle("split9",done||(!!c&&b.classList.contains("exp-open")))}
/* the key takeaway sits with the answer, not at the bottom */
function take9(){
 var c=S.v==="block"&&!S.done?cur():null;if(!c||S.tab!=="Explanation"||!c.d[5])return;var ev=$("exp").querySelector(".ev");if(!ev||ev.querySelector(".tk9"))return;
 var body=ev.querySelector(".card .body > div");if(!body)return;
 [].forEach.call(ev.querySelectorAll(".card"),function(k){var l=k.querySelector(":scope > .lbl");if(l&&l.textContent==="Key takeaway")k.remove()});
 var t=document.createElement("div");t.className="tk9";t.innerHTML="<b>Key takeaway</b><div>"+c.d[5]+"</div>";body.appendChild(t)}
var _re9s=renderExp;renderExp=function(){var r=_re9s.apply(this,arguments);try{take9();split9()}catch(e){console.error(e)}return r};
var _rn9s=render;render=function(){var r=_rn9s.apply(this,arguments);try{split9()}catch(e){console.error(e)}return r};
var _ce9s=closeExp;closeExp=function(){_ce9s();split9()};
var MARK9='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12v18l-6-4.5L6 21z"/></svg>';
function head9(){
 if(S.v!=="block"||S.done)return;var c=cur(),M=$("mid"),mt=M.querySelector(".mt");if(!c||!mt)return;
 var fl=mt.querySelector('.hb[onclick="toggleFlag()"]');if(!fl)return;var k=key(c.s,c.q);
 fl.classList.add("save9");fl.innerHTML=MARK9;fl.title=S.flag[k]?"Saved (F)":"Save this question (F)";fl.setAttribute("role","button");fl.tabIndex=0;fl.setAttribute("aria-pressed",!!S.flag[k]);fl.setAttribute("aria-label","Save this question");
 fl.onkeydown=function(e){if(e.key==="Enter")toggleFlag()};
 var clock=mt.querySelectorAll(".tchip");if(clock.length)mt.insertBefore(fl,clock[clock.length-1].nextSibling);
 var id=c.d[9]&&c.d[9].cloud&&c.d[9].id;
 if(id&&(DB.role==="admin"||DB.role==="editor")&&typeof editQ7==="function"){var e=document.createElement("div");e.className="hb";e.title="Edit this question";e.innerHTML=ic2("note",20);e.innerHTML='<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>';e.onclick=function(){editQ7(id)};mt.insertBefore(e,mt.querySelector(".pn"))}
 var kh=M.querySelector(".kh");if(kh)kh.innerHTML=kh.innerHTML.replace("F flag","F save")}
var _rm9h=renderMid;renderMid=function(){var r=_rm9h.apply(this,arguments);try{head9();split9()}catch(e){console.error(e)}return r};
var _on9=openNotes;openNotes=function(){if(S.tab==="Notes"&&document.body.classList.contains("exp-open")){S.tab="Explanation";closeExp();renderExp();return}_on9()};

/* the home list and block title use the same word as the button */
var _rh9s=renderHome;renderHome=function(){var r=_rh9s.apply(this,arguments);try{[].forEach.call($("home").querySelectorAll("*"),function(e){if(!e.children.length&&e.textContent==="Flagged for review")e.textContent="Saved questions"})}catch(e){}return r};

/* after sign-in, take the login key out of the address bar */
(function(){var n=0,iv=setInterval(function(){if(++n>60)return clearInterval(iv);if(!/access_token=/.test(location.hash))return clearInterval(iv);if(!CLOUD.client)return;
 CLOUD.client.auth.getSession().then(function(r){if(r&&r.data&&r.data.session&&/access_token=/.test(location.hash)){history.replaceState(null,"",location.pathname+location.search);clearInterval(iv)}})},500)})();

/* ---------- "Open in 3D": anatomy lessons that have a lesson in the BAMS Anatomy Lab ---------- */
var LAB9={url:"https://jokojkdtjyt.github.io/bams-anatomy-lab/?lesson=",of:{"liver and bile ducts":"liver","the oral cavity":"oral-cavity","small intestine":"small-intestine","duodeno-pancreatic block and spleen":"duodenum-pancreas-spleen","anatomy of the stomach":"stomach","abdominal wall":"abdominal-wall"},living:{"gastric physiology":"gastric-physiology"}};
function lab9(m,l){var t=String(l||"").trim().toLowerCase();return MODS[m]==="Anatomy"&&LAB9.of[t]||MODS[m]==="Physiology"&&LAB9.living[t]||null}
function labBtn9(){var lk=S.lk,id=lk&&lab9(lk.m,lk.l),art=document.querySelector("#left .la-b");if(!id||!art||document.querySelector("#left .lab9"))return;
 var a=document.createElement("a");a.className="lab9";a.href=LAB9.url+id;a.target="_blank";a.rel="noopener";a.innerHTML=MODS[lk.m]==="Physiology"?"<b>Open the living stomach</b><span>Place a bet, then watch what really happens</span>":"<b>Open in 3D</b><span>Turn the model, name each part and practise</span>";
 var at=art.querySelector(".la-lead");if(at)at.parentNode.insertBefore(a,at.nextSibling);else{var h1=art.querySelector("h1");h1.parentNode.insertBefore(a,h1.nextSibling)}}
(function(){var st=document.createElement("style");st.textContent=
".lab9{position:relative;display:flex;align-items:center;gap:10px 22px;flex-wrap:wrap;margin:22px 0 30px;text-decoration:none!important;color:var(--sub);font-size:17px;line-height:1.5}"+
".lab9 b{display:inline-flex;align-items:center;min-height:54px;padding:0 30px;border-radius:999px;background:#1d7a57;color:#fff;font-size:18px;font-weight:500;transition:background-color .3s cubic-bezier(.2,.7,.2,1)}"+
".lab9:hover b{background:#166346}.lab9:focus-visible{outline:3px solid #1d7a57;outline-offset:6px;border-radius:30px}.lab9 span{flex:1 1 220px;color:var(--sub)}"+
"@media (max-width:640px){.lab9 b{width:100%;justify-content:center}}@media (prefers-reduced-motion:reduce){.lab9 b{transition:none}}";document.head.appendChild(st)})();
var _rlpL9=renderLessonPage;renderLessonPage=function(){var r=_rlpL9.apply(this,arguments);try{labBtn9()}catch(e){console.error(e)}return r};

/* ---------- lessons in the landing page and lab style: only the look, every action stays as it was ---------- */
(function(){var L="body.v-lsn",dark="--pg:#101513;--ink9:#f1f7f4;--tx9:#cfd9d4;--so9:#a9bab2;--qu9:#93a59d;--li9:#26312c;--ed9:#46584f;--ac9:#5fd0a2;--sh9:16 21 19;--st9:rgba(95,208,162,.14);--gs9:#1b3a2d;--cd9:#18211d;--sw9:0 24px 64px rgba(0,0,0,.35)";
var css=
L+"{--pg:#f6faf8;--ink9:#14241d;--tx9:#33463f;--so9:#4d605a;--qu9:#5b6c66;--li9:#dfe9e4;--ed9:#9bbcae;--ac9:#1d7a57;--sh9:246 250 248;--st9:rgba(29,122,87,.13);--gs9:#d6e6dc;--cd9:#fff;--sw9:0 1px 2px rgba(18,81,59,.05),0 24px 64px rgba(18,81,59,.13);--mv9:cubic-bezier(.2,.7,.2,1);--pd9:clamp(20px,4.4vw,72px)}"+
"@media (prefers-color-scheme:dark){:root:not([data-theme=light]) "+L+"{"+dark+"}}:root[data-theme=dark] "+L+"{"+dark+"}"+
L+","+L+" #left{background:var(--pg)}"+L+" #left{color:var(--tx9)}"+
/* the top line and the side line belong to the same page */
L+" #hd{background:linear-gradient(90deg,var(--pg) 30%,var(--gs9) 74%);color:var(--ink9)}"+L+" #hd #logo b{color:var(--ac9)}"+L+" #hd .htab{color:var(--so9);border-color:var(--li9)}"+L+" #hd .htab:hover{color:var(--ink9)}"+L+" #hd .hxc{background:var(--st9)!important;color:var(--ink9)!important}"+L+" #hd .hxl .bar{background:var(--li9)!important}"+L+" #hd .hxl .bar i{background:var(--ac9)!important}"+L+" #hd .hb:hover,"+L+" #hd .hb:active{background:var(--st9)}"+L+" #rail{background:var(--pg);border-color:var(--li9)}"+L+" .ri{color:var(--qu9)}"+L+" .ri.on{color:var(--ac9)!important}"+
L+" .ln{max-width:1400px;margin:0 auto;padding:0 var(--pd9) 96px}"+L+" .ln-prog i{background:var(--ac9);height:2px}"+
/* list: the opening */
L+" .ln-hero{position:relative;overflow:visible;display:block;background:none;box-shadow:none;border-radius:0;padding:clamp(28px,9vh,110px) 0 clamp(10px,4vh,48px);min-height:min(66vh,600px);box-sizing:border-box}"+
L+" .ln-hero>div{position:relative;z-index:1;max-width:620px}"+
L+" .ln-eye{display:flex;align-items:center;gap:12px;font-size:18px;font-weight:500;letter-spacing:0;text-transform:none;color:var(--ac9)}"+L+" .ln-eye:before{content:'';width:28px;height:2px;background:var(--ac9)}"+
L+" .ln-hero h1{margin:16px 0 14px;font-size:clamp(38px,min(5.4vw,11vh),88px);line-height:1.06;font-weight:600;letter-spacing:-.025em;color:var(--ink9)}"+L+" .ln-hero p{font-size:clamp(17px,1.5vw,22px);color:var(--so9)}"+
L+" .ln-pr{margin-top:34px;max-width:460px!important;min-width:0;border:0;padding:0}"+L+" .ln-pr .lr{font-size:17px;color:var(--so9);margin-bottom:12px}"+L+" .ln-pr .lr b{color:var(--ink9);font-weight:600}"+L+" .ln-pr .bar{height:2px;border-radius:0;background:var(--li9);overflow:visible}"+L+" .ln-pr .bar i{border-radius:0;background:var(--ac9);transition:width .7s var(--mv9)}"+L+" .ln-btns{margin-top:26px}"+
L+" .ln-hero .pic9{position:absolute;z-index:0;max-width:none;top:-12px;right:0;width:50%;height:calc(100% + 60px);background:right 12% top/contain no-repeat;-webkit-mask-image:linear-gradient(#000 62%,transparent 98%);mask-image:linear-gradient(#000 62%,transparent 98%);pointer-events:none}"+
/* buttons */
L+" .ln-btn{justify-content:center;min-height:54px;padding:8px 28px;box-sizing:border-box;border:1px solid var(--ed9);background:transparent;color:var(--ink9);font-size:18px;font-weight:500;line-height:1.3;text-align:center;transition:background-color .3s,border-color .3s,transform .1s}"+L+" .ln-btn:hover{background:var(--st9)}"+L+" .ln-btn:active{transform:scale(.98)}"+
L+" .ln-btn.pri,:root "+L+" .ln-btn.pri{background:#1d7a57;border-color:#1d7a57;color:#fff}"+L+" .ln-btn.pri:hover{background:#166346;border-color:#166346}"+
L+" .hlb9{min-height:44px;padding:0;border:0;border-bottom:1px solid var(--ed9);border-radius:0;background:none;box-shadow:none;color:var(--so9);font-size:16px;font-weight:400;display:inline-flex;align-items:center;margin:0 0 22px!important}"+L+" .hlb9:hover{color:var(--ink9);background:none}"+
/* list: search and rows */
L+" .ln-sr{margin:0 0 clamp(36px,6vh,64px);max-width:620px}"+L+" .ln-sr svg{display:none}"+L+" .ln-sr input{height:58px;padding:0 26px;font-size:18px;color:var(--ink9);background:transparent;border:1px solid var(--ed9);box-shadow:none;transition:border-color .3s}"+L+" .ln-sr input::placeholder{color:var(--qu9);opacity:1}"+L+" .ln-sr input:focus{border-color:var(--ac9)}"+
L+" .ln-mod{display:grid;grid-template-columns:minmax(180px,250px) minmax(0,1fr);gap:0 48px;margin:0 0 clamp(48px,8vh,88px);padding:0}"+
L+" .ln-mh{position:sticky;top:28px;align-self:start;display:block;margin:20px 0 0}"+L+" .ln-mh h2{font-size:18px;font-weight:500;color:var(--ac9);line-height:1.3}"+L+" .ln-mh span{display:block;margin-top:4px;font-size:16px;color:var(--qu9)}"+
L+" .ln-grid{display:block}"+
L+" .ln-t,"+L+" .ln-t:hover{position:relative;display:grid;grid-template-columns:minmax(0,1fr) auto 62px;align-items:center;gap:4px 24px;min-height:72px;padding:14px 0;border-radius:0;border-top:1px solid var(--li9);background:none;box-shadow:none;transform:none;box-sizing:border-box}"+L+" .ln-t:last-child{border-bottom:1px solid var(--li9)}"+
L+" .ln-t:before{content:'';position:absolute;inset:0 -32px;background:linear-gradient(90deg,transparent,var(--st9) 22%,var(--st9) 70%,transparent);opacity:0;transition:opacity .5s;pointer-events:none}"+
L+" .ln-t>*{position:relative}"+L+" .ln-t b{order:1;padding:0;font-size:clamp(20px,1.7vw,25px);line-height:1.25;font-weight:600;letter-spacing:-.01em;color:var(--qu9);transition:color .3s,transform .45s var(--mv9)}"+L+" .ln-t small{order:2;font-size:16px;color:var(--so9);text-align:right}"+
L+" .ln-t .ck,"+L+" .ln-t .lk9{order:3;justify-self:end;position:relative;inset:auto;width:auto;height:auto;border:0;border-radius:0;background:none!important;color:var(--ac9);opacity:1;font-size:16px;font-weight:500}"+L+" .ln-t .ck svg,"+L+" .ln-t .lk9 svg{display:none}"+L+" .ln-t:not(.rd) .ck{display:none}"+L+" .ln-t.rd .ck:after{content:'Read'}"+L+" .ln-t.lkd .ck{display:none}"+L+" .ln-t .lk9{color:var(--qu9);font-weight:400}"+L+" .ln-t .lk9:after{content:'Locked'}"+
"@media(hover:hover){"+L+" .ln-t:hover:before{opacity:1}"+L+" .ln-t:hover b{color:var(--ink9);transform:translateX(6px)}}"+L+" .ln-t:focus-visible:before{opacity:1}"+L+" .ln-t:focus-visible b{color:var(--ink9)}"+
L+" :focus-visible{outline:3px solid var(--ac9);outline-offset:3px;border-radius:4px}"+L+" .ln-btn:focus-visible,"+L+" input:focus-visible{border-radius:999px}"+
L+" .cr9{margin:0;font-size:14px;color:var(--qu9)}"+L+" .cr9 a{color:inherit;text-underline-offset:3px}"+
/* inside a lesson */
L+" .la-wrap{background:none;box-shadow:none;border-radius:0;padding:0}"+L+" .la-bc{gap:10px;font-size:17px;margin-bottom:clamp(20px,4vh,40px);color:var(--qu9)}"+L+" .la-bc a{color:var(--ac9);font-weight:500;padding:6px 0}"+
L+" .la-grid{grid-template-columns:minmax(0,860px) 300px;gap:clamp(36px,5vw,80px);justify-content:space-between}"+L+" .sd9{position:sticky;top:24px;align-self:start;box-sizing:border-box;padding:26px 28px 28px;border-radius:28px;background:var(--cd9);box-shadow:var(--sw9);max-height:calc(100vh - 100px);overflow-y:auto;scrollbar-width:thin;scrollbar-color:var(--ed9) transparent}"+L+" .sd9 .la-toc{display:block;position:static}"+L+" .sd9 .la-toc a{padding:6px 0 6px 16px}"+L+" .sd9 .la-info{position:static;margin-top:26px}"+L+" .sd9 .la-info dl{border-bottom:0;margin-bottom:0}"+
L+" .la-toc{top:28px;font-size:16px}"+L+" .la-toc h4,"+L+" .la-info h4{margin:0 0 12px;font-size:16px;font-weight:500;letter-spacing:0;text-transform:none;color:var(--ac9)}"+L+" .la-toc a{padding:8px 0 8px 16px;border-left:1px solid var(--li9);color:var(--qu9);line-height:1.35;transition:color .3s,border-color .3s}"+L+" .la-toc a:hover{color:var(--ink9)}"+L+" .la-toc a.on{border-color:var(--ac9);color:var(--ink9);font-weight:500}"+
L+" .la-b{max-width:none}"+L+" .la-wrap h1{margin:0 0 14px;font-size:clamp(34px,min(4.9vw,10vh),76px);line-height:1.08;font-weight:600;letter-spacing:-.025em;color:var(--ink9);text-wrap:balance}"+L+" .la-sub{gap:4px 12px;margin-bottom:26px;padding:0;border:0;font-size:17px;color:var(--qu9)}"+L+" .la-lead{font-size:clamp(18px,1.45vw,21px);line-height:1.6;color:var(--so9);margin:0 0 8px}"+
L+" .la-b p,"+L+" .la-b li{color:var(--tx9);line-height:1.7}"+L+" .la-b li::marker{color:var(--ac9)}"+
L+" .la-b h2{margin:0;padding:22px 0;border:0;border-top:1px solid var(--li9);font-size:clamp(22px,1.9vw,28px);line-height:1.25;font-weight:600;letter-spacing:-.015em;color:var(--ink9);scroll-margin-top:12px}"+
L+" .la-b h2.fold9{position:relative;justify-content:flex-start;transition:color .3s}"+L+" .la-b h2.fold9:not(.open9){color:var(--qu9)}"+L+" .la-b h2.fold9:before{order:9;margin-left:auto;width:auto;color:var(--ac9);font-weight:400;font-size:26px;line-height:1}"+L+" .la-b h2.fold9:after{content:'';position:absolute;inset:0 -32px;background:linear-gradient(90deg,transparent,var(--st9) 22%,var(--st9) 70%,transparent);opacity:0;transition:opacity .5s;pointer-events:none}@media(hover:hover){"+L+" .la-b h2.fold9:hover:after{opacity:1}"+L+" .la-b h2.fold9:hover{color:var(--ink9)}"+L+" .la-b h2.fold9 .ed9b{right:36px;z-index:1;background:var(--pg)}}"+
L+" .sec9{display:block;height:0;overflow:clip;overflow-clip-margin:32px;visibility:hidden;opacity:0;transition:height .5s var(--mv9),opacity .35s,visibility 0s .5s;interpolate-size:allow-keywords}"+L+" .sec9.open9{height:auto;visibility:visible;opacity:1;transition:height .5s var(--mv9),opacity .45s}"+L+" .sec9:after{content:'';display:block;height:22px;clear:both}"+L+" .sec9>:first-child{margin-top:0}"+
L+" .la-ex{margin:0;padding:18px 0;border-radius:0;background:none;border-top:1px solid var(--li9)}"+L+" .la-ex:first-child{border-top:0;padding-top:0}"+L+" .la-ex q{font-size:18px;font-weight:500;color:var(--ink9)}"+L+" .la-ex b{font-size:17px;font-weight:600;color:var(--ac9)}"+L+" .la-ex p{font-size:17px;color:var(--so9)}"+
L+" .la-note,"+L+" .la-note.tip{background:none!important;border-radius:0;border-left-width:2px;padding:2px 0 2px 18px}"+L+" .la-h .cb{--cb:29,122,87;margin:22px 0;padding:18px 24px;border:0;border-radius:0 20px 20px 0;border-left:3px solid rgb(var(--cb));background:linear-gradient(90deg,rgba(var(--cb),.13),rgba(var(--cb),.02))!important}"+L+" .la-h .cb.a{--cb:201,138,20}"+L+" .la-h .cb.r{--cb:200,72,72}"+L+" .la-h .fig{margin:26px 0;padding:22px 24px;border-radius:28px;background:linear-gradient(120deg,var(--pg) 10%,var(--gs9))}"+L+" .la-h .fig img{display:block;margin:0 auto;max-height:340px;border-radius:0}"+L+" .la-h .fig .small{margin:16px 0 0;font-size:16px;line-height:1.5;color:var(--so9)}"+L+" .la-h>:first-child{margin-top:0}"+L+" .la-h img[src*='.webp'],:root "+L+" .la-h img[src^='data:image/webp']{background:none!important;padding:0!important}@media(min-width:641px){"+L+" .la-h table{display:table;width:100%}}"+L+" .la-note small{font-size:16px;font-weight:600;letter-spacing:0;text-transform:none}"+
L+" .la-h h3{color:var(--ink9);font-weight:600}"+L+" .la-h table{border-radius:0}"+L+" .la-h th,"+L+" .la-h td,:root "+L+" .la-h th,:root "+L+" .la-h td{border:0;border-bottom:1px solid var(--li9)!important;padding:12px 18px 12px 0;background:none}"+L+" .la-h th{color:var(--ac9);font-weight:500}"+
L+" .la-info{top:28px;padding:0;border-radius:0;background:none}"+L+" .la-info dl{display:grid;grid-template-columns:auto 1fr;border-bottom:1px solid var(--li9)}"+L+" .la-info dt,"+L+" .la-info dd{margin:0;padding:11px 0;border-top:1px solid var(--li9);font-size:16px;line-height:1.4}"+L+" .la-info dt{color:var(--qu9);padding-right:16px}"+L+" .la-info dd{color:var(--ink9);font-weight:500;text-align:right;overflow-wrap:anywhere}"+L+" .la-info .ln-btn{margin-top:12px}"+L+" .la-info .ln-btn.pri{margin-top:26px}"+
/* one green button per area: with the 3D button on the page, practising is the outlined one */
L+" .la-grid:has(.lab9) .la-info .ln-btn.pri{background:transparent;border-color:var(--ed9);color:var(--ink9)}"+L+" .la-grid:has(.lab9) .la-info .ln-btn.pri:hover{background:var(--st9)}"+L+" .lab9{margin:28px 0 40px}"+L+" .lab9 span{color:var(--so9)}"+
L+" .la-mapc{padding:18px 0;border-radius:0;background:none;box-shadow:none;border-top:1px solid var(--li9);border-bottom:1px solid var(--li9);color:var(--ink9)}"+L+" .la-mapc:hover{transform:none;box-shadow:none;background:none}"+L+" .la-mapc .mi{display:none}"+L+" .la-mapc .mt b{font-weight:600}"+L+" .la-mapc .mt small{color:var(--so9)}"+L+" .la-mapc .mg{min-height:44px;display:inline-flex;align-items:center;background:#1d7a57}"+
L+" .la-lock{padding:8px 0 16px;border:0;border-radius:0;background:none;text-align:left}"+L+" .la-lock .ll-i{display:none}"+L+" .la-lock b{font-size:22px;font-weight:600;color:var(--ink9)}"+L+" .la-lock p{color:var(--so9)}"+L+" .la-lock ul{margin:14px 0 26px;padding:0}"+L+" .la-lock li{margin:0;padding:12px 0;border-top:1px solid var(--li9);color:var(--tx9);font-size:18px}"+L+" .la-lock li:last-child{border-bottom:1px solid var(--li9)}"+L+" .la-lock li:before{content:none}"+
L+" .la-done,"+L+" .ln-btn+.la-done{margin:26px 0 0;padding:0}"+L+" .la-done .ln-btn.pri{background:transparent;border-color:var(--ed9);color:var(--ink9)}"+L+" .la-done .ln-btn.pri:hover{background:var(--st9)}"+L+" .la-done{display:flex;flex-wrap:wrap;align-items:center;gap:12px;justify-content:flex-start}"+L+" .la-done>span{flex-basis:100%}"+L+" .la-done .ln-btn[onclick^='lsnPractise'],"+L+" .la-done .ln-btn[onclick^='lsnPractise']:hover{background:#1d7a57;border-color:#1d7a57;color:#fff}"+L+" .la-done .ln-btn[onclick^='lsnPractise']:hover{background:#166346}"+L+" .ln-btn.ok9,"+L+" .act9 .ln-btn.ok9,"+L+" .la-done .ln-btn.ok9{flex:none;width:54px;height:54px;min-height:54px;padding:0;border-radius:50%;background:#1d7a57;border-color:#1d7a57;color:#fff;display:inline-flex;align-items:center;justify-content:center}"+L+" .ln-btn.ok9:hover{background:#166346!important}"+L+" .ok9 svg{width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:22}"+L+" .ok9.pop9{animation:ok9 .45s var(--mv9)}"+L+" .ok9.pop9 svg{animation:tk9 .5s .12s var(--mv9) backwards}@keyframes ok9{from{transform:scale(.6);opacity:0}}@keyframes tk9{from{stroke-dashoffset:22}to{stroke-dashoffset:0}}"+
L+" .la-pn{margin-top:56px;padding:0;border-color:var(--li9);gap:32px}"+L+" .la-pn>div{flex:1;max-width:none;padding:24px 0}"+L+" .la-pn small{font-size:16px;color:var(--ac9);margin-bottom:6px}"+L+" .la-pn b{font-size:clamp(18px,1.5vw,22px);line-height:1.3;font-weight:600;color:var(--qu9);transition:color .3s}"+L+" .la-pn>div:hover b{color:var(--ink9)}"+
/* the green shade of the landing page, melting in from the right behind the picture */
L+" #left{overflow-x:hidden}"+L+" .sh9{position:absolute;z-index:0;top:0;left:0;right:0;height:var(--hh9,700px);background:linear-gradient(90deg,var(--pg) 30%,var(--gs9) 74%);-webkit-mask-image:linear-gradient(#000 58%,transparent);mask-image:linear-gradient(#000 58%,transparent);pointer-events:none}"+L+" #left>.ln{position:relative;z-index:1}"+
/* the opening of a lesson */
L+" .lh9{position:relative;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;min-height:min(62vh,560px);padding:clamp(28px,6vh,64px) 0 clamp(36px,7vh,72px);box-sizing:border-box}"+L+" .lh9>*{position:relative;z-index:1;max-width:min(62%,820px)}"+L+" .lh9 .la-bc{max-width:none;margin-bottom:18px}"+L+" .lh9 .la-bc:before{content:'';width:28px;height:2px;background:var(--ac9);margin-right:2px}"+L+" .lh9 .hlb9{order:9;margin:22px 0 0!important}"+L+" .lh9 .la-sub{margin-bottom:18px;color:var(--so9)}"+L+" .lh9 .la-lead{margin:0}"+
L+" .lh9 .pic9{position:absolute;z-index:0;max-width:none;top:0;right:0;width:36%;height:calc(100% + 30px);background:right 10% center/contain no-repeat;-webkit-mask-image:linear-gradient(#000 66%,transparent 98%);mask-image:linear-gradient(#000 66%,transparent 98%);pointer-events:none}"+
L+" .lh9 .pic9.lp9{width:42%;height:calc(100% - 20px);-webkit-mask-image:none;mask-image:none}"+L+" .lh9 .ed9{width:100%;box-sizing:border-box}"+L+" .act9{display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin-top:32px}"+L+" .act9 .ln-btn{margin:0;background-color:transparent}"+L+" .act9 .lab9{display:block;margin:0}"+L+" .act9 .lab9 b{justify-content:center;width:100%;box-sizing:border-box}"+L+" .act9 .no9{order:9;flex-basis:100%;margin-top:2px;font-size:17px;color:var(--so9)}"+L+" .act9 .ln-btn.pri{background-color:#1d7a57}"+L+" .act9 .ln-btn.pri:hover{background-color:#166346}"+L+" .act9 .ln-btn:not(.pri):hover{background-color:var(--st9)}"+L+" .act9:has(.lab9) .ln-btn.pri:not(.lab9 *){background-color:transparent;border-color:var(--ed9);color:var(--ink9)}"+L+" .act9:has(.lab9) .ln-btn.pri:not(.lab9 *):hover{background-color:var(--st9)}"+
/* modules side by side: one press instead of a long scroll */
L+" .tb9{position:sticky;top:0;z-index:5;display:flex;align-items:flex-end;gap:16px 48px;margin:0 calc(var(--pd9)*-1) 6px;padding:14px var(--pd9) 0;background:transparent}"+L+" .tb9:before{content:'';position:absolute;z-index:-1;inset:0 0 -14px;background:linear-gradient(var(--pg) 80%,transparent);opacity:0;transition:opacity .35s;pointer-events:none}"+L+" .tb9.stk9:before{opacity:1}"+L+" .tb9 .ln-sr{flex:0 1 300px;margin:0 0 14px auto}"+L+" .tb9 .ln-sr input{height:50px;font-size:17px;padding:0 24px}"+
L+" .tbl9{position:relative;display:flex;gap:clamp(22px,3vw,46px);min-width:0;overflow-x:auto;scrollbar-width:none}"+L+" .tbl9::-webkit-scrollbar{display:none}"+L+" .tbl9 button{flex:none;font:inherit;border:0;background:none;padding:14px 0 18px;cursor:pointer;font-size:clamp(19px,1.75vw,26px);line-height:1.2;font-weight:600;letter-spacing:-.015em;color:var(--qu9);transition:color .35s;-webkit-tap-highlight-color:transparent}"+L+" .tbl9 button span{margin-left:8px;font-size:15px;font-weight:400;letter-spacing:0;color:var(--qu9);vertical-align:.12em}"+L+" .tbl9 button:hover,"+L+" .tbl9 button[aria-selected=true]{color:var(--ink9)}"+L+" .tbl9 button:focus-visible{outline-offset:-3px}"+
L+" .tbl9 i{position:absolute;left:0;bottom:4px;height:3px;width:100px;border-radius:3px;background:var(--ac9);transform-origin:0 50%;transition:transform .5s var(--mv9),opacity .3s}"+
L+" .tabs9 .ln-mod{display:none;margin-bottom:64px}"+L+" .tabs9 .ln-mod.on9{display:block}"+L+" .tabs9 .ln-mh{display:none}"+L+" #lsn-body{min-height:52vh}"+
L+" .mv9 .ln-t{animation:row9 .5s var(--mv9) backwards;animation-delay:calc(min(var(--i),9)*32ms)}@keyframes row9{from{opacity:0;transform:translateX(var(--dx,28px))}}"+
L+" .ln-btns{display:flex;flex-wrap:wrap;gap:12px}"+L+" .ln-hero .ln-pr{max-width:640px!important}"+L+" .ln-pr .lr,"+L+" .ln-pr .bar{max-width:520px}"+L+" .nt9{margin:16px 0 0!important;font-size:17px!important;color:var(--so9)}"+L+" .nt9 b{font-weight:500;color:var(--ink9)}"+
"@media(max-width:900px){"+L+" .tb9{flex-direction:column-reverse;align-items:stretch;position:static;padding-top:0;background:none}"+L+" .tb9 .ln-sr{margin:0;flex:none;max-width:none}"+L+" .tbl9{margin-right:calc(var(--pd9)*-1);padding-right:var(--pd9);-webkit-mask-image:linear-gradient(90deg,#000 86%,transparent);mask-image:linear-gradient(90deg,#000 86%,transparent)}}"+
/* the lesson to go on with is lit, like the open line of the landing page */
L+" .ln-t.nx9:before{opacity:1}"+L+" .ln-t.nx9 b{color:var(--ink9)}"+
/* the answer of a worked example sits on the same soft green */
L+" .la-ex b{display:block;position:relative;margin:10px 0 8px;padding:10px 0;isolation:isolate}"+L+" .la-ex b:before{content:'';position:absolute;z-index:-1;inset:0 0 0 -32px;background:linear-gradient(90deg,transparent,var(--st9) 12%,transparent 88%)}"+
/* arriving on a page: once, softly */
"@keyframes up9{from{opacity:0;transform:translateY(16px)}}@keyframes pic9{from{opacity:0;transform:translateX(24px)}}"+L+" .in9 .ln-hero>div:not(.pic9),"+L+" .in9 .tb9,"+L+" .in9 .lh9>*:not(.pic9),"+L+" .in9 .la-b,"+L+" .in9 .sd9{animation:up9 .55s var(--mv9) backwards}"+L+" .in9 .ln-pr{animation-delay:.08s!important}"+L+" .in9 .tb9,"+L+" .in9 .act9,"+L+" .in9 .la-b,"+L+" .in9 .sd9{animation-delay:.14s}"+L+" .in9 .pic9{animation:pic9 .9s var(--mv9) backwards}"+

"@media(max-width:900px){"+L+" .ln-mod{display:block}"+L+" .ln-mh{position:static;display:flex;align-items:baseline;gap:16px;margin:0 0 14px}"+L+" .ln-mh span{margin:0}"+L+" .la-grid{grid-template-columns:minmax(0,1fr);gap:0}"+L+" .sd9{position:static;order:2;max-height:none;margin-top:48px}"+L+" .sd9 .la-toc{display:none}"+L+" .sd9 .la-info{order:0;margin:0}"+L+" .la-wrap h1{font-size:clamp(32px,8.6vw,52px)}}"+
"@media(min-width:641px) and (max-width:1000px){"+L+" .ln-hero>div:not(.pic9){max-width:54%!important}"+L+" .ln-hero h1{font-size:clamp(34px,5vw,50px)}"+L+" .ln-hero .pic9{width:42%;background-position:right 30%}}"+"@media(max-width:640px){"+L+" .ln{padding-bottom:64px}"+L+" .ln-hero{min-height:0;padding:34px 0 36px}"+L+" .ln-hero h1{font-size:clamp(34px,10.4vw,44px)}"+L+" .ln-hero .pic9{top:-26px;right:-8px;width:62%;height:250px;opacity:.95;background-position:right top;-webkit-mask-image:linear-gradient(#000 46%,transparent 96%);mask-image:linear-gradient(#000 46%,transparent 96%)}"+L+" .ln-hero .pic9+div{padding-top:176px}"+L+" .lh9{min-height:0;padding:28px 0 36px}"+L+" .lh9>*{max-width:none}"+L+" .lh9 .la-bc:before{display:none}"+L+" .lh9 .la-bc{gap:4px 8px;font-size:16px}"+L+" .lh9.wp9{padding-top:204px}"+L+" .lh9 .pic9{top:-8px;right:-8px;width:56%;height:210px;background-position:right top}"+L+" .lh9 .pic9.lp9{width:64%;height:200px}"+L+" .act9{width:100%}"+L+" .act9 .ln-btn,"+L+" .act9 .lab9{flex:1 1 100%}"+L+" .act9 .no9{order:0;margin:0 0 6px}"+L+" .sh9{background:linear-gradient(200deg,var(--gs9) 12%,var(--pg) 62%)}"+L+" #hd{background:linear-gradient(90deg,var(--pg) 30%,var(--gs9))}"+L+" .ln-pr{margin-top:22px}"+L+" .ln-btns .ln-btn{width:100%}"+
L+" .ln-t,"+L+" .ln-t:hover{grid-template-columns:minmax(0,1fr) auto;min-height:0;padding:16px 0}"+L+" .ln-t b{color:var(--ink9);font-size:20px}"+L+" .ln-t small{order:3;grid-column:1;text-align:left}"+L+" .ln-t .ck,"+L+" .ln-t .lk9{order:2}"+L+" .ln-t:before,"+L+" .la-b h2.fold9:after{inset:0 -20px}"+L+" .la-pn{gap:20px}}"+
"@media(prefers-reduced-motion:reduce){"+L+" *,"+L+" *:before,"+L+" *:after{animation:none!important;transition:none!important}"+L+" #left{scroll-behavior:auto}}";
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st)})();
var LPIC9={"anatomy of the stomach":"lesson-stomach"},MOD9={},ORD9=["Anatomy","Physiology","Histology","Biochemistry"];
var PIC9={Cardiovascular:1,Respiratory:1,Gastrointestinal:1},LAST9P=null;
function look9(){var L=$("left"),w=L&&L.querySelector(".ln");if(!w||S.v!=="lsn")return;
 var k=S.lu+"|"+(S.lk?S.lk.m+"|"+S.lk.l:"");if(k!==LAST9P){LAST9P=k;w.classList.add("in9")}
 var un=SUBJ[S.lu]&&SUBJ[S.lu][1],q=function(x){return w.querySelector(x)},hero=q(".ln-hero"),wr=q(".la-wrap"),g=q(".la-grid"),h1=q(".la-b h1");
 if(!hero&&wr&&g&&h1){hero=document.createElement("div");hero.className="lh9";wr.insertBefore(hero,wr.firstChild);
  [q(".la-bc"),q(".hlb9"),h1,q(".la-sub"),q(".la-lead")].forEach(function(e){if(e)hero.appendChild(e)});
  var ac=document.createElement("div"),lb=q(".lab9");ac.className="act9";if(lb){ac.appendChild(lb);var no=lb.querySelector("span");if(no){no.className="no9";ac.appendChild(no)}}[].forEach.call(w.querySelectorAll(".la-info>.ln-btn"),function(e){ac.appendChild(e)});if(ac.firstChild)hero.appendChild(ac);
  var sd=document.createElement("div"),tc=q(".la-toc"),inf=q(".la-info");sd.className="sd9";g.appendChild(sd);if(tc)sd.appendChild(tc);if(inf)sd.appendChild(inf)}
 if(S.lk){var de=q(".la-done"),pb=q(".la-b .ln-btn[onclick^='lsnPractise']"),isR=!!LRD[lkey(S.lu,S.lk.m,S.lk.l)];
  [].forEach.call(w.querySelectorAll(".ln-btn[onclick^='lsnMark']"),function(e){if(isR){e.classList.add("ok9");e.setAttribute("aria-label","Read. Press to mark as not read");e.title="Read";e.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 12.5l4.2 4.2 8.8-9.4"/></svg>';if(READ9===LAST9P)e.classList.add("pop9")}});
  if(de&&pb)de.insertBefore(pb,de.querySelector(".ln-btn"));READ9=null}
 if(!hero)return keys9(w);
 var sh=document.createElement("div");sh.className="sh9";L.insertBefore(sh,w);
 var pc=S.lk&&LPIC9[S.lk.l.toLowerCase()]||PIC9[un]&&"unit-"+un.toLowerCase();
 if(pc){var p=document.createElement("div");p.className="pic9";p.setAttribute("aria-hidden","true");p.style.backgroundImage="url(img/"+pc+".webp)";if(pc.indexOf("lesson-")===0)p.className+=" lp9";hero.insertBefore(p,hero.firstChild);hero.classList.add("wp9");
  w.insertAdjacentHTML("beforeend",'<p class="cr9">Picture made from <a href="https://github.com/jokojkdtjyt/bams-anatomy-lab/blob/main/ATTRIBUTION.md" target="_blank" rel="noopener">Z-Anatomy and BodyParts3D</a>, CC BY-SA</p>')}
 var go=q(".ln-btns .ln-btn.pri"),nx=!S.lk&&next9(S.lu);if(nx)[].forEach.call(w.querySelectorAll(".ln-mod"),function(e){if(name9(e)===MODS[nx.m])[].forEach.call(e.querySelectorAll(".ln-t"),function(t){if(t.querySelector("b").textContent===nx.l)t.classList.add("nx9")})});
 if(S.lk){MOD9[S.lu]=MODS[S.lk.m];last9(S.lu,S.lk)}else{btns9(w,go);tabs9(w)}
 shade9();
 keys9(w)}
/* where the student stopped: the last lesson opened on this device, or the next unread one after it */
function last9(u,lk){var k="bams_last_"+u;try{if(lk)localStorage.setItem(k,JSON.stringify([MODS[lk.m],lk.l]));else return JSON.parse(localStorage.getItem(k)||"null")}catch(e){}return null}
function next9(u){var f=lsnFlat(u),p=last9(u),i=-1,j;if(p)f.forEach(function(x,n){if(MODS[x.m]===p[0]&&x.l===p[1])i=n});if(i>-1)for(j=i;j<f.length;j++)if(!LRD[lkey(u,f[j].m,f[j].l)])return f[j];return lsnNext(u)}
/* two buttons at the top: go on, or start again from the first lesson */
function btns9(w,go){var bs=w.querySelector(".ln-btns"),rows=w.querySelectorAll(".ln-t"),nx=next9(S.lu),rd=w.querySelector(".ln-t.rd")||last9(S.lu);if(!bs||!go||!rows.length)return;
 if(nx){go.onclick=function(){openLsn(S.lu,nx.m,nx.l)};go.textContent=rd?"Continue where you left off":"Start the first lesson";var n=document.createElement("p");n.className="nt9";n.innerHTML="Next: <b>"+h(nx.l)+"</b>, "+h(MODS[nx.m]);bs.parentNode.appendChild(n)}
 var b=document.createElement("div");b.className="ln-btn";b.textContent=rd?"Start from the beginning":"Choose a lesson";
 b.onclick=rd?function(){var o=order9(w)[0],t=o&&o.querySelector(".ln-t");if(t)t.click()}:function(){var t=document.querySelector("#left .tb9");if(t)$("left").scrollTo({top:t.offsetTop-10,behavior:"smooth"})};bs.appendChild(b)}
function pick9q(){var q=$("lsq"),v=q.value;q.value="";pick9(MOD9[S.lu]);q.value=v}
function name9(s){return s.querySelector("h2").textContent}
function order9(w){return [].slice.call(w.querySelectorAll("#lsn-body>.ln-mod")).map(function(s,i){var k=ORD9.indexOf(name9(s));return {s:s,k:k<0?50+i:k}}).sort(function(a,b){return a.k-b.k}).map(function(x){return x.s})}
document.addEventListener("scroll",function(e){if(S.v!=="lsn"||e.target.id!=="left")return;var b=e.target.querySelector(".tb9");if(b)b.classList.toggle("stk9",getComputedStyle(b).position==="sticky"&&b.getBoundingClientRect().top<=e.target.getBoundingClientRect().top+1)},true);
/* one module at a time: the text and the logic of the list are untouched, we only choose which part is shown */
function tabs9(w){var b=$("lsn-body"),sr=w.querySelector(".ln-sr"),ms=order9(w);if(!b||!sr||!ms.length)return;
 var bar=document.createElement("div"),tl=document.createElement("div");bar.className="tb9";tl.className="tbl9";tl.setAttribute("role","tablist");tl.setAttribute("aria-label","Modules");
 ms.forEach(function(s){var t=document.createElement("button"),n=name9(s);t.type="button";t.setAttribute("role","tab");t.dataset.n=n;t.innerHTML=h(n)+"<span>"+s.querySelectorAll(".ln-t").length+"</span>";t.onclick=function(){pick9(n,1)};tl.appendChild(t)});
 tl.appendChild(document.createElement("i"));tl.onkeydown=function(e){var d=e.key==="ArrowRight"?1:e.key==="ArrowLeft"?-1:0;if(!d)return;var a=[].slice.call(tl.querySelectorAll("button")),t=a[(a.indexOf(document.activeElement)+d+a.length)%a.length];e.preventDefault();t.focus();t.click()};
 sr.parentNode.insertBefore(bar,sr);bar.appendChild(tl);bar.appendChild(sr);
 var nx=next9(S.lu),names=ms.map(name9),c=MOD9[S.lu];if(names.indexOf(c)<0)c=nx&&names.indexOf(MODS[nx.m])>-1?MODS[nx.m]:names[0];pick9(c)}
function pick9(n,go){var b=$("lsn-body"),q=$("lsq"),L=$("left"),tl=L.querySelector(".tbl9");if(!b||!tl)return;
 if(q&&q.value){q.value="";lsnSearch("")}
 var a=[].slice.call(tl.querySelectorAll("button")),was=a.map(function(t){return t.dataset.n}).indexOf(MOD9[S.lu]),now=a.map(function(t){return t.dataset.n}).indexOf(n);MOD9[S.lu]=n;
 a.forEach(function(t,i){t.setAttribute("aria-selected",i===now);t.tabIndex=i===now?0:-1});
 b.classList.add("tabs9");b.classList.remove("mv9");b.style.setProperty("--dx",(now<was?-28:28)+"px");
 [].forEach.call(b.querySelectorAll(".ln-mod"),function(s){var on=name9(s)===n;s.classList.toggle("on9",on);if(on)[].forEach.call(s.querySelectorAll(".ln-t"),function(t,i){t.style.setProperty("--i",i)})});
 if(go){void b.offsetWidth;b.classList.add("mv9");var bar=tl.parentNode,y=b.offsetTop-bar.offsetHeight-8;if(L.scrollTop>y&&getComputedStyle(bar).position==="sticky")L.scrollTo({top:y,behavior:"smooth"})}
 line9();if(go&&tl.scrollWidth>tl.clientWidth)tl.scrollTo({left:a[now].offsetLeft-40,behavior:"smooth"})}
function line9(){var tl=document.querySelector("#left .tbl9");if(!tl)return;var i=tl.querySelector("i"),t=tl.querySelector("[aria-selected=true]");i.style.opacity=t?1:0;if(t)i.style.transform="translateX("+t.offsetLeft+"px) scaleX("+t.offsetWidth/100+")"}
window.addEventListener("resize",line9);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(line9);
var READ9=null,_lmS9=lsnMark;lsnMark=function(u,m,l){READ9=u+"|"+m+"|"+l;var L=$("left"),y=L?L.scrollTop:0;_lmS9.apply(this,arguments);if(S.v==="lsn"&&S.lk&&L)L.scrollTop=y};
function shade9(){var L=$("left"),e=L&&L.querySelector(".ln-hero,.lh9");if(e&&S.v==="lsn")L.style.setProperty("--hh9",e.offsetHeight+90+"px")}
window.addEventListener("resize",shade9);
/* the same rows and buttons can now be reached with the keyboard */
function keys9(w){[].forEach.call(w.querySelectorAll(".ln-t,.ln-btn,.la-pn>div,.la-toc a,.la-bc a"),function(e){if(e.style.pointerEvents==="none")return;e.tabIndex=0;e.setAttribute("role","button")})}
document.addEventListener("keydown",function(e){if(S.v!=="lsn"||(e.key!=="Enter"&&e.key!==" "))return;var t=e.target;if(t&&t.matches&&t.matches("#left .ln-t,#left .ln-btn,#left .la-pn>div,#left .la-toc a,#left .la-bc a")){e.preventDefault();t.click()}});
var _rlpS9=renderLessonPage;renderLessonPage=function(){var r=_rlpS9.apply(this,arguments);try{look9()}catch(e){console.error(e)}return r};
var _lsS9=lsnSearch;lsnSearch=function(){var r=_lsS9.apply(this,arguments);var b=$("lsn-body"),tl=document.querySelector("#left .tbl9");if(b){keys9(b);if(tl){if($("lsq").value.trim().length<2)pick9q();else{b.classList.remove("tabs9","mv9");[].forEach.call(tl.querySelectorAll("button"),function(t){t.setAttribute("aria-selected",false)});line9()}}}return r};
var _rnS9=render;render=function(){var r=_rnS9.apply(this,arguments);if(S.v!=="lsn")LAST9P=null;return r};
