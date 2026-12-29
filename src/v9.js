
/* ===== v9: explanations under the options, key words, hint, exam marks, folding lessons and list ===== */
(function(){var st=document.createElement("style");st.textContent=
"#mid .mact .btn[onclick='openExp()']{display:none}body.v-block #mid{right:0!important}body.v-block.exp-open #mid{transform:none!important;opacity:1!important}body.v-block #main>#exp{display:none}"+
"#mid>#exp{display:block;position:static!important;transform:none!important;width:auto!important;max-width:860px;margin:6px auto 0;border:0!important;box-shadow:none!important;background:transparent!important;overflow:visible!important;padding:0}"+
"#mid>#exp .ev{padding-left:0;padding-right:0;overflow:visible;height:auto}#mid>#exp .et{position:static;background:transparent;padding-left:0}#mid>#exp .et .hb{display:none}"+
".why9{margin:-4px 0 12px;padding:12px 16px;border-left:3px solid var(--line2);background:var(--white);border-radius:0 10px 10px 0;font-size:16px;line-height:1.55;overflow:hidden}"+
".why9.ok{border-left-color:var(--ok)}.why9.no{border-left-color:var(--bad)}.why9 b.h9{display:block;margin-bottom:4px}.why9.in{animation:why9 .4s ease both}@keyframes why9{from{max-height:0;opacity:0;padding-top:0;padding-bottom:0}to{max-height:700px;opacity:1}}"+
".qt9{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 12px}.qt9 button{font:inherit;font-size:14px;border:var(--hair) solid var(--line2);background:var(--white);color:var(--med);border-radius:18px;padding:7px 14px;cursor:pointer}.qt9 button[aria-pressed=true]{border-color:var(--p500);color:var(--p550)}"+
".kw9{background:none;color:inherit;text-decoration:underline;text-decoration-color:#e0a100;text-decoration-thickness:3px;text-underline-offset:4px}"+
".hint9{background:var(--white);border:var(--hair) solid var(--line);border-radius:12px;padding:14px 16px;margin:0 0 12px;line-height:1.55}.hint9 .ps9{margin-top:12px;border-top:var(--hair) solid var(--line);padding-top:12px}.hint9 .bl9{filter:blur(5px);user-select:none;color:var(--sub)}.hint9 .ln-btn{margin-top:10px;display:inline-block}.hint9 small{color:var(--sub)}"+
"#side9{display:none}@media (min-width:756px){body.v-block #side9{display:block;position:fixed;bottom:14px;left:14px;z-index:40;font:inherit;font-size:13px;border:var(--hair) solid var(--line2);background:var(--white);color:var(--med);border-radius:18px;padding:8px 14px;cursor:pointer}body.v-block.noside9 #left{display:none}body.v-block.noside9 #mid{left:0!important}}"+
".cont9{background:var(--white);border:var(--hair) solid var(--line);border-radius:14px;padding:18px 20px;margin:14px auto;width:calc(100% - 48px);max-width:1100px;box-sizing:border-box;display:flex;gap:18px;align-items:center;cursor:pointer}.cont9 .t{flex:1;min-width:0}.cont9 b{display:block;font-size:18px}.cont9 small{color:var(--sub)}.cont9 .pb{margin-top:10px}.cont9 .ln-btn{flex:none}"+
".la-b h2.fold9{cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:12px}.la-b h2.fold9:after{content:'+';color:var(--sub);font-weight:normal}.la-b h2.fold9.open9:after{content:'\\2212'}.sec9{display:none}.sec9.open9{display:block}"+
".ex9{display:inline-block;margin-left:8px;font-size:12px;font-weight:bold;color:#7a4f00;background:#ffedb8;border-radius:10px;padding:2px 9px;cursor:pointer;vertical-align:middle}.exb9{background:rgba(224,161,0,.14);border-radius:6px}@media (prefers-reduced-motion:reduce){.why9.in{animation:none}}";
document.head.appendChild(st)})();

function row9(d){var m=d&&d[9];if(!m||!m.id)return null;return DB.questions.filter(function(r){return r.id===m.id})[0]||null}
function xtra9(d){var r=row9(d);return (r&&r.extra)||{}}

/* ---------- explanations slide down under each option ---------- */
var EXP9=$("exp"),HOME9=EXP9.parentNode,SEEN9={};
function dock9(){
 if(S.tab!=="Notes")S.tab="Explanation";
 if(S.v!=="block"||S.done)return;var c=cur();if(!c)return;var M=$("mid"),d=c.d,k=key(c.s,c.q),done=isDone(k);
 if(!done&&!(S.tab==="Notes"&&document.body.classList.contains("exp-open")))return;
 if(EXP9.parentNode!==M)M.insertBefore(EXP9,M.querySelector(":scope > .kh")||M.querySelector(":scope > .mact"));
 EXP9.classList.toggle("notes9",S.tab==="Notes");
 if(!done)return;
 var opts=M.querySelectorAll(".opt"),cc=cor(d),sel=selOf(A(k)),ev=EXP9.querySelector(".ev");
 if(opts.length&&!M.querySelector(".why9")){
  var fresh=!SEEN9[k];SEEN9[k]=1;var main=cc[0];
  [].forEach.call(opts,function(o,i){var isC=cc.indexOf(i)>-1,note=(d[4]&&d[4][i])||"",html="";
   if(i===main)html='<b class="h9">Why this is the answer</b>'+(d[3]||"No explanation was provided for this question.")+(note?"<div>"+note+"</div>":"")+(d[5]?'<div class="tk9"><b>Key takeaway</b> '+d[5]+"</div>":"");else if(note)html=note;
   if(!html)return;var w=document.createElement("div");w.className="why9"+(isC?" ok":sel.indexOf(i)>-1?" no":"")+(fresh?" in":"");w.setAttribute("data-o",LET[i]);w.innerHTML=html;o.parentNode.insertBefore(w,o.nextSibling)})}
 if(ev&&S.tab==="Explanation"&&opts.length){[].forEach.call(ev.querySelectorAll(".card"),function(card){var sh=card.querySelector(".sh"),t=sh?sh.textContent:"";if(/^(Why you were right|Why the answer is|Partly right|Why not the others)/.test(t))card.style.display="none"})}
}
var _rm9x=renderMid;renderMid=function(){if(EXP9.parentNode!==HOME9)HOME9.appendChild(EXP9);var r=_rm9x.apply(this,arguments);try{dock9();tools9()}catch(e){console.error(e)}return r};
var _re9x=renderExp;renderExp=function(){var r=_re9x.apply(this,arguments);try{if(S.v!=="block"||S.done){if(EXP9.parentNode!==HOME9)HOME9.appendChild(EXP9)}else dock9()}catch(e){console.error(e)}return r};
var _ce9=closeExp;closeExp=function(){_ce9();var c=cur();if(c&&!isDone(key(c.s,c.q))&&EXP9.parentNode!==HOME9)HOME9.appendChild(EXP9)};
/* the lesson PDF button sits under the option it explains */
function moveChips9(){var M=$("mid"),main=M.querySelector(".why9.ok");if(!main)return;var found=[].slice.call(EXP9.querySelectorAll(".card .s8i"));if(!found.length)return;
 [].forEach.call(M.querySelectorAll(".why9 .s8i"),function(x){x.remove()});
 found.forEach(function(x){var q=x.closest(".q"),t=q&&q.querySelector("b"),w=t&&M.querySelector('.why9[data-o="'+t.textContent.trim().charAt(0)+'"]');(w||main).appendChild(x)})}
new MutationObserver(function(){if(EXP9.parentNode!==HOME9&&EXP9.querySelector(".card .s8i"))moveChips9()}).observe(EXP9,{childList:true,subtree:true});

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

/* ---------- question list can be folded away ---------- */
(function(){var b=document.createElement("button");b.id="side9";b.type="button";var set=function(off){document.body.classList.toggle("noside9",off);b.textContent=off?"Show questions":"Hide questions";b.setAttribute("aria-expanded",!off)};
 var off=false;try{off=localStorage.getItem("bams_noside")==="1"}catch(e){}set(off);
 b.onclick=function(){off=!off;set(off);try{localStorage.setItem("bams_noside",off?"1":"0")}catch(e){}};document.body.appendChild(b)})();

/* ---------- home: continue where you stopped ---------- */
function cont9(){var l=S.last,el=$("home");if(!l||!el||el.querySelector(".cont9")||S.hp===1||typeof l.b!=="number"||!Q[l.b])return;
 var t=0,a=0;Q[l.b].forEach(function(d,q){if((l.m!=null&&modOf(d)!==l.m)||(l.l!=null&&lessonOf(l.b,q)!==l.l))return;t++;if(S.ans[key(l.b,q)]!==undefined)a++});if(!t||a>=t)return;
 var name=l.l!=null?l.l:l.m!=null?MODS[l.m]:SUBJ[l.b][1];
 el.insertAdjacentHTML("afterbegin",'<div class="cont9" role="button" tabindex="0" onclick="resume()" onkeydown="if(event.key===\'Enter\')resume()"><div class="t"><small>Continue where you stopped</small><b>'+h(name)+'</b><small>'+a+' of '+t+' answered</small><div class="pb"><i style="width:'+a/t*100+'%"></i></div></div><div class="ln-btn pri">Continue</div></div>')}
var _rh9x=renderHome;renderHome=function(){var r=_rh9x.apply(this,arguments);try{cont9()}catch(e){console.error(e)}return r};

/* ---------- lessons: sections open on click, and "in the exam" marks ---------- */
var OP9={};
function fold9(){var art=document.querySelector("#left .la-b");if(!art)return;var u=S.lu,lk=S.lk;if(!lk)return;var base=u+"|"+lk.m+"|"+lk.l;
 [].forEach.call(art.querySelectorAll(":scope > h2[id^='lsn-s']"),function(h2){if(h2.classList.contains("fold9"))return;
  var box=document.createElement("div");box.className="sec9";var n=h2.nextSibling;while(n&&!(n.nodeType===1&&(n.tagName==="H2"||n.classList.contains("la-done")||n.classList.contains("la-pn")))){var nx=n.nextSibling;box.appendChild(n);n=nx}
  h2.parentNode.insertBefore(box,h2.nextSibling);h2.classList.add("fold9");h2.tabIndex=0;h2.setAttribute("role","button");
  var k=base+"|"+h2.id,open=OP9[k]!==undefined?OP9[k]:/^(Test yourself|Full lesson)$/.test(h2.textContent);
  var set=function(v){OP9[k]=v;h2.classList.toggle("open9",v);box.classList.toggle("open9",v);h2.setAttribute("aria-expanded",v)};set(open);
  h2.set9=set;h2.onclick=function(){set(!OP9[k])};h2.onkeydown=function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();set(!OP9[k])}}});
 exam9(art,u,lk)}
/* a mark shows only where a question has been tied to that exact block of the lesson */
function exam9(art,u,lk){Q[u].forEach(function(d,q){if(modOf(d)!==lk.m||lessonOf(u,q)!==lk.l)return;var r=row9(d),b=r&&r.extra&&r.extra.block;if(!r||!b||!r.exam_source||!/^[\w-]+$/.test(b))return;
 var el=art.querySelector('[data-block-id="'+b+'"]');if(!el||el.querySelector('.ex9'))return;el.classList.add("exb9");
 var tag=document.createElement("span");tag.className="ex9";tag.tabIndex=0;tag.setAttribute("role","button");tag.textContent="In the exam";tag.title=r.exam_source;
 tag.onclick=function(){S.unit=u;S.pm=lk.m;openBlock(u,lk.m,undefined,lk.l);var i=blockQs().map(function(p){return key(p[0],p[1])}).indexOf(key(u,q));if(i>0)pickQ(i)};el.appendChild(tag)})}
var _rlp9x=renderLessonPage;renderLessonPage=function(){var r=_rlp9x.apply(this,arguments);try{fold9()}catch(e){console.error(e)}return r};
var _ls9=lsnScroll;lsnScroll=function(i){var h2=document.getElementById("lsn-s"+i);if(h2&&h2.set9)h2.set9(true);_ls9(i)};

/* ---------- question list: a number map, with the lessons you are weak in ---------- */
(function(){var st=document.createElement("style");st.textContent=
".map9{display:grid;grid-template-columns:repeat(5,1fr);gap:10px;padding:14px}"+
"#left .map9 .qrow{display:flex;align-items:center;justify-content:center;position:relative;width:36px;height:36px;min-height:0;margin:0;padding:0;border:2px solid var(--line2)!important;border-radius:50%!important;background:var(--white);cursor:pointer;justify-self:center}"+
"#left .map9 .qrow .sn,#left .map9 .qrow .dot{display:none}#left .map9 .qrow .n{width:auto;margin:0;padding:0;font-size:14px;font-weight:bold;color:var(--med);background:none}"+
"#left .map9 .qrow.g{background:var(--ok);border-color:var(--ok)!important}#left .map9 .qrow.r{background:var(--bad);border-color:var(--bad)!important}#left .map9 .qrow.p{background:#e0a100;border-color:#e0a100!important}#left .map9 .qrow.b{background:var(--p100);border-color:var(--p500)!important}"+
"#left .map9 .qrow.g .n,#left .map9 .qrow.r .n,#left .map9 .qrow.p .n{color:#fff}#left .map9 .qrow.on{box-shadow:0 0 0 3px var(--white),0 0 0 5px var(--p500)}"+
"#left .map9 .qrow .fl{position:absolute;top:-7px;right:-7px;transform:scale(.7)}"+
".weak9{padding:6px 14px 70px;border-top:var(--hair) solid var(--line)}.weak9 h3{font-size:14px;margin:10px 0 4px;color:var(--sub)}"+
".weak9 button{display:block;width:100%;text-align:left;font:inherit;background:none;border:0;padding:9px 0;cursor:pointer;color:inherit}.weak9 span{display:flex;justify-content:space-between;gap:10px;font-size:14px}"+
".weak9 i{display:block;height:4px;border-radius:2px;background:var(--badbg);margin-top:5px;overflow:hidden}.weak9 i u{display:block;height:100%;background:var(--ok);text-decoration:none}";
document.head.appendChild(st)})();
var GO9=[];
function map9(){
 if(S.v!=="block")return;var L=$("left"),rows=[].slice.call(L.querySelectorAll(":scope > .qrow"));if(!rows.length)return;
 var grid=document.createElement("div");grid.className="map9";L.insertBefore(grid,rows[0]);var list=blockQs();
 rows.forEach(function(r,i){var dot=r.querySelector(".dot");if(dot)["g","r","p","b"].forEach(function(c){if(dot.classList.contains(c))r.classList.add(c)});
  var sn=r.querySelector(".sn");r.title=sn?sn.textContent:"";r.tabIndex=0;r.setAttribute("role","button");r.setAttribute("aria-label","Question "+(i+1)+(r.classList.contains("g")?", correct":r.classList.contains("r")?", wrong":""));
  r.onkeydown=function(e){if(e.key==="Enter")pickQ(i)};grid.appendChild(r)});
 if(S.bm==="test"&&!S.submitted)return;
 var by={},order=[];list.forEach(function(p){var d=Q[p[0]][p[1]],k=key(p[0],p[1]);if(!isDone(k)||A(k)===undefined)return;var l=lessonOf(p[0],p[1]);if(!l||l==="General")return;
  var m=modOf(d),id=p[0]+"|"+m+"|"+l;if(!by[id]){by[id]={s:p[0],m:m,l:l,c:0,n:0};order.push(by[id])}by[id].n++;if(okAns(d,A(k)))by[id].c++});
 if(!order.length)return;order.sort(function(a,b){return a.c/a.n-b.c/b.n||b.n-a.n});GO9=order;
 grid.insertAdjacentHTML("afterend",'<div class="weak9"><h3>Your lessons here, weakest first</h3>'+order.map(function(x,i){return '<button type="button" onclick="var g=GO9['+i+'];openLsn(g.s,g.m,g.l)"><span><b>'+h(x.l)+'</b><em style="font-style:normal">'+x.c+'/'+x.n+'</em></span><i><u style="width:'+x.c/x.n*100+'%"></u></i></button>'}).join("")+'</div>')}
var _rl9x=renderLeft;renderLeft=function(){var r=_rl9x.apply(this,arguments);try{map9()}catch(e){console.error(e)}return r};

/* ---------- calmer question page: separate colours, nothing piled underneath, save beside the clock ---------- */
(function(){var st=document.createElement("style");st.textContent=
"body.v-block #mid{background:#e9efec}#mid .conf{display:none}"+
"#mid .opt{background:var(--white);border:1px solid #cfd9d4}#mid .opt.good{background:var(--okbg);border-color:var(--ok)}#mid .opt.bad{background:var(--badbg);border-color:var(--bad)}#mid .opt.miss{border-color:var(--ok)}#mid .opt.sel{background:var(--p100);border-color:var(--p500)}"+
"#mid .why9{margin:-2px 0 14px 22px;background:#dde6ee;border-left-color:#8aa2b8}#mid .why9.ok{background:#d5ebdc;border-left-color:var(--ok)}#mid .why9.no{background:#f6dcdc;border-left-color:var(--bad)}"+
".tk9{margin-top:10px;padding-top:10px;border-top:1px solid rgba(0,0,0,.12)}"+
"#mid>#exp{display:none}#mid>#exp.notes9{display:block}#mid>#exp .et{display:none}"+
"body.dark9 #mid{background:#0f1413}body.dark9 #mid .opt{border-color:#3a4441}body.dark9 #mid .opt.good{background:var(--okbg);border-color:var(--ok)}body.dark9 #mid .opt.bad{background:var(--badbg);border-color:var(--bad)}body.dark9 #mid .why9{background:#1e2a35}body.dark9 #mid .why9.ok{background:#16311f}body.dark9 #mid .why9.no{background:#361b1b}body.dark9 .tk9{border-top-color:rgba(255,255,255,.15)}"+
"#mid .mt .hb.save9 svg{width:22px;height:22px}#mid .mt .hb.save9.on svg{fill:#e8a800;stroke:#e8a800}";
document.head.appendChild(st)})();
function dark9(){var m=getComputedStyle(document.body).backgroundColor.match(/\d+/g);document.body.classList.toggle("dark9",!!m&&(+m[0]+ +m[1]+ +m[2])<240)}
var MARK9='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12v18l-6-4.5L6 21z"/></svg>';
function head9(){
 if(S.v!=="block"||S.done)return;var c=cur(),M=$("mid"),mt=M.querySelector(".mt");if(!c||!mt)return;dark9();
 var fl=mt.querySelector('.hb[onclick="toggleFlag()"]');if(!fl)return;var k=key(c.s,c.q);
 fl.classList.add("save9");fl.innerHTML=MARK9;fl.title=S.flag[k]?"Saved (F)":"Save this question (F)";fl.setAttribute("role","button");fl.tabIndex=0;fl.setAttribute("aria-pressed",!!S.flag[k]);fl.setAttribute("aria-label","Save this question");
 fl.onkeydown=function(e){if(e.key==="Enter")toggleFlag()};
 var clock=mt.querySelectorAll(".tchip");if(clock.length)mt.insertBefore(fl,clock[clock.length-1].nextSibling);
 var id=c.d[9]&&c.d[9].cloud&&c.d[9].id;
 if(id&&(DB.role==="admin"||DB.role==="editor")&&typeof editQ7==="function"){var e=document.createElement("div");e.className="hb";e.title="Edit this question";e.innerHTML=ic2("note",20);e.innerHTML='<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>';e.onclick=function(){editQ7(id)};mt.insertBefore(e,mt.querySelector(".pn"))}
 var kh=M.querySelector(".kh");if(kh)kh.innerHTML=kh.innerHTML.replace("F flag","F save")}
var _rm9h=renderMid;renderMid=function(){var r=_rm9h.apply(this,arguments);try{head9()}catch(e){console.error(e)}return r};
var _on9=openNotes;openNotes=function(){if(S.tab==="Notes"&&document.body.classList.contains("exp-open")){S.tab="Explanation";closeExp();renderExp();return}_on9()};

/* the home list and block title use the same word as the button */
var _rh9s=renderHome;renderHome=function(){var r=_rh9s.apply(this,arguments);try{[].forEach.call($("home").querySelectorAll("*"),function(e){if(!e.children.length&&e.textContent==="Flagged for review")e.textContent="Saved questions"})}catch(e){}return r};

/* after sign-in, take the login key out of the address bar */
(function(){var n=0,iv=setInterval(function(){if(++n>60)return clearInterval(iv);if(!/access_token=/.test(location.hash))return clearInterval(iv);if(!CLOUD.client)return;
 CLOUD.client.auth.getSession().then(function(r){if(r&&r.data&&r.data.session&&/access_token=/.test(location.hash)){history.replaceState(null,"",location.pathname+location.search);clearInterval(iv)}})},500)})();
