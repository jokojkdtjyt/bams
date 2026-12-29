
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
var LAB9={url:"https://jokojkdtjyt.github.io/bams-anatomy-lab/?lesson=",of:{"liver and bile ducts":"liver","the oral cavity":"oral-cavity","small intestine":"small-intestine"}};
function lab9(m,l){return MODS[m]==="Anatomy"&&LAB9.of[String(l||"").trim().toLowerCase()]||null}
function labBtn9(){var lk=S.lk,id=lk&&lab9(lk.m,lk.l),art=document.querySelector("#left .la-b");if(!id||!art||art.querySelector(".lab9"))return;
 var a=document.createElement("a");a.className="lab9";a.href=LAB9.url+id;a.target="_blank";a.rel="noopener";a.innerHTML="<b>Open in 3D</b><span>Turn the model, name each part and practise</span>";
 var at=art.querySelector(".la-lead");if(at)at.parentNode.insertBefore(a,at.nextSibling);else{var h1=art.querySelector("h1");h1.parentNode.insertBefore(a,h1.nextSibling)}}
(function(){var st=document.createElement("style");st.textContent=
".lab9{position:relative;display:flex;align-items:center;gap:10px 22px;flex-wrap:wrap;margin:22px 0 30px;text-decoration:none!important;color:var(--sub);font-size:17px;line-height:1.5}"+
".lab9 b{display:inline-flex;align-items:center;min-height:54px;padding:0 30px;border-radius:999px;background:#1d7a57;color:#fff;font-size:18px;font-weight:500;transition:background-color .3s cubic-bezier(.2,.7,.2,1)}"+
".lab9:hover b{background:#166346}.lab9:focus-visible{outline:3px solid #1d7a57;outline-offset:6px;border-radius:30px}.lab9 span{flex:1 1 220px;color:var(--sub)}"+
"@media (max-width:640px){.lab9 b{width:100%;justify-content:center}}@media (prefers-reduced-motion:reduce){.lab9 b{transition:none}}";document.head.appendChild(st)})();
var _rlpL9=renderLessonPage;renderLessonPage=function(){var r=_rlpL9.apply(this,arguments);try{labBtn9()}catch(e){console.error(e)}return r};
