/* ===== v8: Sources - PDF side panel with exact highlight + Studio tools ===== */
var PDFJS8={js:"https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js",worker:"https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js"};
var S8={ann:{},pdf:{},url:{},bytes:0,lib:null,cur:null,zoom:1,obs:null,pages:[],ver:0};
var AS8={docs:null,qid:null,list:[],f:{doc:"",page:"1",text:"",anchor:"correct",ref:"",id:null},msg:"",busy:false,res:null,dmsg:"",dbusy:false};

/* ---------- pdf.js loader ---------- */
function lib8(){if(S8.lib)return S8.lib;S8.lib=new Promise(function(ok,no){
 if(window.pdfjsLib){pdfjsLib.GlobalWorkerOptions.workerSrc=PDFJS8.worker;return ok(pdfjsLib)}
 var s=document.createElement("script");s.src=PDFJS8.js;s.onload=function(){try{pdfjsLib.GlobalWorkerOptions.workerSrc=PDFJS8.worker;ok(pdfjsLib)}catch(e){no(e)}};s.onerror=function(){S8.lib=null;no(new Error("Could not load the PDF reader. Check your connection."))};document.head.appendChild(s)});return S8.lib}
/* downloaded PDFs are remembered on the device, so each file is fetched once per device */
function idb8(){return new Promise(function(ok,no){try{var r=indexedDB.open("bams_pdf",1);r.onupgradeneeded=function(){r.result.createObjectStore("f")};r.onsuccess=function(){ok(r.result)};r.onerror=function(){no(r.error)}}catch(e){no(e)}})}
function cget8(k){return idb8().then(function(db){return new Promise(function(ok){var q=db.transaction("f").objectStore("f").get(k);q.onsuccess=function(){ok(q.result||null)};q.onerror=function(){ok(null)}})}).catch(function(){return null})}
function cput8(k,ab){return idb8().then(function(db){var t=db.transaction("f","readwrite");t.objectStore("f").put(ab,k)}).catch(function(){})}
function pdfOf8(doc){var id=doc.id;if(S8.pdf[id])return S8.pdf[id];var ck=id+"|"+doc.file_path;
 S8.pdf[id]=lib8().then(function(L){return cget8(ck).then(function(hit){if(hit){S8.mode="cached";return L.getDocument({data:new Uint8Array(hit.slice(0))}).promise}
  return store9.get(doc).then(function(r){if(r.error||!r.data)throw new Error("Could not open this PDF"+(r.error&&r.error.message?": "+r.error.message:""));S8.mode="downloaded";return r.data.arrayBuffer().then(function(ab){cput8(ck,ab.slice(0));return L.getDocument({data:new Uint8Array(ab)}).promise})})})}).catch(function(e){delete S8.pdf[id];throw e});
 return S8.pdf[id]}
/* ---------- text locator (finds a passage inside a PDF page, returns normalized rects) ---------- */
function nz8(s){return String(s).normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9\u0370-\u03ff\u0400-\u04ff\u0600-\u06ff]/g,"")}
var CV8=null;function cw8(str,n){/* fraction of the text width covered by the first n chars, measured with a similar font */if(n<=0)return 0;if(n>=str.length)return 1;try{CV8=CV8||document.createElement('canvas').getContext('2d');CV8.font='100px Helvetica, Arial, sans-serif';var t=CV8.measureText(str).width;if(t>0)return CV8.measureText(str.slice(0,n)).width/t}catch(e){}return n/str.length}
function locate8(pdf,pageNo,text){var q=nz8(text);if(q.length<8)return Promise.resolve({ok:false,why:"The passage is too short to locate reliably (use at least 8 letters)."});
 return pdf.getPage(pageNo).then(function(pg){var vp=pg.getViewport({scale:1});return pg.getTextContent().then(function(tc){
  var big="",map=[];tc.items.forEach(function(it,i){if(!it.str)return;for(var c=0;c<it.str.length;c++){var n=nz8(it.str.charAt(c));for(var k=0;k<n.length;k++){big+=n.charAt(k);map.push([i,c])}}});
  if(!big.length)return {ok:false,why:"This page has no selectable text (scanned page). It needs OCR, so it was kept for manual review.",scan:true};
  var idx=big.indexOf(q);if(idx<0)return {ok:false,why:"The passage was not found on page "+pageNo+"."};
  var multi=big.indexOf(q,idx+1)>-1,by={};
  for(var j=idx;j<idx+q.length;j++){var m=map[j],o=by[m[0]];if(!o)by[m[0]]={a:m[1],b:m[1]};else{o.a=Math.min(o.a,m[1]);o.b=Math.max(o.b,m[1])}}
  var rs=[];Object.keys(by).forEach(function(i){var it=tc.items[i],o=by[i],tx=it.transform,len=it.str.length,w=it.width||0,hh=it.height||Math.hypot(tx[2],tx[3])||10;
   var fa=cw8(it.str,o.a),fb=cw8(it.str,o.b+1),x0=tx[4]+w*fa,x1=tx[4]+w*fb,r=vp.convertToViewportRectangle([x0,tx[5]-.2*hh,x1,tx[5]+.85*hh]);
   rs.push({x:Math.min(r[0],r[2]),y:Math.min(r[1],r[3]),x2:Math.max(r[0],r[2]),y2:Math.max(r[1],r[3])})});
  rs.sort(function(a,b){return a.y-b.y||a.x-b.x});var mg=[];
  rs.forEach(function(r){var l=mg[mg.length-1];if(l&&Math.abs((l.y+l.y2)/2-(r.y+r.y2)/2)<(l.y2-l.y)*.6&&r.x-l.x2<12){l.x=Math.min(l.x,r.x);l.x2=Math.max(l.x2,r.x2);l.y=Math.min(l.y,r.y);l.y2=Math.max(l.y2,r.y2)}else mg.push({x:r.x,y:r.y,x2:r.x2,y2:r.y2})});
  var W=vp.width,H=vp.height,f=function(v){return Math.round(v*10000)/10000};
  return {ok:true,multi:multi,rects:mg.map(function(r){var x=Math.max(0,r.x-1.5),y=Math.max(0,r.y-1),x2=Math.min(W,r.x2+1.5),y2=Math.min(H,r.y2+1);return {x:f(x/W),y:f(y/H),w:f((x2-x)/W),h:f((y2-y)/H)}})}})})}
function locateAny8(pdf,pageNo,text){return locate8(pdf,pageNo,text).then(function(r){if(r.ok||r.scan)return r;
 var n=pdf.numPages,p=1,tried=0;function nxt(){if(p>n)return Promise.resolve(r);var cp=p++;if(cp===pageNo)return nxt();return locate8(pdf,cp,text).then(function(x){if(x.ok){x.page=cp;x.moved=true;return x}return nxt()})}return nxt()})}

/* ---------- the right-hand panel ---------- */
function panel8(){var p=$("pdfp");if(p)return p;p=document.createElement("div");p.id="pdfp";p.className="gone";
 p.innerHTML='<div class="ph8"><div class="t8"><b id="pt8"></b><span id="ps8"></span></div><div class="c8"><span class="pb8" onclick="pg8(-1)" title="Previous page">\u2039</span><span id="pn8" class="pn8"></span><span class="pb8" onclick="pg8(1)" title="Next page">\u203a</span><span class="pb8" onclick="zm8(-.2)" title="Zoom out">\u2212</span><span class="pb8" onclick="zm8(.2)" title="Zoom in">+</span><span class="pb8 x8" onclick="close8()" title="Close">\u00d7</span></div></div><div id="pb8"></div>';
 document.body.appendChild(p);$("pb8").addEventListener("scroll",pgInd8);return p}
function close8(){var p=$("pdfp");if(p)p.className="gone";document.body.classList.remove("pdf-open");S8.qk="";if(S8.obs){S8.obs.disconnect();S8.obs=null}S8.cur=null;S8.ver++;var b=$("pb8");if(b)b.innerHTML=""}
function srcLabel8(a){return a.anchor==="correct"||!a.anchor?"Correct answer":"Option "+a.anchor}
function openSrc8(qid,aid){var a=((S8.ann[qid]||[]).filter(function(x){return x.id===aid})[0]);if(a)show8(a)}
function show8(a,keep){var doc=a.documents||{};panel8();S8.ver++;var ver=S8.ver;S8.cur=a;S8.base=a;S8.zoom=1;S8.qk=(S.v==="block"&&a.question_id)?qk8():"";
 var ad=$("admin"),inAd=ad&&!ad.classList.contains("gone");$("pdfp").style.zIndex=inAd?"170":"";$("pdfp").className="";if(!inAd)document.body.classList.add("pdf-open");$("pt8").textContent=doc.title||"Document";
 $("ps8").textContent=srcLabel8(a)+" \u00b7 page "+a.page+(a.status==="review"?" \u00b7 highlight needs review":"");$("pn8").textContent="";
 var b=$("pb8");b.innerHTML='<div class="ms8">Opening the document...</div>';
 pdfOf8(doc).then(function(pdf){if(ver!==S8.ver)return;build8(pdf,a,ver)}).catch(function(e){if(ver!==S8.ver)return;b.innerHTML='<div class="ms8 er8">'+h(e.message||"Could not open the document")+'<br><span class="sub">Check your connection and try again.</span></div>'})}
function build8(pdf,a,ver,ratio){var b=$("pb8"),n=pdf.numPages,tp=Math.min(Math.max(a.page|0,1),n),cw=Math.max(240,b.clientWidth-20);b.innerHTML="";if(S8.obs)S8.obs.disconnect();
 var sizes=[],jobs=[],need=tp===1?[1]:[1,tp];need.forEach(function(i){jobs.push(pdf.getPage(i).then(function(pg){var v=pg.getViewport({scale:1});sizes[i]={w:v.width,h:v.height,pg:pg}}))});
 Promise.all(jobs).then(function(){if(ver!==S8.ver)return;var f=sizes[1]||sizes[tp];S8.pages=[];var frag=document.createDocumentFragment();
  S8.obs=new IntersectionObserver(function(es){es.forEach(function(en){var el=en.target,pn=+el.dataset.n;if(en.isIntersecting)render8(pdf,el,pn,sizes,cw,ver);else unrender8(el)})},{root:b,rootMargin:"700px 0px"});
  for(var p=1;p<=n;p++){var s=sizes[p]||f,sc=cw*S8.zoom/s.w,el=document.createElement("div");el.className="pg8";el.dataset.n=p;el.style.width=(s.w*sc)+"px";el.style.height=(s.h*sc)+"px";
   if(p===a.page&&a.rects&&a.rects.length&&a.status==="ok")a.rects.forEach(function(r){var d=document.createElement("div");d.className="hl8";d.style.cssText="left:"+r.x*100+"%;top:"+r.y*100+"%;width:"+r.w*100+"%;height:"+r.h*100+"%";el.appendChild(d)});
   frag.appendChild(el);S8.pages[p]=el}
  b.appendChild(frag);for(var q=1;q<=n;q++)S8.obs.observe(S8.pages[q]);
  var te=S8.pages[tp],off=0;if(a.rects&&a.rects.length&&a.status==="ok")off=Math.max(0,a.rects[0].y*te.offsetHeight-90);if(ratio!=null)b.scrollTop=ratio*b.scrollHeight;else b.scrollTop=te.offsetTop-b.offsetTop+off-(off?0:6);
  S8.n=n;pgInd8();
  if(ratio==null&&(a.status!=="ok"||!a.rects||!a.rects.length)){var m=document.createElement("div");m.className="note8";m.textContent="The exact passage is not highlighted here (it is waiting for review). It is on page "+a.page+".";b.parentNode.insertBefore(m,b);setTimeout(function(){if(m.parentNode)m.parentNode.removeChild(m)},6000)}})
 .catch(function(e){b.innerHTML='<div class="ms8 er8">'+h(e.message||"Could not display the document")+'</div>'})}
function render8(pdf,el,pn,sizes,cw,ver){if(el.dataset.r==="1")return;el.dataset.r="1";
 var gp=sizes[pn]&&sizes[pn].pg?Promise.resolve(sizes[pn].pg):pdf.getPage(pn);
 gp.then(function(pg){if(ver!==S8.ver||el.dataset.r!=="1")return;var v1=pg.getViewport({scale:1});sizes[pn]={w:v1.width,h:v1.height,pg:pg};var sc=cw*S8.zoom/v1.width,nh=v1.height*sc,oh=el.offsetHeight,b=$("pb8");
  if(Math.abs(nh-oh)>2){el.style.height=nh+"px";el.style.width=(v1.width*sc)+"px";if(b&&el.offsetTop-b.offsetTop+oh<=b.scrollTop)b.scrollTop+=nh-oh}
  var dpr=Math.min(window.devicePixelRatio||1,2),vp=pg.getViewport({scale:sc*dpr}),cv=document.createElement("canvas");cv.width=Math.floor(vp.width);cv.height=Math.floor(vp.height);cv.style.cssText="width:100%;height:100%;display:block";
  el.insertBefore(cv,el.firstChild);pg.render({canvasContext:cv.getContext("2d"),viewport:vp}).promise.catch(function(){})}).catch(function(){el.dataset.r=""})}
function unrender8(el){if(el.dataset.r!=="1")return;el.dataset.r="";var c=el.querySelector("canvas");if(c){c.width=0;c.height=0;c.remove()}}
function pgInd8(){var b=$("pb8");if(!b||!S8.pages.length)return;var t=b.scrollTop+b.clientHeight/3,cp=1;for(var i=1;i<S8.pages.length;i++){if(S8.pages[i].offsetTop-b.offsetTop<=t)cp=i;else break}S8.pg=cp;var e=$("pn8");if(e)e.textContent=cp+" / "+(S8.n||"")}
function pg8(d){var b=$("pb8"),t=Math.min(Math.max((S8.pg||1)+d,1),S8.n||1),el=S8.pages[t];if(el)b.scrollTop=el.offsetTop-b.offsetTop-4}
function zm8(d){if(!S8.cur)return;var b=$("pb8"),r=b.scrollHeight?b.scrollTop/b.scrollHeight:0,a=S8.base;S8.zoom=Math.min(2.4,Math.max(.6,S8.zoom+d));S8.ver++;var ver=S8.ver;pdfOf8(a.documents||{}).then(function(pdf){if(ver!==S8.ver)return;build8(pdf,a,ver,r)}).catch(function(){})}
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&S8.cur)close8()});

/* ---------- student side: Sources card under the explanation ---------- */
function annLoad8(qid){if(S8.ann[qid])return Promise.resolve(S8.ann[qid]);
 return cl().from("annotations").select("*,documents(id,code,title,file_path,page_count,faculty,archived)").eq("question_id",qid).order("position").order("created_at").then(function(r){S8.ann[qid]=((r&&r.data)||[]).filter(function(a){var d=a.documents||{},f=d.faculty;if(d.archived&&!isAdm())return false;return !f||isAdm()||f===PF.fac});return S8.ann[qid]},function(){return []})}
function srcHtml8(list){return '<div class="sh"><span>Show in the lesson PDF</span></div><div class="body"><div class="s8l">'+list.map(function(a){var d=a.documents||{};return '<div class="s8c" onclick="openSrc8(\''+a.question_id+'\',\''+a.id+'\')"><span class="s8a">'+h(srcLabel8(a))+'</span><b>'+h(d.title||"Document")+'</b><span class="s8p">page '+a.page+(a.status==="review"?" \u00b7 needs review":"")+'</span>'+(a.lesson_ref?'<span class="s8r">'+h(a.lesson_ref)+'</span>':'')+'<span class="s8o">Show \u203a</span></div>'}).join("")+'</div></div>'}
function chip8(a){var l=(a.lesson_ref||"").split(":").pop().trim();return '<span class="s8b'+(a.status==="review"?" rv":"")+'" onclick="openSrc8(\''+a.question_id+'\',\''+a.id+'\')">'+(a.status==="review"?"Needs review \u00b7 ":"Show in PDF \u00b7 ")+'p.'+a.page+(l?' \u00b7 '+h(l):'')+'</span>'}
function src8(){if(!CLOUD.on||!cl()||S.v!=="block"||S.tab!=="Explanation")return;var c=cur();if(!c||!c.d[9]||!c.d[9].cloud||!c.d[9].id)return;var ev=$("exp").querySelector(".ev");if(!ev||!ev.querySelector(".card"))return;
 var l=ev.querySelector(".lsl");if(l)l.remove();var qid=c.d[9].id;
 var put=function(list){if(!list||!list.length)return;var cc=cur();if(!cc||!cc.d[9]||cc.d[9].id!==qid)return;var e2=$("exp").querySelector(".ev");if(!e2||e2.querySelector(".s8i,.src8"))return;
  var by={};list.forEach(function(a){(by[a.anchor||"correct"]=by[a.anchor||"correct"]||[]).push(a)});var left=[];
  Object.keys(by).forEach(function(k){var box=null,hit=null;
   if(k==="correct"){hit=e2.querySelector(".card .body")}
   else{e2.querySelectorAll(".q").forEach(function(q){var b=q.querySelector("b");if(b&&b.textContent.trim().charAt(0)===k)hit=q})}
   if(!hit){by[k].forEach(function(a){left.push(a)});return}
   box=document.createElement("div");box.className="s8i";box.innerHTML=by[k].map(chip8).join("");hit.appendChild(box)});
  if(left.length){var d=document.createElement("div");d.className="card src8";d.innerHTML='<div class="sh"><span>Show in the lesson PDF</span></div><div class="body"><div class="s8i">'+left.map(function(a){return '<span class="s8a2">'+h(srcLabel8(a))+'</span>'+chip8(a)}).join("")+'</div></div>';e2.querySelector(".card").parentNode.insertBefore(d,e2.querySelector(".card").nextSibling)}};
 if(S8.ann[qid])put(S8.ann[qid]);else annLoad8(qid).then(put)}
var _re8=renderExp;renderExp=function(){_re8();try{if(S8.cur&&S8.qk&&(S.v!=="block"||qk8()!==S8.qk))close8();src8()}catch(e){}};
function qk8(){var c=cur();return c&&c.d&&c.d[9]?c.d[9].id:""}
var _rn8=render;render=function(){if(S8.cur&&S.v!=="block")close8();return _rn8.apply(this,arguments)};

/* ---------- explanations for each wrong option come from option_notes ---------- */
var _ac8=applyCustom;applyCustom=function(){_ac8();try{var by={};DB.questions.forEach(function(r){by[r.id]=r});Q.forEach(function(u){u.forEach(function(d){var m=d[9];if(!m||!m.cloud)return;var r=by[m.id],n=r&&r.option_notes;if(n&&n.length&&d[1])d[4]=d[1].map(function(_,i){return n[i]?h(n[i]):""})})})}catch(e){}};

/* ---------- Studio: Documents tab ---------- */
function loadDocs8(cb){if(!cl())return;cl().from("documents").select("*").order("created_at",{ascending:false}).then(function(r){AS8.docs=(r&&r.data)||[];if(cb)cb();else if(AD.tab==="docs"||AS.ed)renderAdmin()})}
function docsTab(){var ds=AS8.docs;if(ds===null){loadDocs8();return '<div class="adc"><p class="sub">Loading...</p></div>'}
 var o='<div class="adc ed7"><h3>Upload a PDF</h3><p class="sub">Course PDFs are stored privately. Only signed-in students can open them, and only through the viewer.</p>'+
 '<label>1. Faculty / state (who should see this PDF)</label><select id="d8-fac">'+facOpts8("")+'</select><label>2. Year</label><select id="d8-yr" onchange="d8y()"><option value="">Choose a year</option>'+yrs9().map(function(y){return '<option value="'+y.id+'">'+h(y.name)+'</option>'}).join("")+'</select><label>3. Unit</label><select id="d8-unit" onchange="d8u()"><option value="">Choose a year first</option></select><label>4. Module</label><select id="d8-mod" onchange="d8mod()"><option value="">Choose a unit first</option></select><label>5. Lesson</label><select id="d8-les"><option value="">Choose a module first</option></select><label>Short code (letters, numbers, dash)</label><input id="d8-code" placeholder="anat-heart-2024"><label>Title shown to students</label><input id="d8-title" placeholder="Cardiac anatomy lecture"><label>PDF file (max 50 MB)</label><input id="d8-file" type="file" accept="application/pdf">'+
 '<div class="adr" style="margin-top:14px"><div class="btn pri sm" onclick="upDoc8()">'+(AS8.dbusy?"Uploading...":"Upload")+'</div></div>'+(AS8.dmsg?'<p class="sub" style="margin-top:8px">'+h(AS8.dmsg)+'</p>':'')+'</div>'+
 '<div class="adc"><h3>Documents ('+ds.length+')</h3>'+(ds.length?ds.map(function(d){var m=d.module_id?mOf(d.module_id):null,ls=d.lesson_id?DB.lessons.filter(function(x){return x.id===d.lesson_id})[0]:null;return '<div class="sr7"><div class="tt"><b>'+h(d.title)+'</b><span>'+h(d.code)+' \u00b7 '+(d.page_count||"?")+' pages'+(m?' \u00b7 '+h(m.name):'')+(ls?' \u00b7 '+h(ls.title):(d.unit_id?' \u00b7 whole unit: '+h((DB.units.filter(function(u){return u.id===d.unit_id})[0]||{}).name||''):' \u00b7 whole module'))+' \u00b7 '+h(d.faculty||"all faculties")+'</span></div><div class="acts"><div class="btn sec sm" onclick="prevDoc8(\''+d.id+'\')">Open</div>'+(DB.role==="admin"?'<div class="btn sec sm" onclick="delDoc8(\''+d.id+'\')">'+(AD.rs===d.id?"Tap again to delete":"Delete")+'</div>':'')+'</div></div>'}).join(""):'<p class="sub">No documents yet.</p>')+'</div>';return o}
function upDoc8(){if(AS8.dbusy)return;var code=($("d8-code").value||"").trim(),title=($("d8-title").value||"").trim(),f=$("d8-file").files[0],mod=$("d8-mod").value||null,les=$("d8-les").value||null,fac=$("d8-fac").value||null,un=$("d8-unit").value||null,yr=$("d8-yr").value;
 if(!/^[A-Za-z0-9._-]{2,60}$/.test(code))return toast("Code: 2-60 letters, numbers, dash or dot","flag","#ffd166");if(!title)return toast("Give it a title","flag","#ffd166");if(!f)return toast("Choose a PDF file","flag","#ffd166");if(!yr||!un)return toast("Choose the year and the unit","flag","#ffd166");if(un==="none"&&!mod)return toast("Choose the module","flag","#ffd166");
 if(f.size>52428800)return toast("The file is bigger than 50 MB","flag","#ffd166");
 AS8.dbusy=true;AS8.dmsg="Checking the PDF...";renderAdmin();var path="f-"+Date.now().toString(36)+Math.random().toString(36).slice(2,8)+".pdf",pages=null;
 lib8().then(function(L){return f.arrayBuffer().then(function(ab){return L.getDocument({data:new Uint8Array(ab)}).promise})}).then(function(pdf){pages=pdf.numPages;AS8.dmsg="Uploading "+pages+" pages...";renderAdmin();return store9.put(path,f,{contentType:"application/pdf"})})
 .then(function(r){if(r.error)throw r.error;return cl().from("documents").insert({code:code,title:title,file_path:path,page_count:pages,module_id:mod,lesson_id:les,unit_id:(!mod&&un!=="none")?un:null,faculty:fac}).select().single()})
 .then(function(r){if(r.error){store9.del([path]);throw r.error}AS8.dmsg="Uploaded. Reading the text...";renderAdmin();return lib8().then(function(L){return pdfOf8(r.data)}).then(function(pdf){return indexPdf8(pdf,r.data.id,function(a,n){AS8.dmsg="Reading text: page "+a+" of "+n;renderAdmin()})}).then(function(k){AS8.dmsg="Uploaded: "+title+" ("+pages+" pages, "+k+" with readable text).";AS8.dbusy=false;loadDocs8()},function(){AS8.dmsg="Uploaded, but the text could not be read. Use Read text on the document.";AS8.dbusy=false;loadDocs8()})})
 .catch(function(e){AS8.dbusy=false;AS8.dmsg="Upload failed: "+((e&&e.message)||"unknown error")+(/duplicate|unique/i.test((e&&e.message)||"")?" (that code is already used)":"");renderAdmin()})}
function prevDoc8(id){var d=(AS8.docs||[]).filter(function(x){return x.id===id})[0];if(!d)return;show8({id:"p",question_id:"",page:1,anchor:"correct",rects:null,status:"ok",documents:d})}
function delDoc8(id){if(!twoTap(id))return;var d=(AS8.docs||[]).filter(function(x){return x.id===id})[0];cl().from("documents").delete().eq("id",id).select().then(function(r){if(r.error)return toast(/foreign|violat/i.test(r.error.message)?"This document is used by questions. Remove those sources first.":r.error.message,"clock","#ff6b6b");if(d)store9.del([d.file_path]);delete S8.pdf[id];loadDocs8()})}

/* ---------- Studio: Sources section inside the question editor ---------- */
var _ed8=editor7;editor7=function(){var o=_ed8();try{if(AS.ed&&AS.ed.t==="questions")o+='<div class="adc ed7"><h3>Who sees this question</h3><select id="e-fac">'+facOpts8(AS.ed.d.faculty||"")+'</select><p class="sub" style="margin-top:6px">Leave on "All faculties" unless the question belongs to one faculty\'s exam. Students only see questions for their own faculty. You always see all of them.</p></div>'+srcEd8()}catch(e){}return o};
function facOpts8(sel){return '<option value="">All faculties</option>'+FAC.map(function(f){return '<option value="'+esc(f)+'"'+(f===sel?" selected":"")+'>'+h(f)+'</option>'}).join("")}
function srcEd8(){var E=AS.ed,qid=E.id,o='<div class="adc ed7"><h3>Sources and commentary</h3>';
 if(!qid)return o+'<p class="sub">Save the question first, then you can add sources and the explanation of each wrong option here.</p></div>';
 if(AS8.qid!==qid){AS8.qid=qid;AS8.list=null;AS8.msg="";AS8.res=null;AS8.f={doc:"",page:"1",text:"",anchor:"correct",ref:"",id:null};
  if(AS8.docs===null)loadDocs8(function(){});cl().from("annotations").select("*,documents(id,code,title,file_path,page_count)").eq("question_id",qid).order("position").order("created_at").then(function(r){AS8.list=(r&&r.data)||[];S8.ann[qid]=AS8.list;renderAdmin()})}
 var d=E.d,f=AS8.f,ds=AS8.docs||[],L=AS8.list;
 o+='<label>Why each wrong option is wrong (shown to students)</label>'+d.options.map(function(op,i){var n=(d.option_notes||[])[i]||"";return '<div style="margin-top:8px"><span class="sub">'+LET[i]+'. '+h((op||"").slice(0,70))+'</span><textarea id="n8-'+i+'" rows="2" placeholder="'+((d.correct||[]).indexOf(i)>-1?"(correct option)":"Why this option is wrong")+'">'+h(n)+'</textarea></div>'}).join("")+'<div class="adr" style="margin-top:8px"><div class="btn sec sm" onclick="saveNotes8()">Save wrong-option notes</div></div>';
 o+='<label style="margin-top:22px">Sources</label>';
 if(L===null)o+='<p class="sub">Loading...</p>';else if(!L.length)o+='<p class="sub">No sources yet.</p>';
 else o+=L.map(function(a){var dd=a.documents||{};return '<div class="sr7"><div class="tt" onclick="show8(S8.ann[\''+qid+'\'].filter(function(x){return x.id===\''+a.id+'\'})[0])"><b>'+h(srcLabel8(a))+' \u00b7 '+h(dd.title||"Document")+' \u00b7 p.'+a.page+'</b><span>'+(a.status==="ok"?"Highlight verified":a.status==="pending"?"Waiting for Verify highlights":"Needs review (students do not see it)")+' \u00b7 '+h((a.source_text||"").slice(0,90))+'</span></div><div class="acts"><div class="btn sec sm" onclick="editAnn8(\''+a.id+'\')">Edit</div><div class="btn sec sm" onclick="delAnn8(\''+a.id+'\')">'+(AD.rs===a.id?"Tap again":"Delete")+'</div></div></div>'}).join("");
 o+='<div style="margin-top:16px;padding-top:6px;border-top:var(--hair) solid var(--line)"><label>'+(f.id?"Edit source":"Add a source")+'</label><select id="a8-doc"><option value="">Choose a document</option>'+ds.map(function(x){return '<option value="'+x.id+'"'+(x.id===f.doc?" selected":"")+'>'+h(x.title+" ("+x.code+")")+'</option>'}).join("")+'</select>'+(AS8.docs&&!ds.length?'<p class="sub">Upload a PDF in the Documents tab first.</p>':'')+
 '<div style="display:flex;gap:10px"><div style="flex:1"><label>Page (first page = 1)</label><input id="a8-page" type="number" min="1" value="'+esc(f.page)+'"></div><div style="flex:2"><label>This source supports</label><select id="a8-anc">'+["correct"].concat(d.options.map(function(_,i){return LET[i]})).map(function(v){return '<option value="'+v+'"'+(f.anchor===v?" selected":"")+'>'+(v==="correct"?"The correct answer":"Option "+v)+'</option>'}).join("")+'</select></div></div>'+
 '<label>Exact text from the PDF</label><textarea id="a8-text" rows="3" placeholder="Copy the sentence from the PDF exactly as written">'+h(f.text)+'</textarea><label>Lesson / topic reference (optional)</label><input id="a8-ref" value="'+esc(f.ref)+'">'+
 '<div class="adr" style="margin-top:12px"><div class="btn pri sm" onclick="saveAnn8()">'+(AS8.busy?"Checking...":"Find highlight and save")+'</div>'+(f.id?'<div class="btn sec sm" onclick="AS8.f={doc:\'\',page:\'1\',text:\'\',anchor:\'correct\',ref:\'\',id:null};AS8.res=null;renderAdmin()">Cancel edit</div>':'')+'</div>'+(AS8.msg?'<p class="sub" style="margin-top:8px">'+h(AS8.msg)+'</p>':'')+'</div></div>';return o}
function syncF8(){var f=AS8.f;if($("a8-doc")){f.doc=$("a8-doc").value;f.page=$("a8-page").value;f.anchor=$("a8-anc").value;f.text=$("a8-text").value;f.ref=$("a8-ref").value}}
var _sy8=syncEd;syncEd=function(){_sy8();try{syncF8();if(AS.ed&&AS.ed.t==="questions"&&$("e-fac"))AS.ed.d.faculty=$("e-fac").value||null}catch(e){}};
function saveNotes8(){syncEd();var d=AS.ed.d,n=d.options.map(function(_,i){return $("n8-"+i)?$("n8-"+i).value.trim():""});cl().from("questions").update({option_notes:n}).eq("id",AS.ed.id).select().then(function(r){if(r.error)return toast(r.error.message,"clock","#ff6b6b");d.option_notes=n;var q=DB.questions.filter(function(x){return x.id===AS.ed.id})[0];if(q)q.option_notes=n;applyCustom();refreshUI();toast("Notes saved","check","#3ccf91");renderAdmin()})}
function editAnn8(id){var a=(AS8.list||[]).filter(function(x){return x.id===id})[0];if(!a)return;AS8.f={doc:a.document_id,page:String(a.page),text:a.source_text,anchor:a.anchor||"correct",ref:a.lesson_ref||"",id:a.id};AS8.msg="";renderAdmin()}
function delAnn8(id){if(!twoTap(id))return;cl().from("annotations").delete().eq("id",id).select().then(function(r){if(r.error)return toast(r.error.message,"clock","#ff6b6b");AS8.list=(AS8.list||[]).filter(function(x){return x.id!==id});S8.ann[AS8.qid]=AS8.list;renderAdmin()})}
function saveAnn8(){syncEd();var f=AS8.f,qid=AS.ed&&AS.ed.id;if(AS8.busy||!qid)return;
 var doc=(AS8.docs||[]).filter(function(x){return x.id===f.doc})[0],pg=parseInt(f.page,10),txt=(f.text||"").replace(/\s+/g," ").trim();
 if(!doc)return toast("Choose a document","flag","#ffd166");if(!(pg>=1))return toast("Page must be 1 or more","flag","#ffd166");if(doc.page_count&&pg>doc.page_count)return toast("That document has only "+doc.page_count+" pages","flag","#ffd166");if(!txt)return toast("Paste the exact text from the PDF","flag","#ffd166");
 AS8.busy=true;AS8.msg="Looking for the passage in the PDF...";renderAdmin();
 pdfOf8(doc).then(function(pdf){return locateAny8(pdf,pg,txt)}).then(function(r){var row={question_id:qid,document_id:doc.id,page:r.ok&&r.moved?r.page:pg,source_text:txt,anchor:f.anchor||"correct",lesson_ref:(f.ref||"").trim()||null,rects:r.ok?r.rects:null,status:r.ok?"ok":"review",position:(AS8.list||[]).length};
   var q=f.id?cl().from("annotations").update(row).eq("id",f.id):cl().from("annotations").insert(row);
   return q.select("*,documents(id,code,title,file_path,page_count)").single().then(function(w){if(w.error)throw w.error;
    var m=r.ok?"Saved. Highlight found on page "+row.page+(r.moved?" (it was not on page "+pg+", the page number was corrected)":"")+(r.multi?". Note: the same text appears more than once on that page, check the preview.":"."):"Saved for review: "+r.why+" Students will not see it until it is fixed.";
    AS8.msg=m;AS8.f={doc:"",page:"1",text:"",anchor:"correct",ref:"",id:null};delete S8.ann[qid];AS8.list=(AS8.list||[]).filter(function(x){return x.id!==w.data.id}).concat([w.data]);S8.ann[qid]=AS8.list;AS8.busy=false;renderAdmin();if(r.ok)show8(w.data)})})
 .catch(function(e){AS8.busy=false;AS8.msg="Could not save: "+((e&&e.message)||"error");renderAdmin()})}

/* ---------- text copy of each PDF (so the AI can read the lesson) + verify pending highlights ---------- */
function pageText8(pdf,n){return pdf.getPage(n).then(function(pg){return pg.getTextContent()}).then(function(tc){var o="";tc.items.forEach(function(it){o+=it.str+(it.hasEOL?"\n":" ")});return o.replace(/[ \t]+/g," ").replace(/ ?\n ?/g,"\n").trim()})}
function indexPdf8(pdf,docId,prog){var n=pdf.numPages,rows=[],p=1;function nxt(){if(p>n)return Promise.resolve();var cp=p++;return pageText8(pdf,cp).then(function(t){rows.push({document_id:docId,page:cp,text:t});if(prog&&cp%5===0)prog(cp,n);return nxt()})}
 return nxt().then(function(){var jobs=[],i;for(i=0;i<rows.length;i+=40)(function(ch){jobs.push(cl().from("document_pages").upsert(ch,{onConflict:"document_id,page"}).then(function(r){if(r.error)throw r.error}))})(rows.slice(i,i+40));return Promise.all(jobs)}).then(function(){return rows.filter(function(r){return r.text.length>20}).length})}
function reindex8(id){var d=(AS8.docs||[]).filter(function(x){return x.id===id})[0];if(!d||AS8.dbusy)return;AS8.dbusy=true;AS8.dmsg="Reading the text of "+d.title+"...";renderAdmin();
 pdfOf8(d).then(function(pdf){return indexPdf8(pdf,d.id,function(a,n){AS8.dmsg="Reading text: page "+a+" of "+n;renderAdmin()})}).then(function(k){AS8.dbusy=false;AS8.dmsg="Done. "+k+" pages have readable text"+(k<(d.page_count||0)?" (the rest are images or scanned pages).":".");renderAdmin()}).catch(function(e){AS8.dbusy=false;AS8.dmsg="Could not read the text: "+((e&&e.message)||"error");renderAdmin()})}
function countPend8(cb){cl().from("annotations").select("id",{count:"exact",head:true}).eq("status","pending").then(function(r){AS8.pend=(r&&r.count)||0;if(cb)cb();else renderAdmin()})}
function verify8(){if(AS8.dbusy)return;AS8.dbusy=true;AS8.dmsg="Checking highlights...";renderAdmin();var ok=0,bad=0;
 cl().from("annotations").select("*,documents(id,code,title,file_path,page_count)").eq("status","pending").then(function(r){var list=(r&&r.data)||[],i=0;
  function nxt(){if(i>=list.length)return Promise.resolve();var a=list[i++];AS8.dmsg="Checking "+i+" of "+list.length+"...";renderAdmin();
   return pdfOf8(a.documents).then(function(pdf){return locateAny8(pdf,a.page,a.source_text)}).then(function(x){var up=x.ok?{status:"ok",rects:x.rects,page:x.moved?x.page:a.page}:{status:"review"};if(x.ok)ok++;else bad++;return cl().from("annotations").update(up).eq("id",a.id).select().then(function(){return nxt()})}).catch(function(){bad++;return cl().from("annotations").update({status:"review"}).eq("id",a.id).select().then(function(){return nxt()})})}
  return nxt()}).then(function(){S8.ann={};AS8.dbusy=false;AS8.dmsg="Finished: "+ok+" highlights verified"+(bad?", "+bad+" need a manual look (hidden from students)":"")+".";AS8.pend=0;renderAdmin()}).catch(function(e){AS8.dbusy=false;AS8.dmsg="Could not verify: "+((e&&e.message)||"error");renderAdmin()})}
var _dt8=docsTab;docsTab=function(){var o=_dt8();if(AS8.pend===undefined){AS8.pend=0;countPend8()}
 var v='<div class="adc ed7"><h3>Highlights waiting to be checked</h3><p class="sub">'+(AS8.pend?AS8.pend+" sources were added with their sentence and are waiting to be matched to the real PDF.":"None waiting.")+'</p><div class="adr" style="margin-top:8px"><div class="btn pri sm" onclick="verify8()">'+(AS8.dbusy?"Working...":"Verify highlights")+'</div><div class="btn sec sm" onclick="countPend8()">Refresh</div></div></div>';
 return v+o.replace(/<div class="btn sec sm" onclick="prevDoc8\('([^']+)'\)">Open<\/div>/g,function(m,id){return m+'<div class="btn sec sm" onclick="reindex8(\''+id+'\')">Read text</div>'})};
var _ca8=closeAdmin;closeAdmin=function(){if(S8.cur)close8();return _ca8.apply(this,arguments)};

/* ---------- expired sign-in: refresh the token and retry once, else ask to sign in again ---------- */
var _f8=window.fetch.bind(window),RF8=null;
function expired8(){try{CLOUD.client.auth.signOut({scope:"local"})}catch(e){}try{AS.L.msg="Your sign-in expired. Please sign in again.";AS.L.err=true}catch(e){}}
window.fetch=function(input,init){var url=typeof input==="string"?input:(input&&input.url)||"";
 if(url.indexOf(".supabase.co/rest/v1")<0&&url.indexOf(".supabase.co/storage/v1")<0)return _f8(input,init);
 return _f8(input,init).then(function(res){if(res.status!==401||!window.CLOUD||!CLOUD.client)return res;
  return res.clone().text().then(function(t){if(!/JWT expired|PGRST303/.test(t))return res;
   RF8=RF8||CLOUD.client.auth.refreshSession().then(function(x){RF8=null;return x},function(){RF8=null;return null});
   return RF8.then(function(x){var s=x&&x.data&&x.data.session;if(!s){expired8();return res}
    var h=new Headers((init&&init.headers)||(input&&input.headers)||{});h.set("Authorization","Bearer "+s.access_token);
    return _f8(typeof input==="string"?input:input.url,Object.assign({},init||{},{headers:h}))})})})};

function sortP9(a){return a.slice().sort(function(x,y){return (x.position|0)-(y.position|0)})}
function setOpt9(id,first,items){var e=$(id);if(e)e.innerHTML='<option value="">'+first+'</option>'+items.map(function(x){return '<option value="'+x[0]+'">'+h(x[1])+'</option>'}).join("")}
function d8y(){var y=$("d8-yr").value,us=sortP9(DB.units.filter(function(u){return u.year_id===y})),lo=DB.modules.some(function(m){return m.year_id===y&&!m.unit_id});setOpt9("d8-unit",y?"Choose a unit":"Choose a year first",us.map(function(u){return [u.id,u.name]}).concat(lo?[["none","Modules without a unit"]]:[]));d8u()}
function d8u(){var y=$("d8-yr").value,u=$("d8-unit").value,ms=sortP9(DB.modules.filter(function(m){return m.year_id===y&&(u==="none"?!m.unit_id:m.unit_id===u)}));setOpt9("d8-mod",!u?"Choose a unit first":(u==="none"?"Choose a module":"Whole unit (all its modules)"),u?ms.map(function(m){return [m.id,m.name]}):[]);d8mod()}
function d8mod(){var m=$("d8-mod").value,ls=sortP9(DB.lessons.filter(function(l){return l.module_id===m}));setOpt9("d8-les",!m?"Choose a module first":(ls.length?"Whole module (no single lesson)":"No lessons in this module yet"),m?ls.map(function(l){return [l.id,l.title]}):[])}

/* ---------- lesson articles are private until published; the question bank is not affected ---------- */
function lrow8(r){var id=r.id,n=cnt7("questions",function(x){return x.lesson_id===r.id}),hasA=r.content&&Object.keys(r.content).length,pub=r.article_status==="published";
 return '<div class="sr7 l8"><div class="tt" onclick="s7edit(\'lessons\',\''+id+'\')"><b>'+h(r.title)+'</b><span>'+n+' questions \u00b7 article '+(hasA?"written":"not written yet")+'</span></div><div class="acts"><span class="pill8'+(r.status==="published"?" ok":"")+'">Question bank: '+(r.status==="published"?"live":"hidden")+'</span><span class="pill8'+(pub?" ok":"")+'">Article: '+(pub?"published":"private")+'</span>'+ib("\u2191","s7mv('lessons','"+id+"',-1)","Move up")+ib("\u2193","s7mv('lessons','"+id+"',1)","Move down")+'<div class="btn sec sm" onclick="s7art8(\''+id+'\')">'+(pub?"Unpublish article":"Publish article")+'</div><div class="btn sec sm" onclick="s7edit(\'lessons\',\''+id+'\')">'+(hasA?"Edit article":"Write article")+'</div>'+(DB.role==="admin"?'<div class="btn sec sm" style="color:var(--bad);border-color:var(--bad)" onclick="s7del(\'lessons\',\''+id+'\')">'+(AD.rs===id?"Tap again":"Delete")+'</div>':'')+'</div></div>'}
function s7art8(id){var r=DB.lessons.filter(function(x){return x.id===id})[0];if(!r)return;var v=r.article_status==="published"?"draft":"published";cl().from("lessons").update({article_status:v}).eq("id",id).select().then(function(x){if(x.error)return toast(x.error.message,"clock","#ff6b6b");r.article_status=v;toast(v==="published"?"Article published":"Article is private again","check","#3ccf91");renderAdmin();try{refreshUI()}catch(e){}})}
var W8=0;function artOk8(title){if(!DB.live)return true;var k=(title||"").toLowerCase(),f=false,any=false;DB.lessons.forEach(function(l){if((l.title||"").toLowerCase()===k){any=true;if(l.article_status==="published")f=true}});return any?f:true}
var _ls8=lessons;lessons=function(s,m){var o=_ls8(s,m);return W8>0?o.filter(artOk8):o};
["lsnNext","lsnFlat","lsnIndex","lsnArticle","renderLessonPage","lsnSearch"].forEach(function(n){var o=window[n];if(typeof o!=="function")return;window[n]=function(){W8++;try{return o.apply(this,arguments)}finally{W8--}}});

/* ---------- gentle nudge: a few wrong answers in a row in one lesson -> offer the lesson article ---------- */
var NUDGE8={n:4,st:{},shown:{},t:null};
function lessonKey8(c){var l=lessonOf(c.s,c.q);return l&&l!=="General"?c.s+"|"+modOf(c.d)+"|"+l:null}
function artPub8(title){var k=(title||"").toLowerCase();return DB.lessons.some(function(l){return (l.title||"").toLowerCase()===k&&l.article_status==="published"})}
var _oa8=onAnswered;onAnswered=function(ok,r,p){_oa8(ok,r,p);try{if(!DB.live||S.v!=="block")return;var c=cur();if(!c)return;var k=lessonKey8(c);if(!k)return;
 if(ok){NUDGE8.st[k]=0;hideNudge8();return}
 NUDGE8.st[k]=(NUDGE8.st[k]||0)+1;
 if(NUDGE8.st[k]>=NUDGE8.n&&!NUDGE8.shown[k]){var l=lessonOf(c.s,c.q);if(!artPub8(l))return;NUDGE8.shown[k]=1;showNudge8(c.s,modOf(c.d),l)}}catch(e){}};
function showNudge8(u,m,l){hideNudge8();var d=document.createElement("div");d.id="nd8";d.innerHTML='<div class="nd8t"><b>Finding this lesson hard?</b><span>The lesson on '+h(l)+' goes through it step by step. It might help.</span></div><div class="nd8b"><span class="nd8p" id="nd8go">Read the lesson</span><span class="nd8s" id="nd8x">Not now</span></div>';document.body.appendChild(d);
 $("nd8go").onclick=function(){hideNudge8();openLsn(u,m,l)};$("nd8x").onclick=hideNudge8;requestAnimationFrame(function(){d.classList.add("on")});clearTimeout(NUDGE8.t);NUDGE8.t=setTimeout(hideNudge8,25000)}
function hideNudge8(){var d=$("nd8");if(d){d.classList.remove("on");setTimeout(function(){if(d.parentNode)d.parentNode.removeChild(d)},300)}}

/* ---------- v9: faculty + year access, paywall, payments ---------- */
var AS9={yr:"",tb:"year",fac:"",q:"",bundles:null,pay:null,pf:"pending",set:null,np:0,mv:false},POLL9=null,GATE9=false;
function isLk9(d){return !!(d&&d[9]&&String(d[9].id).indexOf("lk:")===0)}
function dzd9(n){return n==null||n===""?"":String(Math.round(+n)).replace(/\B(?=(\d{3})+(?!\d))/g," ")+" DA"}
function dt9(s){if(!s)return"";var d=new Date(s);return isNaN(d)?"":d.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})}
function mail9(){return ((CLOUD.user&&CLOUD.user.email)||"").toLowerCase()}
function sig9(){return (AC9.locked?"L":"U")+(AC9.lun?"l":"n")+"|"+JSON.stringify(AC9.counts||[]).length+"|"+((AC9.qm||[]).length)+"|"+((AC9.lm||[]).length)+"|"+(AC9.p?AC9.p.year_id:"")}
function yrs9(){return DB.years.slice().sort(function(a,b){return (a.position|0)-(b.position|0)})}
/* --- gate: load the student's access after every refresh --- */
function loadAccess9(force){
 if(!CLOUD.user||!cl())return Promise.resolve();
 if(DB.role){AC9.locked=false;AC9.p=null;AC9.counts=[];AC9.uid=CLOUD.user.id;AC9.loaded=true;return Promise.resolve()}
 if(!force&&AC9.uid===CLOUD.user.id&&AC9.loaded)return Promise.resolve();
 return cl().rpc("my_access").then(function(r){
  if(!r||r.error||!r.data)return;var d=r.data;AC9.loaded=true;AC9.uid=CLOUD.user.id;
  if(!d.profile){AC9.p=null;AC9.locked=false;AC9.counts=[];showConfirm9();return}
  AC9.p=d.profile;AC9.L=d.lessons||{unlocked:false};AC9.lun=!!AC9.L.unlocked;AC9.unlocked=!!d.unlocked;AC9.locked=!d.unlocked;AC9.bundle=d.bundle;AC9.enr=d.enrollment;AC9.counts=d.counts||[];AC9.rip=d.rip||"";AC9.note=d.note||"";AC9.qm=d.qm||[];AC9.lm=d.lm||[];
  return Promise.all([cl().from("bundles").select("*").eq("faculty",d.profile.faculty).eq("year_id",d.profile.year_id),cl().from("enrollments").select("*").eq("user_id",CLOUD.user.id).order("submitted_at",{ascending:false})]).then(function(z){
  AC9.bundles=(z[0]&&z[0].data)||[];AC9.myEnr=(z[1]&&z[1].data)||[];
  var y=yOf(d.profile.year_id);if(y){PF.fac=d.profile.faculty;PF.year=String(yNum(y));try{saveProfile()}catch(e){}}
  if(S.yf==="all")S.yf="";
  closeOv9(true);
  if(AC9.locked&&!(AC9.qm||[]).length){try{indexedDB.deleteDatabase("bams_pdf")}catch(e){}}
  AC9.myEnr.forEach(function(e){if(e.status==="active"&&!e.notified&&(!e.expires_at||new Date(e.expires_at)>new Date())){toast(e.reason==="gift"?"A gift from the BAMS team: "+nmT9(expTarget9(e))+" is unlocked for "+Math.max(1,Math.round((new Date(e.expires_at)-Date.now())/864e5))+" days. Keep going!":"Welcome! Your "+(e.product==="lessons"?"lessons":"question bank")+" access is now active.","chk","#7ee08a");cl().from("enrollments").update({notified:true}).eq("id",e.id).then(function(){})}});
  startPoll9()})},function(){})}
/* --- access targets: whole year, one unit or one module --- */
function tp9(t){t=String(t||"year");var a=t.split(":");return {s:(a[0]==="unit"||a[0]==="module")?a[0]:"year",id:a[1]||null}}
function sameT9(x,s,id){var xs=x.scope||"year";return xs===s&&(s==="year"||(s==="unit"?x.unit_id===id:x.module_id===id))}
function bT9(pr,t){var T=tp9(t),b=(AC9.bundles||[]).filter(function(b){return b.product===pr&&sameT9(b,T.s,T.id)})[0];if(!b&&T.s==="year")b=pr==="lessons"?(AC9.L&&AC9.L.bundle):AC9.bundle;return b||null}
function eT9(pr,t){var T=tp9(t),e=(AC9.myEnr||[]).filter(function(e){return e.product===pr&&sameT9(e,T.s,T.id)})[0];if(!e&&T.s==="year")e=pr==="lessons"?(AC9.L&&AC9.L.enrollment):AC9.enr;return e||null}
function unT9(pr,t){var T=tp9(t),arr=(pr==="lessons"?AC9.lm:AC9.qm)||[];if(T.s==="year")return pr==="lessons"?!!AC9.lun:!!AC9.unlocked;if(T.s==="module")return arr.indexOf(T.id)>-1;var ms=DB.modules.filter(function(m){return m.unit_id===T.id&&m.year_id===AC9.p.year_id});return ms.length>0&&ms.every(function(m){return arr.indexOf(m.id)>-1})}
function nmT9(t){var T=tp9(t);if(T.s==="year"){var y=yOf(AC9.p.year_id);return "Whole "+(y?y.name:"year")}if(T.s==="unit"){var u=DB.units.filter(function(x){return x.id===T.id})[0];return (u?u.name:"Unit")+" (unit)"}var m=DB.modules.filter(function(x){return x.id===T.id})[0];return (m?m.name:"Module")+" (module)"}
function tgts9(pr){var o=["year"];(AC9.bundles||[]).forEach(function(b){if(b.product!==pr||b.price_da==null)return;if(b.scope==="unit")o.push("unit:"+b.unit_id);else if(b.scope==="module")o.push("module:"+b.module_id)});return o}
function defT9(pr,mod){if(mod){var m=DB.modules.filter(function(x){return x.id===mod})[0];if(m){var tm="module:"+mod,tu=m.unit_id?"unit:"+m.unit_id:null;if(bT9(pr,tm)&&bT9(pr,tm).price_da!=null&&!unT9(pr,tm))return tm;if(tu&&bT9(pr,tu)&&bT9(pr,tu).price_da!=null&&!unT9(pr,tu))return tu}}return "year"}
function lkMod9(d){var id=d&&d[9]&&String(d[9].id),c=id&&id.indexOf("lk:")===0?AC9.counts[+id.split(":")[1]]:null;return c?c.m:null}

var _cr9=cloudRefresh;
cloudRefresh=function(){return _cr9().then(function(){if(!CLOUD.user)return;var b=sig9();
 return loadAccess9().then(function(){if(isAdm()){applyVA9();loadPay9(true)}if(sig9()!==b){DB.arts={};DB.prev={};DB.tried={}}if(sig9()!==b||isAdm()){build7();if(["home","list","mods","lessons","lsn"].indexOf(S.v)>-1)render();refreshUI()}})})};
function pend9(){return (AC9.myEnr||[]).some(function(e){return e.status==="pending"})}
function startPoll9(){clearInterval(POLL9);if(!pend9())return;
 POLL9=setInterval(function(){var b0=sig9();loadAccess9(true).then(function(){if(sig9()!==b0){clearInterval(POLL9);toast("Your payment was approved. Welcome!","chk","#7ee08a");cloudRefresh()}else if(!pend9()){clearInterval(POLL9);toast("Your receipt was not accepted. Open Unlock for details.","flag","#ffd166")}})},45000)}
document.addEventListener("visibilitychange",function(){if(!document.hidden&&CLOUD.user&&!DB.role&&AC9.p&&pend9()){var b1=sig9();loadAccess9(true).then(function(){if(sig9()!==b1){toast("Your payment was approved. Welcome!","chk","#7ee08a");cloudRefresh()}})}});
/* --- overlays --- */
function ov9(html,block){var o=$("ov9");if(!o){o=document.createElement("div");o.id="ov9";document.body.appendChild(o)}o.setAttribute("data-b",block?"1":"");o.innerHTML='<div class="ov9c">'+html+'</div>';o.onclick=function(e){if(e.target===o&&!block)closeOv9()}}
function closeOv9(onlyBlock){var o=$("ov9");if(!o)return;if(onlyBlock&&o.getAttribute("data-b")!=="1")return;o.parentNode.removeChild(o)}
var LOCK9='<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>';
/* --- first sign-in: choose faculty + year (locked afterwards) --- */
function showConfirm9(){if($("ov9"))return;var ys=yrs9();if(!ys.length)return;var pf=FAC.indexOf(PF.fac)>-1||PF.fac==="Other"?PF.fac:"",py=ys.filter(function(y){return yNum(y)===yrNum(PF.year)})[0];
 ov9('<div class="ov9i">'+LOCK9+'</div><h2>Confirm your faculty and year</h2><p class="sub">This decides which content you can unlock. Your faculty cannot be changed later, and you can only move up to a later year.</p><label class="ov9l">Faculty</label><select id="cf-f" class="oin sm" onchange="chk9()"><option value="">Choose your faculty</option>'+FAC.map(function(f){return '<option'+(f===pf?" selected":"")+'>'+h(f)+'</option>'}).join("")+'<option value="Other"'+(pf==="Other"?" selected":"")+'>Other faculty</option></select><label class="ov9l">Year</label><select id="cf-y" class="oin sm" onchange="chk9()"><option value="">Choose your year</option>'+ys.map(function(y){return '<option value="'+y.id+'"'+(py&&py.id===y.id?" selected":"")+'>'+h(y.name)+'</option>'}).join("")+'</select><label class="ov9l">Referral code (optional)</label><input id="cf-r" class="oin sm" placeholder="If someone invited you" value="'+h((function(){try{return localStorage.getItem("bams_ref")||""}catch(e){return ""}})())+'"><div id="cf-b" class="btn pri dis" style="margin-top:16px" onclick="saveConfirm9()">Confirm</div>',true);chk9()}
function chk9(){var b=$("cf-b");if(b)b.classList.toggle("dis",!($("cf-f").value&&$("cf-y").value))}
function saveConfirm9(){var f=$("cf-f").value,y=$("cf-y").value;if(!f||!y)return;var rc=($("cf-r")||{}).value;if(rc&&rc.trim()){try{localStorage.setItem("bams_ref",rc.trim())}catch(e){}REFD9=false}
 cl().from("profiles").insert({user_id:CLOUD.user.id,email:mail9(),faculty:f,year_id:y}).then(function(r){if(r.error)return toast(r.error.message,"clock","#ff6b6b");closeOv9();loadAccess9(true).then(function(){build7();render();refreshUI();if(AC9.locked)showPay9()})})}
/* --- the subscribe box --- */
function stats9(){var p=AC9.p;if(!p)return{l:0,q:0};var l=DB.lessons.filter(function(x){var m=mOf(x.module_id);return m&&m.year_id===p.year_id}).length,q=(AC9.counts||[]).reduce(function(a,c){return a+c.n},0)+DB.questions.filter(function(x){var m=mOf(x.module_id);return x.is_sample&&m&&m.year_id===p.year_id}).length;return{l:l,q:q}}
function showPay9(o){if(!AC9.p||DB.role)return;o=o||{};var prod=o.product==="lessons"?"lessons":"qbank",p=AC9.p,y=yOf(p.year_id),st=stats9(),
 CK='<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
 smp=DB.questions.filter(function(x){var m=mOf(x.module_id);return x.is_sample&&m&&m.year_id===p.year_id}).length,
 nl=DB.lessons.filter(function(x){var m=mOf(x.module_id);return x.article_status==="published"&&m&&m.year_id===p.year_id}).length,
 sm=o.sample===false?"false":"true";
 function P(k){var LS=k==="lessons",un=unT9(k,"year"),b=bT9(k,"year"),e=eT9(k,"year"),part=((LS?AC9.lm:AC9.qm)||[]).length>0;return {k:k,LS:LS,un:un,b:b,e:e,part:part&&!un,priced:b&&b.price_da!=null,pend:e&&e.status==="pending"}}
 function tile(k){var d=P(k),tag=d.un?'<span class="pw9pill ok">Unlocked</span>':d.pend?'<span class="pw9pill w">Checking payment</span>':d.part?'<span class="pw9pill ok">Partly unlocked</span>':d.priced?'<span class="pw9pill pr">'+dzd9(d.b.price_da)+'</span>':'<span class="pw9pill">Opening soon</span>',
  inc=d.LS?['Full written lessons with tables and images','Interactive mind map for each lesson','Colour-coded exam traps']:['Every question with a full explanation','Why each wrong answer is wrong','The exact line highlighted in the lesson PDF'];
  return '<div class="pw9tile'+(k===prod?" on":"")+'" onclick="showPay9({product:\''+k+'\',sample:'+sm+',mod:\''+(o.mod||"")+'\'})"><div class="pw9tt"><b>'+(d.LS?"Lessons":"Question bank")+'</b>'+tag+'</div><div class="pw9ts">'+(d.LS?nl+' lessons \u00b7 '+st.l+' topics':st.q+' questions \u00b7 '+st.l+' lessons')+(d.b&&d.b.access_until?' \u00b7 until '+dt9(d.b.access_until):'')+'</div><ul class="pw9l">'+inc.map(function(t){return '<li><i>'+CK+'</i>'+t+'</li>'}).join("")+'</ul></div>'}
 var T=o.t||defT9(prod,o.mod),LS=prod==="lessons",un=unT9(prod,T),b=bT9(prod,T),e=eT9(prod,T),priced=b&&b.price_da!=null,pend=e&&e.status==="pending",body="";
 var opts=tgts9(prod).filter(function(t){return t===T||!unT9(prod,t)});
 if(opts.indexOf(T)<0)opts.unshift(T);
 var sel=opts.length>1?'<label class="pw9sel">What do you want to unlock?<select onchange="showPay9({product:\''+prod+'\',t:this.value,sample:'+sm+',mod:\''+(o.mod||"")+'\'})">'+opts.map(function(t){var bb=bT9(prod,t);return '<option value="'+t+'"'+(t===T?" selected":"")+'>'+h(nmT9(t))+(bb&&bb.price_da!=null?" \u2014 "+dzd9(bb.price_da):"")+'</option>'}).join("")+'</select></label>':'';
 var soon=un&&e&&e.expires_at&&(new Date(e.expires_at)-Date.now())<7*864e5;
 if(un&&!soon)body='<div class="pw9n ok"><b>You have access</b><span>'+(LS?"The lessons are open for you.":"The question bank is open for you.")+(e&&e.expires_at?" Until "+dt9(e.expires_at)+".":"")+'</span></div>';
 else if(pend)body='<div class="pw9n ok"><b>Receipt received</b><span>We are checking your payment. You will get a notification here as soon as it is approved.</span></div>'+pokeB9(e);
 else{
  if(soon)body+='<div class="pw9n bad"><b>Your access ends '+dt9(e.expires_at)+'</b><span>Renew now and the new period is added after this one. You lose no days.</span></div>';
  if(e&&e.status==="rejected")body+='<div class="pw9n bad"><b>Your last receipt was not accepted</b><span>'+h(e.reason||"Please send a clear screenshot of the transfer.")+'</span></div>';
  if(e&&e.status==="active"&&!soon)body+='<div class="pw9n bad"><b>Your access ended'+(e.expires_at?" on "+dt9(e.expires_at):"")+'</b><span>Renew to keep going.</span></div>';
  if(!priced)body+='<div class="pw9n soon"><b>Opening soon</b><span>The price for '+(LS?"the lessons":"the question bank")+' is not announced yet. '+(!LS&&smp?"You can try the free sample questions in the meantime.":"Check back shortly.")+'</span></div>';
  else body+='<div class="pw9p"><span>'+h(nmT9(T))+' \u00b7 '+(b.duration_months?durT9(b.duration_months)+" of access":b.access_until?"access until "+dt9(b.access_until):"access for the year")+'</span><b>'+pc9(b.price_da)+'</b></div>'+pmB9()+'<div class="pw9st"><div><i>1</i><span>Send the amount with BaridiMob to this RIP</span></div></div><div class="pw9r"><div><code id="rip9">'+h(AC9.rip||"not set yet")+'</code>'+(AC9.rip?'<i onclick="copyRip9()">Copy</i>':'')+'</div></div>'+(AC9.note?'<p class="pw9nt">'+h(AC9.note)+'</p>':'')+'<div class="pw9st"><div><i>2</i><span>Upload a screenshot of the transfer</span></div></div><input type="file" id="rc9" accept="image/*" class="pw9f"><div class="btn pri" style="margin-top:12px" id="rc9b" onclick="sendRcpt9()">Send receipt</div>'}
 var foot=(prod==="qbank"&&smp&&o.sample!==false&&!AC9.unlocked?'<div class="btn sec" style="margin-top:10px" onclick="useSample9()">Try the '+smp+' free sample question'+(smp===1?'':'s')+'</div>':'')+'<div class="pw9x"><span onclick="showMove9()">I moved to a new year</span>'+(HELP9?'<span onclick="openHelp9()">Need help?</span>':'')+'<span onclick="showTerms9()">Terms</span><span onclick="closeOv9()">Close</span></div>';
 o.product=prod;o.t=T;AC9.pending=o;
 ov9('<div class="pw9h"><div class="ov9i">'+LOCK9+'</div><div><h2>Unlock '+h(y?y.name:"your year")+'</h2><p>'+h(p.faculty)+' faculty</p></div></div><div class="pw9g"><div>'+tile("qbank")+tile("lessons")+'</div><div>'+sel+body+foot+'</div></div>',false);var o9=$("ov9");if(o9)o9.firstChild.classList.add("wide")}
function copyRip9(){var t=AC9.rip;try{navigator.clipboard.writeText(t).then(function(){toast("RIP copied","chk","#7ee08a")})}catch(e){}}
function shrink9(f){return new Promise(function(res,rej){var im=new Image(),u=URL.createObjectURL(f);im.onload=function(){var k=Math.min(1,1600/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext("2d").drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);c.toBlob(function(b){b?res(b):rej(new Error("Could not read the image"))},"image/jpeg",.82)};im.onerror=function(){rej(new Error("That file is not an image"))};im.src=u})}
function sendRcpt9(){var i=$("rc9"),f=i&&i.files[0];if(!f)return toast("Choose your screenshot first","flag","#ffd166");var b=$("rc9b");if(b){b.classList.add("dis");b.textContent="Sending\u2026"}
 var pr=(AC9.pending&&AC9.pending.product)||"qbank",TT=(AC9.pending&&AC9.pending.t)||"year",T=tp9(TT),bb=bT9(pr,TT);
 shrink9(f).then(function(blob){var path=CLOUD.user.id+"/"+Date.now()+".jpg";return cl().storage.from("receipts").upload(path,blob,{contentType:"image/jpeg"}).then(function(r){if(r.error)throw r.error;return cl().from("enrollments").insert({user_id:CLOUD.user.id,email:mail9(),faculty:AC9.p.faculty,year_id:AC9.p.year_id,amount:bb?net9(bb.price_da):null,promo_code:(AC9.promo&&bb)?AC9.promo.code:null,product:pr,scope:T.s,unit_id:T.s==="unit"?T.id:null,module_id:T.s==="module"?T.id:null,receipt_path:path,status:"pending"})})})
  .then(function(r){if(r.error)throw r.error;toast("Receipt sent. We will confirm soon.","chk","#7ee08a");return loadAccess9(true)}).then(function(){showPay9(AC9.pending)})
  .catch(function(e){toast((e&&e.message)||"Could not send","clock","#ff6b6b");if(b){b.classList.remove("dis");b.textContent="Send receipt"}})}
function useSample9(){closeOv9();AC9.sample=true;var a=AC9.lastOpen;if(a)openBlock.apply(null,a)}
function showMove9(){if(!AC9.p)return;var cur=yOf(AC9.p.year_id),ys=yrs9().filter(function(y){return (y.position|0)>(cur?cur.position|0:0)});
 ov9('<h2>Move to a later year</h2>'+(ys.length?'<p class="sub">You will lose access to '+h(cur?cur.name:"your current year")+' and need to unlock the new year for '+h(AC9.p.faculty)+'. This cannot be undone.</p><select id="mv-y" class="oin sm">'+ys.map(function(y){return '<option value="'+y.id+'">'+h(y.name)+'</option>'}).join("")+'</select><div class="btn pri" style="margin-top:14px" onclick="doMove9()">Move</div>':'<p class="sub">You are already in the last year.</p>')+'<div class="pw9x"><span onclick="closeOv9()">Cancel</span></div>')}
function doMove9(){var v=$("mv-y").value;cl().from("profiles").update({year_id:v}).eq("user_id",CLOUD.user.id).select().then(function(r){if(r.error)return toast(r.error.message,"clock","#ff6b6b");closeOv9();loadAccess9(true).then(function(){build7();S.v="home";render();refreshUI();if(AC9.locked)showPay9()})})}
/* --- block locked content --- */
var _rn9=render;render=function(){if(GATE9)return;_rn9.apply(this,arguments)};
var _obx9=openBlock;
openBlock=function(b,m,mode,les){if(!(AC9.locked&&!isAdm()))return _obx9.apply(this,arguments);AC9.lastOpen=[].slice.call(arguments);
 var pv={v:S.v,nav:S.nav?JSON.parse(JSON.stringify(S.nav)):S.nav,mod:S.mod,les:S.les,block:S.block,last:S.last,unit:S.unit},smp=AC9.sample;AC9.sample=false;GATE9=true;var res;try{res=_obx9.apply(this,arguments)}finally{GATE9=false}
 var bq=S.bq||[],lk=bq.filter(function(p){return isLk9(Q[p[0]]&&Q[p[0]][p[1]])}).length;
 if(lk&&smp){S.bq=bq.filter(function(p){return !isLk9(Q[p[0]]&&Q[p[0]][p[1]])});S.qi=0;if(!S.bq.length){S.v=pv.v;S.block=pv.block;S.mod=pv.mod;S.les=pv.les;S.nav=pv.nav;S.last=pv.last;S.unit=pv.unit;render();toast("No free samples here","flag","#ffd166");return res}render();return res}
 if(lk){S.v=pv.v;S.block=pv.block;S.mod=pv.mod;S.les=pv.les;S.nav=pv.nav;S.last=pv.last;S.unit=pv.unit;S.bq=[];render();showPay9({sample:bq.length>lk,mod:lkMod9((bq.filter(function(p){return isLk9(Q[p[0]]&&Q[p[0]][p[1]])})[0]&&Q[bq.filter(function(p){return isLk9(Q[p[0]]&&Q[p[0]][p[1]])})[0][0]][bq.filter(function(p){return isLk9(Q[p[0]]&&Q[p[0]][p[1]])})[0][1]])||null)});return res}
 render();return res};
var _rm9=renderMid;renderMid=function(){if(AC9.locked&&!isAdm()&&S.v==="block"){var c=cur();if(c&&isLk9(c.d)){S.v="list";S.block=null;render();showPay9({sample:false,mod:lkMod9(c.d)});return}}return _rm9.apply(this,arguments)};
/* --- header: Unlock chip for students, view-as pickers for the admin --- */
var _uh9=updateHx;updateHx=function(){_uh9();var e=$("hx");if(!e)return;
 if(isAdm()&&!DB.role!==true){var ys=yrs9(),f='<select class="hxs" title="View as faculty" onclick="event.stopPropagation()" onchange="setVA9(\'fac\',this.value)"><option value="">All faculties</option>'+FAC.concat(["Other"]).map(function(x){return '<option value="'+h(x)+'"'+(VA9.fac===x?" selected":"")+'>'+h(x)+'</option>'}).join("")+'</select><select class="hxs" title="View as year" onclick="event.stopPropagation()" onchange="setVA9(\'year\',this.value)"><option value="">All years</option>'+ys.map(function(y){var n=String(yNum(y));return '<option value="'+n+'"'+(VA9.year===n?" selected":"")+'>'+h(y.name)+'</option>'}).join("")+'</select>';var a=e.querySelector(".adm");if(a)a.insertAdjacentHTML("afterend",f)}
 else if(AC9.locked&&!DB.role)e.insertAdjacentHTML("afterbegin",'<div class="hxc unl" onclick="event.stopPropagation();showPay9({sample:false})">'+LOCK9.replace(/width="26" height="26"/,'width="15" height="15"')+((AC9.qm&&AC9.qm.length)||(AC9.lm&&AC9.lm.length)?" Unlock more":" Unlock")+'</div>')};
function applyVA9(){if(!isAdm())return;if(VA9.year){S.yf="";PF.year=VA9.year}else S.yf="all"}
function setVA9(k,v){VA9[k]=v;try{localStorage.setItem("bams_va",JSON.stringify(VA9))}catch(e){}applyVA9();build7();if(S.v==="block"){S.v="list";S.block=null}render();updateHx()}
/* --- one "recent activity" clock: the rail clock replaces the one at the top right --- */
(function(){var e=document.querySelector("#hd .hs");if(e&&e.parentNode)e.parentNode.removeChild(e)})();
var _rr9=renderRail;renderRail=function(){_rr9();var r=$("rail");if(!r)return;[].forEach.call(r.querySelectorAll(".ri:not(.add)"),function(e){var oc=e.getAttribute("onclick")||"";if(oc.indexOf("openSheet('build')")>-1){e.setAttribute("onclick","go('sessions')");e.title="Recent activity";if(S.v==="sessions")e.classList.add("on")}});var its=r.querySelectorAll(".ri:not(.add)");if(its.length===5&&(its[0].getAttribute("onclick")||"").indexOf("go('home')")>-1){var T=["Home","Question bank","Recent activity","Today's review","Progress"],hp=S.hp===1,on=[S.v==="home"&&!hp,S.v==="list"||S.v==="mods"||S.v==="lessons",S.v==="sessions",false,S.v==="home"&&hp];[].forEach.call(its,function(e,i){e.title=T[i];e.setAttribute("aria-label",T[i]);e.classList.toggle("on",!!on[i])})}};
/* --- account row in Settings --- */
var _ab9=adminBlock;adminBlock=function(s2){var o=_ab9(s2);if(CLOUD.on&&CLOUD.user&&AC9.p&&!DB.role){var y=yOf(AC9.p.year_id);o+='<div class="srow" style="margin-top:10px"><div style="flex:1;min-width:0"><div class="t">'+h(AC9.p.faculty)+' \u00b7 '+h(y?y.name:"")+'</div><div class="s">'+(AC9.locked?"Not unlocked yet":"Access active"+(AC9.enr&&AC9.enr.expires_at?" until "+dt9(AC9.enr.expires_at):""))+'</div></div><div class="btn sec sm" onclick="closeSheet();'+(AC9.locked?"showPay9({sample:false})":"showMove9()")+'">'+(AC9.locked?"Unlock":"New year")+'</div></div>'}return o};
/* --- Studio: free sample flag on a question --- */
function inject9(o,card){var i=o.lastIndexOf('<div class="adr" style="margin-top:16px">');if(i<0)return o+card;return o.slice(0,i)+'</div>'+card+'<div class="adc ed7">'+o.slice(i)}
var _ed9=editor7;editor7=function(){var o=_ed9();try{if(AS.ed&&AS.ed.t==="questions")o=inject9(o,'<div class="adc ed7"><h3>Free sample</h3><label style="display:flex;gap:10px;align-items:center;font-size:16px"><input type="checkbox" id="e-smp"'+(AS.ed.d.is_sample?" checked":"")+' style="width:20px;height:20px"> Students who have not paid can try this question</label><p class="sub" style="margin-top:6px">Keep this to a few questions per year. The rest stay locked until the student pays.</p></div>')}catch(e){}return o};
var _sy9=syncEd;syncEd=function(){_sy9();try{if(AS.ed&&AS.ed.t==="questions"&&$("e-smp"))AS.ed.d.is_sample=$("e-smp").checked}catch(e){}};
/* --- Studio: Access tab (faculty -> years) --- */
function bOf9(f,y,pr,uid,mid){pr=pr||"qbank";var sc=mid?"module":uid?"unit":"year";return (AS9.bundles||[]).filter(function(b){return b.faculty===f&&b.year_id===y&&(b.product||"qbank")===pr&&(b.scope||"year")===sc&&(sc!=="unit"||b.unit_id===uid)&&(sc!=="module"||b.module_id===mid)})[0]}
function loadBundles9(){cl().from("bundles").select("*").then(function(r){AS9.bundles=(r&&r.data)||[];if(AD.tab==="access"||AD.tab==="general")renderAdmin()});cl().from("app_settings").select("*").then(function(r){AS9.set={};((r&&r.data)||[]).forEach(function(x){AS9.set[x.key]=x.value});if(AD.tab==="access"||AD.tab==="general")renderAdmin()})}
function mode9(b){return !b?"paid":b.free_forever?"forever":(b.free_from&&b.free_until?"window":"paid")}
function pill9(b){if(!b)return '<span class="pill8 w">Not set</span>';var m=mode9(b);if(m==="forever")return '<span class="pill8 ok">Free forever</span>';if(m==="window"){var now=Date.now(),a=new Date(b.free_from).getTime(),z=new Date(b.free_until).getTime();return '<span class="pill8 ok">'+(now>=a&&now<=z?"Free until "+dt9(b.free_until):"Free "+dt9(b.free_from)+" \u2192 "+dt9(b.free_until))+'</span>'}return '<span class="pill8 '+(b.price_da==null?"w":"")+'">'+(b.price_da==null?"No price":"Paid \u00b7 "+dzd9(b.price_da))+'</span>'}
function accessTab9(){if(AS9.bundles===null||AS9.set===null){loadBundles9();return '<div class="adc"><p class="sub">Loading\u2026</p></div>'}
 var ys=yrs9(),o='';
 if(!AS9.fac){
  var q=(AS9.q||"").toLowerCase(),fs=FAC.concat(["Other"]).filter(function(f){return !q||f.toLowerCase().indexOf(q)>-1});
  o+='<div class="adc"><h3>Faculties</h3><input class="oin sm" placeholder="Search a faculty" value="'+esc(AS9.q)+'" oninput="filt9(this.value)" id="ac-q" style="margin-bottom:8px">'+fs.map(function(f){var n=ys.filter(function(y){return ["qbank","lessons"].some(function(pr){var b=bOf9(f,y.id,pr);return b&&(b.price_da!=null||b.free_forever||b.free_from)})}).length;return '<div class="sr7 fr9" data-n="'+h(f.toLowerCase())+'"><div class="tt" onclick="AS9.fac=\''+f.replace(/'/g,"\\'")+'\';renderAdmin()"><b style="font-size:17px">'+h(f)+'</b><span>'+n+' of '+ys.length+' years set up</span></div><div class="acts"><div class="btn sec sm" onclick="AS9.fac=\''+f.replace(/'/g,"\\'")+'\';renderAdmin()">Open</div></div></div>'}).join("")+'</div>';
 }else{
  var yid=ys.some(function(y){return y.id===AS9.yr})?AS9.yr:(ys[0]&&ys[0].id);AS9.yr=yid;
  o+='<div class="adc"><div class="adr" style="justify-content:space-between;align-items:center"><h3 style="margin:0">'+h(AS9.fac)+'</h3><div class="btn sec sm" onclick="AS9.fac=\'\';renderAdmin()">\u2039 All faculties</div></div>'+(ys.length?'<div class="adt" style="padding:0;margin:12px 0 0">'+ys.map(function(y){return '<div class="pill'+(y.id===yid?' on':'')+'" onclick="AS9.yr=\''+y.id+'\';AS9.tb=\'year\';renderAdmin()">'+h(y.name)+'</div>'}).join("")+'</div>':'<p class="sub">No years yet.</p>')+'</div>';
  var us=DB.units.filter(function(u){return u.year_id===yid}).sort(function(a,b){return (a.position|0)-(b.position|0)}),ms=DB.modules.filter(function(m){return m.year_id===yid}).sort(function(a,b){return (a.position|0)-(b.position|0)}),lo=ms.filter(function(m){return !m.unit_id||!us.some(function(u){return u.id===m.unit_id})});
  var tb=AS9.tb||"year";if(tb!=="year"&&tb!=="loose"&&!us.some(function(u){return u.id===tb}))tb="year";if(tb==="loose"&&!lo.length)tb="year";AS9.tb=tb;
  if(yid){
   o+='<div class="adt s9">'+[["year","Whole year"]].concat(us.map(function(u){return [u.id,u.name]})).concat(lo.length?[["loose","Other modules"]]:[]).map(function(t){return '<div class="pill'+(t[0]===tb?' on':'')+'" onclick="AS9.tb=\''+t[0]+'\';renderAdmin()">'+h(t[1])+'</div>'}).join("")+'</div>';
   o+='<div class="cg9">';
   if(tb==="year")o+=cardB9(yid,"Whole year","Every unit and module",null,null);
   else if(tb==="loose")lo.forEach(function(m){o+=cardB9(yid,m.name,"Module",null,m.id)});
   else{var u=us.filter(function(x){return x.id===tb})[0];o+=cardB9(yid,u.name,"Whole unit",u.id,null);ms.filter(function(m){return m.unit_id===tb}).forEach(function(m){o+=cardB9(yid,m.name,"Module",null,m.id)})}
   o+='</div>'}
 }
 return o}
function kB9(y,p,u,m){return y+"-"+p+"-"+(u||"x")+"-"+(m||"x")}
function durT9(n){return n==1?"1 month":n==12?"1 year":n+" months"}
function cardB9(yid,lab,tag,uid,mid){return '<div class="cd9"><div class="ch9"><b>'+h(lab)+'</b><small>'+tag+'</small></div>'+lineB9(yid,"qbank","Question bank",uid,mid)+lineB9(yid,"lessons","Lessons",uid,mid)+'</div>'}
function mchg9(k,v){var p=$("ac-pp-"+k),w=$("ac-w-"+k);if(p)p.style.display=v==="paid"?"":"none";if(w)w.style.display=v==="window"?"":"none"}
function lineB9(yid,pr,nm,uid,mid){var b=bOf9(AS9.fac,yid,pr,uid,mid),m=b?mode9(b):((uid||mid)?"off":"paid"),k=kB9(yid,pr,uid,mid),d0=function(s){return s?String(s).slice(0,10):""},a="'"+yid+"','"+pr+"'",z=",'"+(uid||"")+"','"+(mid||"")+"'",dm=b&&b.duration_months||12;
 return '<div class="ln9"><div class="lt9"><span>'+nm+'</span>'+(b?'<i class="sv9">Saved</i>':'')+'</div><div class="lr9"><select id="ac-m-'+k+'" onchange="mchg9(\''+k+'\',this.value)"><option value="paid"'+(m==="paid"?" selected":"")+'>Paid</option><option value="forever"'+(m==="forever"?" selected":"")+'>Free forever</option><option value="window"'+(m==="window"?" selected":"")+'>Free for a period</option><option value="off"'+(m==="off"?" selected":"")+'>Not sold</option></select>'
 +'<span id="ac-pp-'+k+'" class="pp9" style="'+(m==="paid"?"":"display:none")+'"><input id="ac-p-'+k+'" type="number" min="0" value="'+(b&&b.price_da!=null?b.price_da:"")+'" placeholder="Price DA"><select id="ac-d-'+k+'"><option value="1"'+(dm==1?" selected":"")+'>1 month</option><option value="6"'+(dm==6?" selected":"")+'>6 months</option><option value="12"'+(dm==12?" selected":"")+'>1 year</option></select></span></div>'
 +'<div class="lw9" id="ac-w-'+k+'" style="'+(m==="window"?"":"display:none")+'"><label>From<input id="ac-f-'+k+'" type="date" value="'+d0(b&&b.free_from)+'"></label><label>Until<input id="ac-t-'+k+'" type="date" value="'+d0(b&&b.free_until)+'"></label></div>'
 +'<div class="lb9"><div class="btn pri sm" onclick="saveB9('+a+',0'+z+')">Save</div><span class="la9" onclick="saveB9('+a+',1'+z+')">Save for all faculties</span></div></div>'}
function delB9(facs,yid,prod,uid,mid){var sc=mid?"module":uid?"unit":"year",q=cl().from("bundles").delete().in("faculty",facs).eq("year_id",yid).eq("product",prod).eq("scope",sc);q=uid?q.eq("unit_id",uid):q.is("unit_id",null);q=mid?q.eq("module_id",mid):q.is("module_id",null);return q}
function removeB9(yid,prod,uid,mid){if(!confirm("Stop selling this separately? Students who already paid keep their access."))return;delB9([AS9.fac],yid,prod,uid||null,mid||null).then(function(r){if(r.error)return toast(r.error.message,"clock","#ff6b6b");toast("Removed","chk","#7ee08a");AS9.open="";loadBundles9()})}
function saveB9(yid,prod,all,uid,mid){uid=uid||null;mid=mid||null;var k=kB9(yid,prod,uid,mid),m=$("ac-m-"+k).value,pr=$("ac-p-"+k).value,dm=parseInt($("ac-d-"+k).value,10)||12,ff=$("ac-f-"+k).value,ft=$("ac-t-"+k).value;
 if(m==="window"&&(!ff||!ft))return toast("Choose the start and end dates","flag","#ffd166");
 if(m==="paid"&&pr==="")return toast("Enter the price in DA","flag","#ffd166");
 if(all&&!confirm("Apply this to every faculty?"))return;
 var facs=all?FAC.concat(["Other"]):[AS9.fac];
 if(m==="off")return delB9(facs,yid,prod,uid,mid).then(function(r){if(r.error)return toast(r.error.message,"clock","#ff6b6b");toast("Not sold","chk","#7ee08a");loadBundles9()});
 var sc=mid?"module":uid?"unit":"year",row={year_id:yid,product:prod,scope:sc,unit_id:uid,module_id:mid,price_da:m==="paid"?Math.max(0,parseInt(pr,10)||0):null,duration_months:m==="paid"?dm:null,access_until:null,free_forever:m==="forever",free_from:m==="window"?new Date(ff+"T00:00:00").toISOString():null,free_until:m==="window"?new Date(ft+"T23:59:59").toISOString():null,updated_at:new Date().toISOString()};
 delB9(facs,yid,prod,uid,mid).then(function(r){if(r.error)throw r.error;return cl().from("bundles").insert(facs.map(function(f){return Object.assign({faculty:f},row)})).select()}).then(function(r){if(r.error)throw r.error;toast("Saved","chk","#7ee08a");loadBundles9()}).catch(function(e){toast((e&&e.message)||"Could not save","clock","#ff6b6b")})}
function saveSet9(){var a=$("st-rip").value.trim(),b=$("st-note").value.trim(),hp=$("st-help").value.trim();Promise.all([cl().from("app_settings").update({value:hp}).eq("key","help_url").select(),cl().from("app_settings").update({value:a}).eq("key","baridimob_rip").select(),cl().from("app_settings").update({value:b}).eq("key","payment_note").select(),cl().from("app_settings").update({value:String(parseInt($("st-pmin").value)||3000)}).eq("key","payout_min").select(),cl().from("app_settings").update({value:String(parseInt($("st-gmin").value)||15)}).eq("key","gift_min_answers").select()]).then(function(rs){var er=rs.filter(function(r){return r.error})[0];if(er)return toast(er.error.message,"clock","#ff6b6b");toast("Saved","chk","#7ee08a");loadBundles9()})}
/* --- Studio: Payments tab --- */
function loadPay9(quiet){if(!cl()||!DB.role)return;cl().rpc("ref_users").then(function(r){AS9.ru=(r&&r.data)||{};if(AD.tab==="pay")renderAdmin()});cl().from("enrollments").select("*").order("submitted_at",{ascending:false}).limit(300).then(function(r){AS9.pay=(r&&r.data)||[];var n=AS9.pay.filter(function(x){return x.status==="pending"}).length,ch=n!==AS9.np;AS9.np=n;if(AD.tab==="pay"||(ch&&!AS.ed&&!$("admin").classList.contains("gone")))renderAdmin()})}
function payTab9(){if(AS9.pay===null){loadPay9();return '<div class="adc"><p class="sub">Loading\u2026</p></div>'}
 var f=AS9.pf,l=AS9.pay.filter(function(x){return f==="all"||x.status===f}).sort(function(a,b){if(a.status==='pending'&&b.status==='pending')return new Date(b.poked_at||b.submitted_at)-new Date(a.poked_at||a.submitted_at);return 0}),cnt=function(s){return AS9.pay.filter(function(x){return x.status===s}).length};
 var o='<div class="adc"><h3>Payments</h3><div class="adt" style="padding:0;margin:0">'+[["pending","Waiting"],["active","Approved"],["rejected","Rejected"],["all","All"]].map(function(t){return '<div class="pill'+(f===t[0]?" on":"")+'" onclick="AS9.pf=\''+t[0]+'\';renderAdmin()">'+t[1]+(t[0]!=="all"?" ("+cnt(t[0])+")":"")+'</div>'}).join("")+'</div></div><div class="adc">';
 o+=l.map(function(x){var y=yOf(x.year_id);return '<div class="sr7"><div class="tt"><b style="font-size:16px">'+h(x.email)+'</b>'+(AS9.ru&&AS9.ru[x.user_id]?' <span class="pill8 ok">via '+h(AS9.ru[x.user_id])+'</span>':'')+(x.status==="pending"&&x.poke_count?' <span class="pill8 w">Reminder \u00d7'+x.poke_count+'</span>':'')+'<span>'+h(x.faculty)+' \u00b7 '+h(y?y.name:"")+' \u00b7 '+(x.product==="lessons"?"Lessons":"Question bank")+' \u00b7 '+h(pscope9(x))+' \u00b7 '+dzd9(x.amount)+' \u00b7 '+dt9(x.submitted_at)+(x.status==="active"&&x.expires_at?' \u00b7 until '+dt9(x.expires_at):'')+(x.reason?' \u00b7 '+h(x.reason):'')+'</span></div><div class="acts"><span class="pill8 '+(x.status==="active"?"ok":x.status==="pending"?"w":"")+'">'+(x.status==="active"?"Approved":x.status==="pending"?"Waiting":"Rejected")+'</span><div class="btn sec sm" onclick="viewRc9(\''+x.id+'\')">Receipt</div>'+(x.status!=="active"?'<div class="btn pri sm" onclick="decide9(\''+x.id+'\',1)">Approve</div>':'')+(x.status==="pending"?'<div class="btn sec sm" style="color:var(--bad);border-color:var(--bad)" onclick="decide9(\''+x.id+'\',0)">Reject</div>':'')+'</div></div>'}).join("")||'<p class="sub">Nothing here.</p>';
 return o+'</div>'}
function pscope9(x){if(x.module_id){var m=DB.modules.filter(function(z){return z.id===x.module_id})[0];return (m?m.name:"Module")+" (module)"}if(x.unit_id){var u=DB.units.filter(function(z){return z.id===x.unit_id})[0];return (u?u.name:"Unit")+" (unit)"}return "Whole year"}
function viewRc9(id){var x=AS9.pay.filter(function(r){return r.id===id})[0];if(!x||!x.receipt_path)return;cl().storage.from("receipts").createSignedUrl(x.receipt_path,300).then(function(r){if(r.error)return toast(r.error.message,"clock","#ff6b6b");ov9('<h2 style="margin-bottom:4px">'+h(x.email)+'</h2><p class="sub" style="margin-bottom:10px">'+dzd9(x.amount)+' \u00b7 '+h(x.faculty)+'</p><img src="'+r.data.signedUrl+'" style="width:100%;border-radius:10px;border:1px solid var(--line)"><div class="pw9x"><span onclick="closeOv9()">Close</span></div>')})}
function decide9(id,ok){var x=AS9.pay.filter(function(r){return r.id===id})[0];if(!x)return;var upd;
 if(ok){var b=bOf9(x.faculty,x.year_id,x.product,x.unit_id,x.module_id),finish=function(){var ex=null;if(b&&b.duration_months){var d=new Date(),cur=AS9.pay.filter(function(e){return e.user_id===x.user_id&&e.id!==x.id&&e.status==="active"&&e.product===x.product&&e.scope===x.scope&&(e.unit_id||null)===(x.unit_id||null)&&(e.module_id||null)===(x.module_id||null)&&e.expires_at&&new Date(e.expires_at)>d}).map(function(e){return new Date(e.expires_at)}).sort(function(a,b){return b-a})[0];if(cur)d=cur;d.setMonth(d.getMonth()+b.duration_months);ex=d.toISOString()}else if(b&&b.access_until)ex=new Date(b.access_until+"T23:59:59").toISOString();return cl().from("enrollments").update({status:"active",expires_at:ex,reason:null,decided_at:new Date().toISOString(),decided_by:mail9()}).eq("id",id).select()};
  upd=(AS9.bundles===null?cl().from("bundles").select("*").then(function(r){AS9.bundles=(r&&r.data)||[];b=bOf9(x.faculty,x.year_id,x.product,x.unit_id,x.module_id)}):Promise.resolve()).then(finish)}
 else{var rs=prompt("Why is it rejected? (the student will read this)","The screenshot is unclear or the amount is wrong");if(rs===null)return;upd=cl().from("enrollments").update({status:"rejected",reason:rs,decided_at:new Date().toISOString(),decided_by:mail9()}).eq("id",id).select()}
 upd.then(function(r){if(r.error)return toast(r.error.message,"clock","#ff6b6b");toast(ok?"Approved":"Rejected","chk","#7ee08a");loadPay9()})}

function filt9(v){AS9.q=v;v=(v||"").toLowerCase();[].forEach.call(document.querySelectorAll(".fr9"),function(e){e.style.display=e.getAttribute("data-n").indexOf(v)>-1?"":"none"})}
var _dp9=dailyPair;dailyPair=function(){if(!(AC9.locked&&!isAdm()))return _dp9();var f=[];Q.forEach(function(a,s){a.forEach(function(d,q){if(!isLk9(d))f.push([s,q])})});return f.length?f[Math.floor(Date.now()/864e5)%f.length]:_dp9()};

/* ---------- v10: lessons as a second product (HTML import, preview, lock) ---------- */
DB.arts={};DB.prev={};DB.tried={};var HT9={},IMG9={};
function lunl9(){return (typeof isAdm==="function"&&isAdm())||!!AC9.lun}
function lesRow9(u,m,l){var mn=MODS[m],lt=String(l).toLowerCase();return DB.lessons.filter(function(x){var md=mOf(x.module_id);return (x.title||"").toLowerCase()===lt&&md&&md.name===mn})[0]||null}
function fetchArt9(id){DB.tried[id]=1;var c=cl();if(!c)return Promise.resolve();
 return Promise.all([c.from("lesson_articles").select("body").eq("lesson_id",id).maybeSingle(),c.from("lesson_previews").select("body").eq("lesson_id",id).maybeSingle()]).then(function(r){if(r[0]&&r[0].data)DB.arts[id]=r[0].data.body;if(r[1]&&r[1].data)DB.prev[id]=r[1].data.body;if(S.v==="lsn")render();if(AS.ed&&AS.ed.id===id&&!AS.ed.d._imp)renderAdmin()},function(){})}
function mapHtml9(mp){var u=mp&&mp.url;if(!u||!/^https:\/\//i.test(u))return "";return '<a class="la-mapc" href="'+h(u)+'" target="_blank" rel="noopener noreferrer"><span class="mi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="2.5"/><circle cx="5" cy="5" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="18" r="2"/><path d="M10 10.5 6.4 6.4M14 10.5l3.6-3M10 13.5l-3.6 4M14 13.5l3.6 3"/></svg></span><span class="mt"><b>Open the mind map</b><small>Opens in a new tab, full screen</small></span><span class="mg">Open</span></a>'}
function lmod9(A){var r=DB.lessons.filter(function(x){return x.id===A.rid})[0];return r?r.module_id:""}
function lockHtml9(A){var hs=(A.heads||[]).slice(1);return '<div class="la-lock"><div class="ll-i">'+LOCK9+'</div><b>Unlock the full lesson</b><p>'+(hs.length?'The rest of this lesson covers:':'Get the full lesson with tables, images and the mind map.')+'</p>'+(hs.length?'<ul>'+hs.map(function(x){return '<li>'+h(x)+'</li>'}).join("")+'</ul>':'')+'<div class="ln-btn pri" onclick="showPay9({product:\'lessons\',mod:\''+lmod9(A)+'\'})">Unlock lessons</div></div>'}
var _lb9=lesBuild;
lesBuild=function(u,m,l){var A=_lb9(u,m,l),r=lesRow9(u,m,l);if(!r)return A;var body=DB.arts[r.id],lock=false;if(!body&&DB.prev[r.id]){body=DB.prev[r.id];lock=true}if(!body)return A;
 A.lead=body.lead||A.lead;A.facts=body.facts||[];A.authored=true;A.mins=body.mins;A.rid=r.id;A.heads=body.heads||[];
 A.sections=(body.sections||[]).map(function(x,i){if(x.html!==undefined){var k=r.id+":"+i;HT9[k]=x.html;return {h:x.h,p:["\u2063H:"+k]}}return x});
 if(body.map&&!lock&&mapHtml9(body.map)){HT9[r.id+":map"]=mapHtml9(body.map);A.sections.push({h:"Mind map",p:["\u2063H:"+r.id+":map"]})}
 if(lock){HT9[r.id+":lock"]=lockHtml9(A);A.sections.push({h:"Full lesson",p:["\u2063H:"+r.id+":lock"]})}
 return A};
var _lm9=lesMins;lesMins=function(A){return A&&A.mins?A.mins:_lm9(A)};
var _la9=lsnArticle;
lsnArticle=function(u,m,l){var r=lesRow9(u,m,l);if(r&&!DB.tried[r.id]){fetchArt9(r.id);return '<div class="ln"><div class="la-wrap"><div class="la-bc"><a onclick="openLsn('+u+')">Lessons</a><span>\u203a</span><span>'+h(l)+'</span></div><p class="sub" style="padding:30px 4px">Opening the lesson\u2026</p></div></div>'}
 var o=_la9(u,m,l);o=o.replace(/<p>\u2063H:([^<]+)<\/p>/g,function(_,k){return '<div class="la-h">'+(HT9[k]||"")+'</div>'});return decor9(o,r)};
var _rlp9=renderLessonPage;renderLessonPage=function(){_rlp9();hydrate9()};
function hydrate9(){var im=[].slice.call(document.querySelectorAll("img[data-lm]"));if(!im.length||!cl())return;
 var need=[];im.forEach(function(i){var p=i.getAttribute("data-lm");if(!IMG9[p]&&need.indexOf(p)<0)need.push(p)});
 var go=function(){im.forEach(function(i){var u=IMG9[i.getAttribute("data-lm")];if(u)i.src=u})};if(!need.length)return go();
 cl().storage.from("lesson-media").createSignedUrls(need,3600).then(function(r){(r.data||[]).forEach(function(x){if(x.signedUrl)IMG9[x.path]=x.signedUrl});go()})}
/* --- cleaning pasted HTML --- */
var OKT9={H3:1,H4:1,H5:1,P:1,UL:1,OL:1,LI:1,STRONG:1,EM:1,B:1,I:1,U:1,BR:1,TABLE:1,THEAD:1,TBODY:1,TFOOT:1,TR:1,TH:1,TD:1,CAPTION:1,COLGROUP:1,COL:1,DIV:1,SPAN:1,A:1,IMG:1,FIGURE:1,FIGCAPTION:1,BLOCKQUOTE:1,HR:1,SMALL:1,CODE:1,SUP:1,SUB:1,MARK:1};
var DROP9={SCRIPT:1,STYLE:1,IFRAME:1,OBJECT:1,EMBED:1,FORM:1,LINK:1,META:1,NAV:1,HEADER:1,FOOTER:1,INPUT:1,BUTTON:1,SELECT:1,TEXTAREA:1,SVG:1,CANVAS:1,VIDEO:1,AUDIO:1,NOSCRIPT:1,TITLE:1,HEAD:1};
var CLS9={callout:"cb b",x:"cb b",base1:"cb b",y:"cb t",base2:"cb t",base3:"cb a",trap:"cb r",note:"cb p",small:"small",tag:"tag9",fig:"fig",red:"r",green:"t",amber:"a",yellow:"a",purple:"p",figure:"fig",r:"r",l:"l",cb:"cb",b:"b",t:"t",a:"a",p:"p"};
function clean9(src,pend){var d=new DOMParser().parseFromString("<body>"+src+"</body>","text/html");
 function unwrap(e){while(e.firstChild)e.parentNode.insertBefore(e.firstChild,e);e.parentNode.removeChild(e)}
 function walk(n){[].slice.call(n.children).forEach(function(e){var t=e.tagName;if(DROP9[t]){e.parentNode.removeChild(e);return}
  if(e.classList&&e.classList.contains("maplink")){e.parentNode.removeChild(e);return}
  walk(e);
  if(!OKT9[t]){if(t==="H1"||t==="H2"){var h3=d.createElement("h3");while(e.firstChild)h3.appendChild(e.firstChild);e.parentNode.replaceChild(h3,e)}else unwrap(e);return}
  var cls=[],tk=(e.getAttribute("class")||"").split(/\s+/);if(/\b(x|y|base1|base2|base3|trap|note|red|green|amber|yellow|purple)\b/.test(tk.join(" ")))tk=tk.filter(function(c){return c!=="callout"});var pm=/\b(panel|node|badge)\b/.test(tk.join(" ")),PM={flow:"fl9",node:"nd9",arrow:"fa9",cols:"cs9",panel:"pn9",badge:"bg9",success:"bs9",info:"bi9",danger:"bd9"},PC={blue:"pb9",green:"pg9",gray:"gy9",red:"pr9"};tk.forEach(function(c){var v=PM[c]||(pm&&PC[c])||CLS9[c];if(v)v.split(" ").forEach(function(z){if(cls.indexOf(z)<0)cls.push(z)})});
  var keep={};if(t==="A"){var hr=e.getAttribute("href")||"";if(/^https?:\/\//i.test(hr)){keep.href=hr;keep.target="_blank";keep.rel="noopener noreferrer"}else{unwrap(e);return}}
  if(t==="IMG"){var sr=e.getAttribute("src")||"",lm=e.getAttribute("data-lm")||"";if(/^[0-9a-f-]{36}\/[\w.\-]+$/i.test(lm))keep["data-lm"]=lm;else if(/^data:image\//i.test(sr)&&pend){pend.push(sr);keep["data-pend"]=String(pend.length-1)}else if(/^https:\/\//i.test(sr))keep.src=sr;else{e.parentNode.removeChild(e);return}keep.alt=(e.getAttribute("alt")||"").slice(0,200);keep.loading="lazy"}
  if(t==="TD"||t==="TH"){["colspan","rowspan"].forEach(function(a){var v=e.getAttribute(a);if(/^\d{1,2}$/.test(v||""))keep[a]=v})}
  [].slice.call(e.attributes).map(function(a){return a.name}).forEach(function(a){e.removeAttribute(a)});
  Object.keys(keep).forEach(function(a){e.setAttribute(a,keep[a])});if(cls.length)e.setAttribute("class",cls.join(" "))})}
 walk(d.body);return d.body.innerHTML.trim()}
function txt9(html){var d=document.createElement("div");d.innerHTML=html;return (d.textContent||"")}
function words9(b){var w=0;(b.sections||[]).forEach(function(s){w+=(s.html!==undefined?txt9(s.html):((s.p||[]).join(" ")+" "+(s.ul||[]).join(" "))).split(/\s+/).filter(Boolean).length});return w}
function parseLesson9(src){try{var r=parse9(src);if(r.body.sections.length||r.body.map)return r}catch(e){}
 var t=String(src||"").replace(/<(script|style)[\s\S]*?<\/\1>/gi," ").replace(/<[^>]+>/g," ").replace(/&nbsp;/g," ").replace(/\s+\n/g,"\n").trim(),ps=t.split(/\n\s*\n|\n/).map(function(x){return x.trim()}).filter(Boolean),body={lead:"",facts:[],sections:[{h:"Lesson",html:ps.map(function(x){return "<p>"+h(x)+"</p>"}).join("")||"<p></p>"}]};body.mins=Math.max(2,Math.round(words9(body)/190));return {title:"",body:body,pend:[]}}
function parse9(src){var d=new DOMParser().parseFromString(src,"text/html"),pend=[],q=function(x){return d.querySelector(x)},out=[],mapUrl=null,
  title=((q(".hero h1")||q("h1")||{}).textContent||"").trim(),lead=((q(".hero p")||{}).textContent||"").trim();
 function byH2(root){var res=[],cur=null,first=true;[].slice.call(root.childNodes).forEach(function(e){if(e.nodeType!==1){if(cur&&e.nodeType===3&&e.textContent.trim())cur.appendChild(e.cloneNode(true));return}
   if(e.tagName==="H2"){cur=d.createElement("section");cur.appendChild(e.cloneNode(true));res.push(cur)}
   else if(/^(HEADER|NAV|FOOTER|SCRIPT|STYLE)$/.test(e.tagName)||(e.tagName==="H1"&&!cur)){}
   else if(!cur&&e.querySelector&&e.querySelector("h2")){res=res.concat(byH2(e))}
   else if(cur)cur.appendChild(e.cloneNode(true));else{cur=d.createElement("section");cur.appendChild(e.cloneNode(true));res.push(cur)}});return res}
 var secs=[];[].slice.call(d.querySelectorAll("section")).forEach(function(sc){if(sc.parentNode.closest&&sc.parentNode.closest("section"))return;secs=secs.concat(sc.querySelectorAll("h2").length>1?byH2(sc):[sc])});
 if(!secs.length)secs=byH2(d.body);
 if(!secs.length&&d.body.innerHTML.trim()){var w=d.createElement("section");w.innerHTML=d.body.innerHTML;secs=[w]}
 secs.forEach(function(s){var h2=s.querySelector("h2"),hn=h2?h2.textContent.trim():"";
  if(/mind\s?map/i.test(hn)||s.querySelector(".maplink")){var a=s.querySelector('a[href^="https://"]:not(.maplink)');if(a)mapUrl=a.getAttribute("href");return}
  if(h2)h2.parentNode.removeChild(h2);var html=clean9(s.innerHTML,pend);if(!txt9(html).trim()&&html.indexOf("<img")<0)return;out.push({h:hn||(out.length?"Section":"Overview"),html:html})});
 var body={lead:lead,facts:[],sections:out};if(mapUrl)body.map={url:mapUrl};body.mins=Math.max(2,Math.round(words9(body)/190));
 return {title:title,body:body,pend:pend}}
function mapFromHtml9(src){var d=new DOMParser().parseFromString(src,"text/html"),f=d.querySelector("iframe[src^='https://']"),a=d.querySelector("a[href^='https://']:not(.maplink)");return f?f.getAttribute("src"):(a?a.getAttribute("href"):"")}
/* --- Studio: import card in the lesson editor --- */
function readF9(f,cb){var r=new FileReader();r.onload=function(){cb(String(r.result))};r.readAsText(f)}
function setImp9(p){var d=AS.ed.d;syncEd();var old=d._imp?d._imp.body:{};d._imp={body:Object.assign({lead:"",facts:[],sections:[]},old,p.body),pend:p.pend||[]};if(p.title&&!(d.title||"").trim())d.title=p.title;renderAdmin()}
function impFile9(i){var f=i.files&&i.files[0];if(!f)return;toast("Reading "+f.name+"\u2026","chk","#7ee08a");readF9(f,function(t){try{var p=parseLesson9(t);setImp9(p);toast(p.body.sections.length+" sections ready","chk","#7ee08a")}catch(e){toast("Could not read that file: "+((e&&e.message)||"unknown error"),"clock","#ff6b6b")}i.value=""})}
function impPaste9(){var t=$("imp-t").value;if(!t.trim())return toast("Paste the lesson HTML first","flag","#ffd166");try{var p=parseLesson9(t);setImp9(p);toast(p.body.sections.length+" sections ready","chk","#7ee08a")}catch(e){toast("Could not read that HTML: "+((e&&e.message)||"unknown error"),"clock","#ff6b6b")}}
function impMapFile9(i){var f=i.files&&i.files[0];if(!f)return;readF9(f,function(t){var u=mapFromHtml9(t);if(!u)return toast("No mind map link found in that file","flag","#ffd166");setImp9({body:{map:{url:u}}})})}
function impMapUrl9(){var u=($("imp-mu").value||"").trim();if(!/^https:\/\//i.test(u))return toast("The link must start with https://","flag","#ffd166");setImp9({body:{map:{url:u}}})}
function impMapClear9(){var d=AS.ed.d;syncEd();if(d._imp)delete d._imp.body.map;renderAdmin()}
function impDelSec9(i){syncEd();AS.ed.d._imp.body.sections.splice(i,1);renderAdmin()}
function impImg9(i,pos,inp){var f=inp.files&&inp.files[0];if(!f)return;var E=AS.ed;if(!E.id)return toast("Save the lesson first, then open it again to add images","flag","#ffd166");
 var ext=(f.name.split(".").pop()||"jpg").toLowerCase().replace(/[^a-z0-9]/g,"").slice(0,4)||"jpg",path=E.id+"/"+Date.now()+"-"+Math.floor(Math.random()*1e4)+"."+ext;
 imgFit9(f).then(function(f2){return cl().storage.from("lesson-media").upload(path,f2,{contentType:f2.type||f.type||"image/jpeg"})}).then(function(r){if(r.error)return toast(r.error.message,"clock","#ff6b6b");syncEd();var s=E.d._imp.body.sections[i],fg='<figure class="fig'+(pos==="side"?" r":"")+'"><img data-lm="'+path+'" alt=""></figure>';s.html=pos==="side"?fg+s.html:s.html+fg;IMG9[path]=URL.createObjectURL(f);renderAdmin();toast("Image added","chk","#7ee08a")})}
var _ed10=editor7;editor7=function(){var E=AS.ed;if(E&&E.t==="lessons"&&E.id&&!E.d._imp){if(DB.arts[E.id]&&DB.arts[E.id].sections&&DB.arts[E.id].sections.some(function(s){return s.html!==undefined})){E.d._imp={body:JSON.parse(JSON.stringify(DB.arts[E.id])),pend:[]}}else if(!DB.tried[E.id])fetchArt9(E.id)}
 var o=_ed10();try{if(E&&E.t==="lessons"){var im=E.d._imp,b=im&&im.body;
  var ic0='<div class="adc ed7"><h3>Import a finished lesson</h3><p class="sub" style="margin-bottom:8px">Choose the lesson .html file or paste its HTML. It is cleaned, split into sections and shown in the BAMS lesson layout. Importing again replaces the sections.</p><label>Lesson file</label><input type="file" onchange="impFile9(this)" class="pw9f"><label>Or paste the HTML</label><textarea id="imp-t" rows="4" placeholder="Paste the lesson HTML here"></textarea><div class="adr"><div class="btn sec sm" onclick="impPaste9()">Read pasted HTML</div></div>';
  ic0+='<label>Mind map (file or link)</label><input type="file" accept=".html,.htm" onchange="impMapFile9(this)" class="pw9f"><input id="imp-mu" placeholder="https://\u2026 link to the mind map" value="'+esc(b&&b.map?b.map.url:"")+'" style="margin-top:6px"><div class="adr"><div class="btn sec sm" onclick="impMapUrl9()">Use this link</div>'+(b&&b.map?'<div class="btn sec sm" onclick="impMapClear9()">Remove the map</div>':'')+'</div>';
  if(b){ic0+='<hr style="border:0;border-top:1px solid var(--line);margin:14px 0"><b>'+(b.sections||[]).length+' sections ready'+(b.map?" \u00b7 mind map attached":"")+'</b><p class="sub" style="margin:4px 0 8px">Students who have not paid see the first section only. Save the lesson to publish your changes.</p>'+(b.sections||[]).map(function(s,i){var w=s.html!==undefined?txt9(s.html).split(/\s+/).filter(Boolean).length:0;return '<div class="sr7"><div class="tt"><b style="font-size:16px">'+(i+1)+". "+h(s.h)+'</b><span>'+w+' words'+((s.html||"").indexOf("<img")>-1?" \u00b7 has images":"")+'</span></div><div class="acts"><label class="btn sec sm">Image beside<input type="file" accept="image/*" hidden onchange="impImg9('+i+',\'side\',this)"></label><label class="btn sec sm">Image below<input type="file" accept="image/*" hidden onchange="impImg9('+i+',\'below\',this)"></label><div class="btn sec sm" onclick="impDelSec9('+i+')">Remove</div></div></div>'}).join("")}
  ic0+='</div>';o=inject9(o,ic0)}}catch(e){}return o};
async function uploadPend9(id,imp){if(!imp||!imp.pend||!imp.pend.length)return;var secs=imp.body.sections||[];
 for(var i=0;i<imp.pend.length;i++){var du=imp.pend[i],mt=/^data:(image\/[a-z+.-]+)/i.exec(du),ext=(mt?mt[1].split("/")[1]:"png").replace(/[^a-z0-9]/gi,"").slice(0,4),path=id+"/"+Date.now()+"-"+i+"."+ext;
  try{var bl=await (await fetch(du)).blob();bl=await imgFit9(bl);var r=await cl().storage.from("lesson-media").upload(path,bl,{contentType:bl.type||"image/png"});if(!r.error)secs.forEach(function(s){if(s.html)s.html=s.html.split('data-pend="'+i+'"').join('data-lm="'+path+'"')})}catch(e){}}
 imp.pend=[]}
function noImg9(s){if(s.html===undefined)return s;return {h:s.h,html:s.html.replace(/<figure[\s\S]*?<\/figure>/g,"").replace(/<img[^>]*>/g,"")}}
function pushArt9(id,body){body.mins=Math.max(2,Math.round(words9(body)/190));
 var prev={lead:body.lead||"",facts:body.facts||[],sections:(body.sections||[]).slice(0,1).map(noImg9),heads:(body.sections||[]).map(function(s){return s.h}),mins:body.mins},now=new Date().toISOString();
 return Promise.all([cl().from("lesson_articles").upsert({lesson_id:id,body:body,updated_at:now}),cl().from("lesson_previews").upsert({lesson_id:id,body:prev,updated_at:now})]).then(function(rs){var e=rs.filter(function(r){return r.error})[0];if(e)throw e.error})}
function saveLesson9(E,row,d){var oldM=E.id?((DB.lessons.filter(function(x){return x.id===E.id})[0]||{}).module_id):null,q=E.id?cl().from("lessons").update(row).eq("id",E.id).select():cl().from("lessons").insert(row).select();
 return q.then(function(r){if(r.error){toast(r.error.message||"Could not save","clock","#ff6b6b");return}var les=r.data&&r.data[0];if(!les){toast("Could not save","clock","#ff6b6b");return}
  var body=d._imp?d._imp.body:d._art;
  var fin=function(){var mv=(E.id&&oldM&&oldM!==row.module_id)?Promise.all([cl().from("questions").update({module_id:row.module_id}).eq("lesson_id",les.id),cl().from("documents").update({module_id:row.module_id}).eq("lesson_id",les.id)]):Promise.resolve();toast("Saved in "+locPath9(row.module_id),"chk","#7ee08a");return mv.then(fin2)},fin2=function(){delete DB.arts[les.id];delete DB.prev[les.id];delete DB.tried[les.id];AS.ed=null;AS.top=1;return cloudRefresh().then(function(){renderAdmin()})};
  if(!body)return fin();
  return uploadPend9(les.id,d._imp).then(function(){return pushArt9(les.id,body)}).then(fin,function(e){toast((e&&e.message)||"The lesson text could not be saved","clock","#ff6b6b")})},function(e){toast((e&&e.message)||"Could not save","clock","#ff6b6b")})}

/* --- lesson editor: choose where the lesson lives --- */
function locPath9(mid){var m=mid?mOf(mid):null;if(!m)return "";var y=yOf(m.year_id),u=m.unit_id?uOf(m.unit_id):null;return (y?y.name:"")+(u?" \u203a "+u.name:"")+" \u203a "+m.name}
function locCard9(d){var mm=d.module_id?mOf(d.module_id):null;if(d._ly===undefined){d._ly=mm?mm.year_id:"";d._lu=mm?(mm.unit_id||"none"):""}
 if(d._ly&&!d._lu&&!DB.units.some(function(u){return u.year_id===d._ly}))d._lu="none";
 var ys=yrs9(),us=d._ly?sortP9(DB.units.filter(function(u){return u.year_id===d._ly})):[],lo=d._ly&&DB.modules.some(function(m){return m.year_id===d._ly&&!m.unit_id}),
  ms=d._ly&&d._lu?sortP9(DB.modules.filter(function(m){return m.year_id===d._ly&&(d._lu==="none"?!m.unit_id:m.unit_id===d._lu)})):[],
  op=function(a,v){return a.map(function(x){return '<option value="'+x[0]+'"'+(x[0]===v?" selected":"")+'>'+h(x[1])+'</option>'}).join("")};
 return '<div class="loc9"><div class="loc9p">'+(d.module_id?'This lesson is in <b>'+h(locPath9(d.module_id))+'</b>':'<b>Choose where this lesson goes</b>')+'</div><div class="loc9g"><label>Year<select onchange="ly9(this.value)"><option value="">Choose a year</option>'+op(ys.map(function(y){return [y.id,y.name]}),d._ly)+'</select></label><label>Unit<select onchange="lu9(this.value)"><option value="">'+(d._ly?"Choose a unit":"Choose a year first")+'</option>'+op(us.map(function(u){return [u.id,u.name]}).concat(lo?[["none","Modules without a unit"]]:[]),d._lu)+'</select></label><label>Module<select onchange="lm9(this.value)"><option value="">'+(d._lu?"Choose a module":"Choose a unit first")+'</option>'+op(ms.map(function(m){return [m.id,m.name]}),d.module_id)+'</select></label></div></div>'}
function ly9(v){syncEd();var d=AS.ed.d;d._ly=v;d._lu="";d.module_id="";renderAdmin()}
function lu9(v){syncEd();var d=AS.ed.d;d._lu=v;d.module_id="";renderAdmin()}
function lm9(v){syncEd();AS.ed.d.module_id=v;renderAdmin()}
/* --- lessons that have an article but no questions yet still show in the Lessons tab --- */
var _lx9=lessons;lessons=function(s,m){var o=_lx9(s,m);if(!(DB.lessons&&DB.lessons.length)||m==null||s==null||typeof SUBJ==="undefined"||!SUBJ[s])return o;var un=SUBJ[s][1],mn=MODS[m];DB.lessons.forEach(function(x){if(x.status!=="published"||x.article_status!=="published")return;var md=mOf(x.module_id);if(!md||md.name!==mn)return;var u=md.unit_id?uOf(md.unit_id):null,yy=yOf(md.year_id);if((u?u.name:(yy?yy.name:""))!==un)return;if(o.indexOf(x.title)<0)o.push(x.title)});return o};

/* --- admin: edit a lesson right on its page --- */
function decor9(o,r){if(!r||!(typeof isAdm==="function"&&isAdm()))return o;var b=DB.arts[r.id];if(!b||!b.sections)return o;var id=r.id,n=b.sections.length;
 o=o.replace(/<h2 id="lsn-s(\d+)">([\s\S]*?)<\/h2>/g,function(m0,i,t){i=+i;if(i>=n)return m0;return '<h2 id="lsn-s'+i+'">'+t+'<span class="ed9b"><i onclick="edSec9(\''+id+'\','+i+')">Edit</i><i onclick="mvSec9(\''+id+'\','+i+',-1)" title="Move up">\u2191</i><i onclick="mvSec9(\''+id+'\','+i+',1)" title="Move down">\u2193</i><i onclick="addSec9(\''+id+'\','+i+')">+ Section below</i><i class="bad" onclick="delSec9(\''+id+'\','+i+')">Delete</i></span></h2>'});
 o=o.replace('<h2 id="lsn-s0">','<div class="ed9bar"><span>Editing this lesson</span><i onclick="edLead9(\''+id+'\')">\u270e Edit intro</i><i onclick="edCard9(\''+id+'\')">\u270e Edit info card</i><i onclick="addSec9(\''+id+'\',-1)">+ Add section at top</i><i onclick="addSec9(\''+id+'\','+(n-1)+')">+ Add section at end</i></div><h2 id="lsn-s0">');
 o=o.replace('<h4>At a glance</h4>','<h4>At a glance<span class="ed9b" style="opacity:1"><i onclick="edCard9(\''+id+'\')">Edit</i></span></h4>');return o}
function secHtml9(s){if(s.html!==undefined)return s.html;var o="";(s.p||[]).forEach(function(p){o+="<p>"+h(p)+"</p>"});if(s.ul)o+="<ul>"+s.ul.map(function(i){return "<li>"+h(i)+"</li>"}).join("")+"</ul>";(s.ex||[]).forEach(function(e){o+="<p><b>"+h(e.stem)+"</b></p><p>Answer: "+h(e.ans)+"</p><p>"+h(e.why)+"</p>"});if(s.note)o+='<div class="cb b"><b>'+h(s.note.t)+"</b><p>"+h(s.note.x)+"</p></div>";return o}
function save9(id,msg){var L=$("left"),y=L?L.scrollTop:0,b=DB.arts[id];return pushArt9(id,b).then(function(){delete DB.prev[id];toast(msg||"Saved","chk","#7ee08a");render();if(L)L.scrollTop=y},function(e){toast((e&&e.message)||"Could not save","clock","#ff6b6b");delete DB.arts[id];delete DB.tried[id];render()})}
function busy9(){if(document.querySelector(".ed9")){toast("Save or cancel the open edit first","flag","#ffd166");return true}return false}
function edSec9(id,i){if(busy9())return;var b=DB.arts[id],s=b.sections[i],h2=$("lsn-s"+i);if(!h2)return;var nodes=[],n=h2.nextElementSibling;while(n&&n.tagName!=="H2"){nodes.push(n);n=n.nextElementSibling}
 var p=document.createElement("div");p.className="ed9";var tb=function(l,c,v,t){return '<span class="ed9k" title="'+t+'" onmousedown="event.preventDefault()" onclick="ex9(\''+c+'\''+(v?',\''+v+'\'':'')+')">'+l+'</span>'};
 p.innerHTML='<input id="ed9t" class="ed9ti" value="'+esc(s.h||"")+'"><div class="ed9tb">'+tb("<b>B</b>","bold","","Bold")+tb("<i>I</i>","italic","","Italic")+tb("Heading","formatBlock","h3","Sub-heading")+tb("Text","formatBlock","p","Normal text")+tb("\u2022 List","insertUnorderedList","","Bullet list")+tb("1. List","insertOrderedList","","Numbered list")+'<span class="ed9k" onmousedown="event.preventDefault()" onclick="exLink9()">Link</span><span class="ed9k" onmousedown="event.preventDefault()" onclick="exBox9(\'b\')">Note box</span><span class="ed9k" onmousedown="event.preventDefault()" onclick="exBox9(\'r\')">Trap box</span>'+tb("Clear","removeFormat","","Remove formatting")+'</div><div id="ed9c" class="ed9c la-h" contenteditable="true">'+secHtml9(s)+'</div><div class="ed9a"><div class="btn pri sm" onclick="edSave9(\''+id+'\','+i+')">Save</div><div class="btn sec sm" onclick="render()">Cancel</div></div>';
 h2.parentNode.insertBefore(p,h2);h2.style.display="none";nodes.forEach(function(x){x.style.display="none"});hydrate9();var c=$("ed9c");if(c)c.focus();p.scrollIntoView({block:"nearest"})}
function ex9(c,v){document.execCommand(c,false,v||null)}
function exLink9(){var u=prompt("Link address (https://...)");if(u&&/^https?:\/\//i.test(u))document.execCommand("createLink",false,u)}
function exBox9(k){var t=String(window.getSelection()||"").trim()||"Write the note here";document.execCommand("insertHTML",false,'<div class="cb '+k+'"><p>'+h(t)+"</p></div><p><br></p>")}
function edSave9(id,i){var b=DB.arts[id],c=$("ed9c").cloneNode(true);[].slice.call(c.querySelectorAll("img[data-lm]")).forEach(function(m){m.removeAttribute("src")});
 var html=clean9(c.innerHTML),t=($("ed9t").value||"").trim()||"Section";b.sections[i]={h:t,html:html||"<p></p>"};save9(id,"Section saved")}
function delSec9(id,i){if(busy9())return;var b=DB.arts[id];if(!confirm('Delete the section "'+b.sections[i].h+'"?'))return;b.sections.splice(i,1);save9(id,"Section deleted")}
function mvSec9(id,i,d){if(busy9())return;var b=DB.arts[id],j=i+d;if(j<0||j>=b.sections.length)return;var t=b.sections[i];b.sections[i]=b.sections[j];b.sections[j]=t;save9(id,"Moved")}
function addSec9(id,i){if(busy9())return;var b=DB.arts[id];b.sections.splice(i+1,0,{h:"New section",html:"<p>Write here\u2026</p>"});save9(id,"Section added").then(function(){setTimeout(function(){edSec9(id,i+1)},60)})}
function edLead9(id){if(busy9())return;var b=DB.arts[id],e=document.querySelector(".la-lead");if(!e)return;var p=document.createElement("div");p.className="ed9";p.innerHTML='<label>Introduction</label><textarea id="ed9l" class="ed9ta" rows="4">'+h(b.lead||e.textContent||"")+'</textarea><div class="ed9a"><div class="btn pri sm" onclick="edLeadSave9(\''+id+'\')">Save</div><div class="btn sec sm" onclick="render()">Cancel</div></div>';e.parentNode.insertBefore(p,e);e.style.display="none";$("ed9l").focus()}
function edLeadSave9(id){DB.arts[id].lead=($("ed9l").value||"").trim();save9(id,"Introduction saved")}
function edCard9(id){if(busy9())return;var b=DB.arts[id],a=document.querySelector(".la-info");if(!a)return;var p=document.createElement("div");p.className="ed9";p.innerHTML='<label>Info card: one per line, Label | text</label><textarea id="ed9f" class="ed9ta" rows="6">'+h((b.facts||[]).map(function(f){return f[0]+" | "+f[1]}).join("\n"))+'</textarea><p class="sub" style="margin:4px 0 8px">Unit, module and question count are added automatically.</p><div class="ed9a"><div class="btn pri sm" onclick="edCardSave9(\''+id+'\')">Save</div><div class="btn sec sm" onclick="render()">Cancel</div></div>';a.parentNode.insertBefore(p,a);a.style.display="none"}
function edCardSave9(id){DB.arts[id].facts=($("ed9f").value||"").split("\n").map(function(l){var i=l.indexOf("|");return i>0?[l.slice(0,i).trim(),l.slice(i+1).trim()]:null}).filter(function(f){return f&&f[0]&&f[1]});save9(id,"Info card saved")}

/* ===== Partners / referrals ===== */
var PT9={d:null},REFD9=false;
(function(){try{var m=/[?&]ref=([^&#]+)/.exec(location.search);if(m)localStorage.setItem("bams_ref",decodeURIComponent(m[1]).trim())}catch(e){}})();
function ptLink9(c){return location.origin+location.pathname+"?ref="+encodeURIComponent(c)}
function copyLnk9(c){var t=ptLink9(c);try{navigator.clipboard.writeText(t).then(function(){toast("Link copied","chk","#7ee08a")},function(){prompt("Copy this link",t)})}catch(e){prompt("Copy this link",t)}}
function claimRef9(){var c="";try{c=localStorage.getItem("bams_ref")||""}catch(e){}if(!c||!AC9.p||!cl()||REFD9)return;REFD9=true;cl().rpc("claim_referral",{c:c}).then(function(){try{localStorage.removeItem("bams_ref")}catch(e){}})}
var _la10=loadAccess9;loadAccess9=function(){var p=_la10.apply(this,arguments);return Promise.resolve(p).then(function(v){try{claimRef9();if(CLOUD.on&&CLOUD.user&&!PT9.tried){PT9.tried=1;loadPt9()}}catch(e){}return v})};
function loadPt9(){if(!cl()||!CLOUD.user)return;cl().rpc("partner_months").then(function(r){PT9.m=(r&&r.data)||[];if($("pt9")&&$("pt9").className!=="gone"&&PT9.d)renderPt9()});cl().rpc("partner_dashboard").then(function(r){PT9.d=(r&&r.data)||null;try{updateHx()}catch(e){}if($("pt9")&&$("pt9").className!=="gone")renderPt9()})}
var _uh10=updateHx;updateHx=function(){_uh10();var e=$("hx");if(!e||!PT9.d)return;if(!e.querySelector(".hxc.pt"))e.insertAdjacentHTML("afterbegin",'<div class="hxc adm pt" onclick="event.stopPropagation();openPt9()">Partner</div>')};
function openPt9(){var e=$("pt9");if(!e){e=document.createElement("div");e.id="pt9";document.body.appendChild(e)}e.className="";renderPt9();loadPt9()}
function closePt9(){var e=$("pt9");if(e)e.className="gone"}
function statC9(l,v,s,cls){return '<div class="pt9s'+(cls?" "+cls:"")+'"><span>'+l+'</span><b>'+v+'</b>'+(s?'<small>'+s+'</small>':'')+'</div>'}
function custRow9(c,full){var pending=c.status==="pending";return '<div class="pt9c"><div class="tt"><b>'+h(c.who)+'</b><span>'+h(c.what)+' \u00b7 '+(c.product==="lessons"?"Lessons":"Question bank")+' \u00b7 '+dt9(c.date)+'</span></div>'+(pending?'<span class="pill8 w">Waiting</span>':'')+'<div class="pt9a">'+dzd9(c.amount)+'</div></div>'}
function renderPt9(){var e=$("pt9"),d=PT9.d;if(!e)return;if(!d){e.innerHTML='<div class="adh"><div class="hb" onclick="closePt9()">'+ic("back")+'</div><h2>Partner space</h2></div><div class="adb"><div class="adc"><p class="sub">Loading\u2026</p></div></div>';return}
 var earn=d.earn!=null?d.earn:Math.round(d.revenue*d.percent/100),due=earn-(d.paid||0),first=(d.name||"").split(" ")[0],cs=d.customers||[];
 e.innerHTML='<div class="adh"><div class="hb" onclick="closePt9()">'+ic("back")+'</div><h2>Partner space</h2>'+(CLOUD.user?'<span class="adm-mail">'+h(CLOUD.user.email||"")+'</span>':'')+'</div><div class="adb">'
 +'<div class="pt9h"><h1>Hi '+h(first)+'</h1><p>Here is how the students you brought are doing.</p></div>'
 +'<div class="pt9g">'+statC9("Students joined",d.students,"signed up with your link")+statC9("Customers",d.buyers,"paid and approved")+statC9("Total sales",dzd9(d.revenue)||"0 DA","from your customers")+statC9("Your earnings",dzd9(earn)||"0 DA",d.percent+"% of sales \u00b7 "+(dzd9(due)||"0 DA")+" still to receive","hero")+'</div>'
 +'<div class="adc"><h3>Your link</h3><p class="sub" style="margin-bottom:10px">Share this link. Anyone who signs up through it is counted as yours.</p><div class="pt9l"><code>'+h(ptLink9(d.code))+'</code><div class="btn pri sm" onclick="copyLnk9(\''+h(d.code).replace(/'/g,"")+'\')">Copy link</div></div><p class="sub" style="margin-top:10px">Or tell them to type your code when they sign up: <b>'+h(d.code)+'</b></p></div>'
 +'<div class="adc"><h3>Monthly payments</h3><p class="sub" style="margin-bottom:10px">Each month shows what you earned. When BAMS pays you, you will see the proof here and can confirm you received it.</p>'+monthsPt9()+'</div>'
 +'<div class="adc"><h3>Your customers</h3>'+(cs.length?cs.map(function(c){return custRow9(c)}).join(""):'<p class="sub">No approved customers yet. They show up here once payment is approved.</p>')+'</div></div>'}
/* --- Studio: Partners tab --- */
AS9.pt=null;AS9.pv="";AS9.pc=null;
function loadPart9(){if(!cl())return;cl().rpc("partner_overview").then(function(r){AS9.pt=(r&&r.data)||[];if(AD.tab==="partners"||AD.tab==="codes")renderAdmin()})}
function loadPCust9(id){AS9.pc=null;cl().rpc("partner_customers",{pid:id}).then(function(r){AS9.pc=(r&&r.data)||[];if(AD.tab==="partners"&&AS9.pv===id)renderAdmin()})}
function openPart9(id){AS9.pv=id;AS9.pc=null;AS9.pm=null;if(id){loadPCust9(id);loadPM9(id);loadPart9()}renderAdmin()}
function slug9(s){return String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"").slice(0,16)}
function partTab9(){if(AS9.pt===null){loadPart9();return '<div class="adc"><p class="sub">Loading\u2026</p></div>'}
 var P=AS9.pt,o='';
 if(AS9.pv){var p=P.filter(function(x){return x.id===AS9.pv})[0];if(!p){AS9.pv="";return partTab9()}
  var earn=p.earn!=null?p.earn:Math.round(p.revenue*p.percent/100),due=earn-(p.paid||0);
  o+='<div class="adc"><div class="adr" style="justify-content:space-between;align-items:center"><h3 style="margin:0">'+h(p.name)+(p.active?'':' <span class="pill8">Paused</span>')+'</h3><div class="btn sec sm" onclick="openPart9(\'\')">\u2039 All partners</div></div>'
  +'<div class="pt9g" style="margin-top:14px">'+statC9("Students joined",p.students,p.pending?p.pending+" waiting for approval":"")+statC9("Customers",p.buyers,"approved")+statC9("Total sales",dzd9(p.revenue)||"0 DA","")+statC9("Still to pay",dzd9(due)||"0 DA",(dzd9(p.paid)||"0 DA")+" paid so far \u00b7 "+p.percent+"%","hero")+'</div></div>'
  +'<div class="adc"><h3>Their link</h3><div class="pt9l"><code>'+h(ptLink9(p.code))+'</code><div class="btn pri sm" onclick="copyLnk9(\''+h(p.code).replace(/'/g,"")+'\')">Copy link</div></div></div>'
  +'<div class="adc"><h3>Monthly payments</h3><p class="sub" style="margin-bottom:10px">Send them the money, upload the proof here and press Mark as paid. They see the proof and confirm they received it.</p>'+monthsAd9(p)+'</div>'
  +'<div class="adc"><h3>Their customers</h3>'+(AS9.pc===null?'<p class="sub">Loading\u2026</p>':AS9.pc.length?AS9.pc.map(function(c){return custRow9(c)}).join(""):'<p class="sub">Nobody has paid through this partner yet.</p>')+'</div>'
  +'<div class="adc"><h3>Details</h3><div class="adg"><label>Name<input id="pt-n" value="'+esc(p.name)+'"></label><label>Their Gmail<input id="pt-e" value="'+esc(p.email)+'"></label><label>Code word<input id="pt-c" value="'+esc(p.code)+'"></label><label>Their share (%)<input id="pt-p" type="number" min="0" max="100" value="'+p.percent+'"></label></div><label style="display:flex;gap:8px;align-items:center;margin:4px 0 12px"><input type="checkbox" id="pt-a"'+(p.active?" checked":"")+'> Active</label><div class="adr"><div class="btn pri sm" onclick="savePart9(\''+p.id+'\')">Save</div><div class="btn sec sm" style="color:var(--bad)" onclick="delPart9(\''+p.id+'\')">Remove partner</div></div></div>';
  return o}
 o+='<div class="adc"><h3>Add a partner</h3><p class="sub" style="margin-bottom:10px">They sign in with Google using this Gmail and get their own Partner page. Students who join with their link or code are counted as theirs.</p><div class="adg"><label>Name<input id="pn-n" placeholder="e.g. Amine"></label><label>Their Gmail<input id="pn-e" placeholder="name@gmail.com"></label><label>Code word<input id="pn-c" placeholder="auto from the name"></label><label>Their share (%)<input id="pn-p" type="number" min="0" max="100" value="20"></label></div><div class="btn pri sm" onclick="addPart9()">Add partner</div></div>';
 o+='<div class="adc"><h3>Partners ('+P.length+')</h3>'+(P.length?P.map(function(p){var earn=(p.earn!=null?p.earn:Math.round(p.revenue*p.percent/100))-(p.paid||0);return '<div class="sr7" onclick="openPart9(\''+p.id+'\')" style="cursor:pointer"><div class="tt"><b>'+h(p.name)+(p.active?'':' <span class="pill8">Paused</span>')+'</b><span>'+h(p.code)+' \u00b7 '+p.students+' students \u00b7 '+p.buyers+' customers'+(p.pending?' \u00b7 '+p.pending+' waiting':'')+'</span></div><div class="acts"><div class="pt9a">'+(dzd9(earn)||"0 DA")+'<small>still to pay \u00b7 '+p.percent+'%</small></div></div></div>'}).join(""):'<p class="sub">No partners yet.</p>')+'</div>';
 return o}
function addPart9(){var n=$("pn-n").value.trim(),e=$("pn-e").value.trim().toLowerCase(),c=slug9($("pn-c").value||n),pc=parseFloat($("pn-p").value);if(!n||!e||e.indexOf("@")<1)return toast("Enter a name and a Gmail","flag","#ffd166");if(!c)return toast("Enter a code word","flag","#ffd166");if(!(pc>=0&&pc<=100))return toast("Share must be 0 to 100","flag","#ffd166");
 cl().from("partners").insert({name:n,email:e,code:c,percent:pc}).select().then(function(r){if(r.error)return toast(/duplicate/.test(r.error.message)?"That code or Gmail is already used":r.error.message,"clock","#ff6b6b");toast("Partner added","chk","#7ee08a");AS9.pt=null;renderAdmin()})}
function savePart9(id){var pc=parseFloat($("pt-p").value),c=slug9($("pt-c").value);if(!c||!(pc>=0&&pc<=100))return toast("Check the code and the share","flag","#ffd166");
 cl().from("partners").update({name:$("pt-n").value.trim(),email:$("pt-e").value.trim().toLowerCase(),code:c,percent:pc,active:$("pt-a").checked}).eq("id",id).select().then(function(r){if(r.error)return toast(/duplicate/.test(r.error.message)?"That code or Gmail is already used":r.error.message,"clock","#ff6b6b");toast("Saved","chk","#7ee08a");loadPart9()})}
function delPart9(id){if(!confirm("Remove this partner? Their students stay, but are no longer linked to anyone."))return;cl().from("partners").delete().eq("id",id).then(function(r){if(r.error)return toast(r.error.message,"clock","#ff6b6b");toast("Removed","chk","#7ee08a");AS9.pv="";AS9.pt=null;renderAdmin()})}

function mlab9(m){var a=m.split("-");return new Date(+a[0],+a[1]-1,1).toLocaleDateString("en-GB",{month:"long",year:"numeric"})}
function monthsPt9(){var ms=PT9.m;if(!ms)return '<p class="sub">Loading\u2026</p>';if(!ms.length)return '<p class="sub">Your first month appears here after a customer is approved.</p>';
 return ms.map(function(m){var st=m.paid_at?(m.received?'<span class="pill8 ok">Received '+dt9(m.received_at)+'</span>':'<span class="pill8 w">Paid \u00b7 please confirm</span>'):'<span class="pill8">Not paid yet</span>';
  return '<div class="pt9c"><div class="tt"><b>'+mlab9(m.month)+'</b><span>'+m.buyers+' customers \u00b7 sales '+(dzd9(m.sales)||"0 DA")+' \u00b7 '+m.percent+'%</span></div>'+st+'<div class="pt9a">'+(dzd9(m.amount)||"0 DA")+'</div>'+(m.paid_at?'<div class="btn sec sm" onclick="viewPf9(\''+m.payout_id+'\')">Proof</div>':'')+(m.paid_at&&!m.received?'<div class="btn pri sm" onclick="gotPay9(\''+m.payout_id+'\')">I received it</div>':'')+'</div>'}).join("")}
function viewPf9(id){cl().rpc("payout_proof",{poid:id}).then(function(r){var p=r&&r.data;if(!p)return toast("No proof found","clock","#ff6b6b");cl().storage.from("payouts").createSignedUrl(p,300).then(function(q){if(q.error)return toast(q.error.message,"clock","#ff6b6b");var u=q.data.signedUrl;ov9('<h2 style="margin-bottom:10px">Payment proof</h2>'+(/\.pdf$/i.test(p)?'<a class="btn pri" href="'+u+'" target="_blank" rel="noopener">Open the PDF</a>':'<img src="'+u+'" style="width:100%;border-radius:10px;border:1px solid var(--line)">')+'<div class="pw9x"><span onclick="closeOv9()">Close</span></div>')})})}
function gotPay9(id){if(!confirm("Confirm that you received this payment?"))return;cl().rpc("confirm_payout_received",{poid:id}).then(function(r){if(r.error||!r.data)return toast("Could not confirm","clock","#ff6b6b");toast("Thank you, confirmed","chk","#7ee08a");loadPt9()})}
/* admin: monthly payments */
AS9.pm=null;
function loadPM9(id){cl().rpc("partner_months",{pid:id}).then(function(r){AS9.pm=(r&&r.data)||[];if(AD.tab==="partners"&&AS9.pv===id)renderAdmin()})}
function monthsAd9(p){var ms=AS9.pm;if(ms===null)return '<p class="sub">Loading\u2026</p>';if(!ms.length)return '<p class="sub">No approved sales yet, so nothing to pay.</p>';
 return ms.map(function(m){var o='<div class="pt9c pt9w"><div class="tt"><b>'+mlab9(m.month)+'</b><span>'+m.buyers+' customers \u00b7 sales '+(dzd9(m.sales)||"0 DA")+' \u00b7 '+m.percent+'%</span></div>';
  if(m.paid_at)o+='<span class="pill8 '+(m.received?"ok":"w")+'">'+(m.received?"Paid \u00b7 confirmed "+dt9(m.received_at):"Paid \u00b7 waiting for them to confirm")+'</span><div class="pt9a">'+(dzd9(m.amount)||"0 DA")+'</div><div class="btn sec sm" onclick="viewPf9(\''+m.payout_id+'\')">Proof</div><div class="btn sec sm" style="color:var(--bad)" onclick="undoPay9(\''+m.payout_id+'\')">Undo</div>';
  else o+='<div class="pt9a">'+(dzd9(m.amount)||"0 DA")+'<small>to pay</small></div><div class="pt9u"><input type="file" id="po-f-'+m.month+'" accept="image/*,application/pdf"><div class="btn pri sm" onclick="payPart9(\''+p.id+'\',\''+m.month+'\')">Mark as paid</div></div>';
  return o+'</div>'}).join("")}
function payPart9(pid,mon){var f=$("po-f-"+mon),file=f&&f.files&&f.files[0];if(!file)return toast("Add the proof of payment first","flag","#ffd166");var ext=(file.name.split(".").pop()||"jpg").toLowerCase().replace(/[^a-z0-9]/g,""),path=pid+"/"+mon+"-"+Date.now()+"."+ext;toast("Uploading\u2026","clock","#ffd166");
 cl().storage.from("payouts").upload(path,file,{contentType:file.type||"application/octet-stream"}).then(function(r){if(r.error)throw r.error;return cl().rpc("mark_payout_paid",{pid:pid,m:mon,proof:path})}).then(function(r){if(r.error||!r.data)throw (r.error||new Error("Could not mark as paid"));toast("Marked as paid","chk","#7ee08a");loadPM9(pid);loadPart9();try{cl().rpc("close_payout_request",{pid:pid}).then(function(){loadCodes9()})}catch(e){}}).catch(function(e){toast((e&&e.message)||"Could not save","clock","#ff6b6b")})}
function undoPay9(id){if(!confirm("Undo this payment? The partner will see it as not paid."))return;cl().rpc("undo_payout",{poid:id}).then(function(r){if(r.error||!r.data)return toast("Could not undo","clock","#ff6b6b");toast("Undone","chk","#7ee08a");loadPM9(AS9.pv);loadPart9()})}

/* ---- remind button on a pending receipt ---- */
function pokeB9(e){if(!e||!e.id)return"";var last=Math.max(new Date(e.submitted_at||0).getTime(),new Date(e.poked_at||0).getTime()),left=last+864e5-Date.now(),sent=Math.max(0,Math.round((Date.now()-last)/36e5));
 var ago=(e.poked_at?"Last reminder ":"Receipt sent ")+(sent<1?"less than an hour ago":sent+(sent===1?" hour":" hours")+" ago")+".";
 if(left>0){var hh=Math.floor(left/36e5),mm=Math.floor(left%36e5/6e4);return '<p class="pw9nt">'+ago+' If nobody answers, you can remind us in '+hh+'h '+(mm<10?"0":"")+mm+'m.</p><div class="btn sec dis" style="margin-top:8px">Remind us</div>'}
 return '<p class="pw9nt">'+ago+' Still waiting? Send us a reminder and your receipt goes back to the top of our list.</p><div class="btn pri" style="margin-top:8px" onclick="pokeEnr9(\''+e.id+'\')">Remind us</div>'}
function pokeEnr9(id){cl().rpc("poke_enrollment",{eid:id}).then(function(r){var d=r&&r.data;if(r.error||!d)return toast("Could not send the reminder","clock","#ff6b6b");if(!d.ok)return toast(d.why==="too_soon"?"Please wait for the 24 hours to pass":"Nothing to remind","flag","#ffd166");toast("Reminder sent. Thank you for your patience.","chk","#7ee08a");return loadAccess9(true).then(function(){showPay9(AC9.pending||{product:"qbank"})})})}

/* ---- Studio: Students ---- */
AS9.sq="";AS9.sl=null;AS9.sv=null;AS9.se=null;
function ymn9(id){var y=yOf(id);return y?y.name:""}
function stuTab9(){if(AS9.sv)return stuDet9();
 var o='<div class="adc"><h3>Students</h3><div class="adr" style="gap:10px"><input id="sq9" class="oin" placeholder="Search by email" value="'+esc(AS9.sq)+'" onkeydown="if(event.key===\'Enter\')searchStu9()" style="flex:1;min-width:200px"><div class="btn pri sm" onclick="searchStu9()">Search</div></div></div>';
 if(AS9.sl===null){searchStu9(true);return o+'<div class="adc"><p class="sub">Loading\u2026</p></div>'}
 return o+'<div class="adc"><h3>'+(AS9.sq?'Results':'Latest students')+' ('+AS9.sl.length+')</h3>'+(AS9.sl.length?AS9.sl.map(function(p){return '<div class="sr7" style="cursor:pointer" onclick="openStu9(\''+p.user_id+'\')"><div class="tt"><b style="font-size:16px">'+h(p.email)+'</b><span>'+h(p.faculty||"")+' \u00b7 '+h(ymn9(p.year_id))+' \u00b7 joined '+dt9(p.created_at)+'</span></div><div class="acts">'+(AS9.ru&&p.referred_by&&AS9.ru[p.user_id]?'<span class="pill8 ok">via '+h(AS9.ru[p.user_id])+'</span>':'')+'</div></div>'}).join(""):'<p class="sub">No students found.</p>')+'</div>'}
function searchStu9(quiet){var q=quiet?AS9.sq:($("sq9")?$("sq9").value.trim():"");AS9.sq=q;if(!AS9.ru)cl().rpc("ref_users").then(function(r){AS9.ru=(r&&r.data)||{}});var r=cl().from("profiles").select("*").order("created_at",{ascending:false}).limit(50);if(q)r=r.ilike("email","%"+q.replace(/[%_]/g,"")+"%");r.then(function(x){AS9.sl=(x&&x.data)||[];if(AD.tab==="students")renderAdmin()})}
function openStu9(uid){AS9.sv=AS9.sl.filter(function(p){return p.user_id===uid})[0]||null;AS9.se=null;if(AS9.sv)loadStuE9(uid);renderAdmin()}
function loadStuE9(uid){cl().from("enrollments").select("*").eq("user_id",uid).order("submitted_at",{ascending:false}).then(function(r){AS9.se=(r&&r.data)||[];if(AD.tab==="students"&&AS9.sv&&AS9.sv.user_id===uid)renderAdmin()})}
function stuTargets9(yid){var o=[["year:","Whole year"]];DB.units.filter(function(u){return u.year_id===yid}).forEach(function(u){o.push(["unit:"+u.id,"Unit \u00b7 "+u.name])});DB.modules.filter(function(m){return m.year_id===yid}).forEach(function(m){o.push(["module:"+m.id,"Module \u00b7 "+m.name])});return o}
function stuDet9(){var p=AS9.sv,o='<div class="adc"><div class="adr" style="justify-content:space-between;align-items:center"><h3 style="margin:0">'+h(p.email)+'</h3><div class="btn sec sm" onclick="AS9.sv=null;renderAdmin()">\u2039 All students</div></div><p class="sub" style="margin-top:6px">Joined '+dt9(p.created_at)+(AS9.ru&&AS9.ru[p.user_id]?' \u00b7 via '+h(AS9.ru[p.user_id]):'')+'</p></div>';
 o+='<div class="adc"><h3>Faculty and year</h3><p class="sub" style="margin-bottom:10px">Students cannot change these themselves. Fix a wrong choice here.</p><div class="adg"><label>Faculty<select id="sf9">'+FAC.concat(["Other"]).map(function(f){return '<option'+(f===p.faculty?" selected":"")+'>'+h(f)+'</option>'}).join("")+'</select></label><label>Year<select id="sy9">'+DB.years.map(function(y){return '<option value="'+y.id+'"'+(y.id===p.year_id?" selected":"")+'>'+h(y.name)+'</option>'}).join("")+'</select></label></div><div class="btn pri sm" onclick="saveStuP9()">Save</div></div>';
 o+='<div class="adc"><h3>Access</h3>'+(AS9.se===null?'<p class="sub">Loading\u2026</p>':AS9.se.length?AS9.se.map(function(x){var now=Date.now(),exp=x.expires_at&&new Date(x.expires_at).getTime()<now,st=x.status==="active"?(exp?"Ended":"Active"):x.status==="pending"?"Waiting":"Removed";
  return '<div class="sr7"><div class="tt"><b style="font-size:16px">'+(x.product==="lessons"?"Lessons":"Question bank")+' \u00b7 '+h(pscope9(x))+'</b><span>'+h(ymn9(x.year_id))+' \u00b7 '+(x.amount?dzd9(x.amount):"free / by hand")+' \u00b7 '+dt9(x.submitted_at)+(x.expires_at?' \u00b7 until '+dt9(x.expires_at):'')+'</span></div><div class="acts"><span class="pill8 '+(st==="Active"?"ok":st==="Waiting"?"w":"")+'">'+st+'</span>'+(x.status==="active"?'<div class="btn sec sm" onclick="extStu9(\''+x.id+'\',1)">+1 month</div><div class="btn sec sm" onclick="extStu9(\''+x.id+'\',6)">+6 months</div><div class="btn sec sm" onclick="extStu9(\''+x.id+'\',12)">+1 year</div><div class="btn sec sm" style="color:var(--bad)" onclick="revStu9(\''+x.id+'\')">Remove</div>':'')+'</div></div>'}).join(""):'<p class="sub">No access yet.</p>')+'</div>';
 o+='<div class="adc"><h3>Give access by hand</h3><p class="sub" style="margin-bottom:10px">For a friend, a cash payment or a gift. No receipt needed.</p><div class="adg"><label>What<select id="gp9"><option value="qbank">Question bank</option><option value="lessons">Lessons</option></select></label><label>Which part<select id="gt9">'+stuTargets9(p.year_id).map(function(t){return '<option value="'+t[0]+'">'+h(t[1])+'</option>'}).join("")+'</select></label><label>For how long<select id="gm9"><option value="1">1 month</option><option value="6">6 months</option><option value="12" selected>1 year</option></select></label></div><div class="btn pri sm" onclick="grantStu9()">Give access</div></div>';
 return o}
function saveStuP9(){var p=AS9.sv,f=$("sf9").value,y=$("sy9").value;cl().from("profiles").update({faculty:f,year_id:y}).eq("user_id",p.user_id).select().then(function(r){if(r.error||!(r.data&&r.data.length))return toast((r.error&&r.error.message)||"Could not save","clock","#ff6b6b");p.faculty=f;p.year_id=y;toast("Saved","chk","#7ee08a");renderAdmin()})}
function extStu9(id,m){var x=AS9.se.filter(function(e){return e.id===id})[0];if(!x)return;var base=Math.max(Date.now(),x.expires_at?new Date(x.expires_at).getTime():Date.now()),d=new Date(base);d.setMonth(d.getMonth()+m);cl().from("enrollments").update({expires_at:d.toISOString()}).eq("id",id).select().then(function(r){if(r.error)return toast(r.error.message,"clock","#ff6b6b");toast("Extended to "+dt9(d),"chk","#7ee08a");loadStuE9(x.user_id)})}
function revStu9(id){var x=AS9.se.filter(function(e){return e.id===id})[0];if(!x||!confirm("Remove this access? The student is locked out right away."))return;cl().from("enrollments").update({status:"rejected",reason:"Removed by admin"}).eq("id",id).select().then(function(r){if(r.error)return toast(r.error.message,"clock","#ff6b6b");toast("Removed","chk","#7ee08a");loadStuE9(x.user_id)})}
function grantStu9(){var p=AS9.sv,t=$("gt9").value.split(":"),sc=t[0],id=t[1]||null;cl().rpc("admin_grant",{uid:p.user_id,yid:p.year_id,prod:$("gp9").value,sc:sc,un:sc==="unit"?id:null,md:sc==="module"?id:null,months:parseInt($("gm9").value,10)}).then(function(r){if(r.error||!r.data)return toast((r.error&&r.error.message)||"Could not give access","clock","#ff6b6b");toast("Access given","chk","#7ee08a");loadStuE9(p.user_id)})}

/* ---- expiry banner on home ---- */
function expTarget9(e){return e.module_id?"module:"+e.module_id:e.unit_id?"unit:"+e.unit_id:"year"}
function expB9(){var now=Date.now(),out=[];(AC9.myEnr||[]).forEach(function(e){if(e.status!=="active"||!e.expires_at)return;var left=new Date(e.expires_at)-now;if(left>7*864e5||left<-14*864e5)return;var later=(AC9.myEnr||[]).some(function(o){return o.id!==e.id&&o.status==="active"&&o.product===e.product&&o.scope===e.scope&&(o.unit_id||null)===(e.unit_id||null)&&(o.module_id||null)===(e.module_id||null)&&new Date(o.expires_at)>new Date(e.expires_at)});if(later)return;out.push({e:e,left:left})});
 if(!out.length)return"";out.sort(function(a,b){return a.left-b.left});var x=out[0],e=x.e,days=Math.ceil(x.left/864e5),nm=(e.product==="lessons"?"Lessons":"Question bank")+(e.scope==="year"?"":" \u00b7 "+nmT9(expTarget9(e)));
 var msg=x.left<0?'Your <b>'+h(nm)+'</b> access ended on '+dt9(e.expires_at)+'.':'Your <b>'+h(nm)+'</b> access ends '+(days<=1?"tomorrow":"in "+days+" days")+' ('+dt9(e.expires_at)+').';
 return '<div class="exp9"><span>'+msg+'</span><div class="btn pri sm" onclick="showPay9({product:\''+e.product+'\',t:\''+expTarget9(e)+'\'})">Renew</div></div>'}
var _rhx9=renderHome;renderHome=function(){var r=_rhx9.apply(this,arguments);try{var b=expB9(),el=$("home");if(el&&b&&!el.querySelector(".exp9"))el.insertAdjacentHTML("afterbegin",b);var pc=pendB9();if(el&&pc&&!el.querySelector(".pn9"))el.insertAdjacentHTML("afterbegin",pc)}catch(e){}return r};

/* ---- help link + terms ---- */
var HELP9="";
function helpUrl9(v){v=(v||"").trim();if(!v)return"";if(/^https?:\/\//i.test(v))return v;if(/^\+?\d[\d\s]{6,}$/.test(v))return "https://wa.me/"+v.replace(/\D/g,"");return "https://t.me/"+v.replace(/^@/,"")}
function loadHelp9(){try{cl().rpc("get_help").then(function(r){HELP9=helpUrl9(r&&r.data&&r.data.help_url)})}catch(e){}}
function openHelp9(){if(HELP9)window.open(HELP9,"_blank","noopener")}
function showTerms9(){try{window.open("terms.html","_blank","noopener")}catch(x){location.href="terms.html"}}
(function(){var n=0,t=setInterval(function(){n++;try{if(cl()){clearInterval(t);loadHelp9()}}catch(e){}if(n>20)clearInterval(t)},700)})();

/* ---- Studio: Overview + backup ---- */
AS9.ov=null;AS9.ox=null;
function ovTab9(){if(AS9.ov===null){loadOv9();return '<div class="adc"><p class="sub">Loading\u2026</p></div>'}
 var d=AS9.ov,o='<div class="pt9g g3">'+statC9("Sales this month",dzd9(d.sales_month)||"0 DA","all time "+(dzd9(d.sales_total)||"0 DA"),"hero")+statC9("New students",d.new7,"last 7 days \u00b7 "+d.new30+" in 30 days")+statC9("Students with access",d.active,"of "+d.students+" signed up")+statC9("Waiting payments",d.pending,d.poked?d.poked+" sent a reminder":"waiting for you")+statC9("Plans ending soon",d.expiring,"within 14 days")+statC9("Owed to partners",dzd9(d.owed)||"0 DA","unpaid so far")+'</div>';
 if(d.pending)o+='<div class="adc"><div class="adr" style="justify-content:space-between;align-items:center"><div><h3 style="margin:0">'+d.pending+' payment'+(d.pending===1?"":"s")+' waiting</h3><p class="sub">Students are waiting for your answer.</p></div><div class="btn pri sm" onclick="AS9.pf=\'pending\';adTab(\'pay\')">Review</div></div></div>';
 o+='<div class="adc"><h3>Plans ending in the next 14 days</h3>'+(AS9.ox===null?'<p class="sub">Loading\u2026</p>':AS9.ox.length?AS9.ox.map(function(x){return '<div class="sr7"><div class="tt"><b style="font-size:16px">'+h(x.email)+'</b><span>'+(x.product==="lessons"?"Lessons":"Question bank")+' \u00b7 '+h(pscope9(x))+' \u00b7 ends '+dt9(x.expires_at)+'</span></div></div>'}).join(""):'<p class="sub">Nothing ends soon.</p>')+'</div>';
 return o}
function loadOv9(){if(!cl())return;cl().rpc("admin_overview").then(function(r){AS9.ov=(r&&r.data)||{};if(AD.tab==="overview")renderAdmin()});var n=new Date(),e=new Date(Date.now()+14*864e5);cl().from("enrollments").select("*").eq("status","active").gte("expires_at",n.toISOString()).lte("expires_at",e.toISOString()).order("expires_at").limit(50).then(function(r){AS9.ox=(r&&r.data)||[];if(AD.tab==="overview")renderAdmin()})}
function backupCard9(){if(DB.role!=="admin")return"";return '<div class="adc"><h3>Backup</h3><p class="sub" style="margin-bottom:10px">Download everything you built (years, modules, lessons, questions, documents list, prices, partners, settings) as one file. Keep it somewhere safe, for example on your computer and in your Google Drive. The PDF files themselves are not inside it.</p><div class="btn pri sm" id="bk9" onclick="backup9()">Download backup</div></div>'}
var _stx9=statusTab;statusTab=function(){return _stx9()+backupCard9()};
function backup9(){var T=["years","units","modules","lessons","lesson_articles","questions","documents","document_pages","annotations","bundles","enrollments","profiles","partners","partner_payouts","app_settings","team_members"],out={app:"BAMS",exported_at:new Date().toISOString(),tables:{}},b=$("bk9");if(b){b.textContent="Preparing\u2026";b.style.pointerEvents="none"}
 var fetchAll=function(t){var rows=[],pg=0,step=function(){return cl().from(t).select("*").range(pg*1000,pg*1000+999).then(function(r){if(r.error){out.tables[t]={error:r.error.message};return}var d=r.data||[];rows=rows.concat(d);if(d.length===1000){pg++;return step()}out.tables[t]=rows})};return step()};
 T.reduce(function(p,t){return p.then(function(){return fetchAll(t)})},Promise.resolve()).then(function(){var blob=new Blob([JSON.stringify(out)],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="bams-backup-"+new Date().toISOString().slice(0,10)+".json";document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},1500);toast("Backup downloaded","chk","#7ee08a")}).catch(function(e){toast((e&&e.message)||"Backup failed","clock","#ff6b6b")}).then(function(){if(b){b.textContent="Download backup";b.style.pointerEvents=""}})}

/* ---- lock icon on lesson tiles ---- */
function lessLocked9(u,m,l){try{if(isAdm()||!AC9.p||AC9.lun)return false;var row=lesRow9(u,m,l);if(!row)return false;if(row.free_sample)return false;return (AC9.lm||[]).indexOf(row.module_id)<0}catch(e){return false}}
var _li9=lsnIndex;lsnIndex=function(u){var r=_li9.apply(this,arguments);try{return r.replace(/<div class="ln-t([^"]*)" onclick="openLsn\((\d+),(\d+),'((?:[^'\\]|\\.)*)'\)">/g,function(all,c,uu,mm,t){var title=t.replace(/\\(.)/g,"$1");return lessLocked9(+uu,+mm,title)?'<div class="ln-t'+c+' lkd" onclick="openLsn('+uu+','+mm+",'"+t+'\')"><span class="lk9">'+LOCK9+'</span>':all})}catch(e){return r}};

/* ---- reassurance card on home while a receipt is waiting ---- */
function pendB9(){if(DB.role)return"";var l=(AC9.myEnr||[]).filter(function(e){return e.status==="pending"});if(!l.length)return"";var e=l[0],nm=(e.product==="lessons"?"Lessons":"Question bank")+(e.scope==="year"?"":" \u00b7 "+nmT9(expTarget9(e)));
 return '<div class="pn9"><div class="pn9i">'+ic("clock")+'</div><div class="pn9t"><b>Receipt received \u2014 waiting for approval</b><span>'+h(nm)+' \u00b7 sent '+dt9(e.submitted_at)+'. We will unlock it as soon as we check the transfer, and you will get a message here.</span></div><div class="btn sec sm" onclick="showPay9({product:\''+e.product+'\',t:\''+expTarget9(e)+'\'})">Details</div></div>'}

/* ---- Question bank: lessons stay hidden until a module is chosen ---- */
pickDefaultMod=function(u){var ms=mods(u);return(S.nav.m!==null&&ms.indexOf(S.nav.m)>-1)?S.nav.m:null};
var _selMod9=selMod;selMod=function(m){S.m9a=1;_selMod9(m)};
var _rnN9=renderNav;
renderNav=function(na){_rnN9(na);try{var L=$("left"),cs=L.querySelectorAll(".m14-c"),u=S.nav.u;if(cs.length>1&&u!==null){var ms=mods(u);
 if(S.nav.m===null&&ms.length){cs[1].style.display="none";L.querySelector(".m14-cols").classList.add("m9-solo");var hd=cs[0].querySelector(".m14-h");if(hd)hd.insertAdjacentHTML("afterend",'<p class="m9-sub">Choose a module to see its lessons.</p>')}
 else if(S.nav.m!==null){var rows=cs[0].querySelectorAll(".m14-r"),i=ms.indexOf(S.nav.m);if(rows[i])rows[i].classList.add("m9-on");if(S.m9a){cs[1].classList.add("m9-in");S.m9a=0}}}}catch(e){}};

/* ---- Review blocks (today's review / mistakes / flagged): filter by unit from the left rail ---- */
var RF9={keep:false};
function isRev9(){return S.v==="block"&&(S.block==="srs"||S.block==="wrong"||S.block==="flag")}
var _bbR9=buildBlock;
buildBlock=function(){var r=_bbR9();if(S.rfu!=null&&isRev9()){if(S.block==="srs"){r=[];srsDue().forEach(function(k){var o=qOf(k);if(o&&o.s===S.rfu)r.push([o.s,o.q])});return r.slice(0,30)}r=r.filter(function(p){return p[0]===S.rfu})}return r};
var _obR9=openBlock;
openBlock=function(){if(!RF9.keep)S.rfu=null;return _obR9.apply(this,arguments)};
function rfSet9(u){RF9.keep=true;try{S.rfu=u;openBlock(S.block)}finally{RF9.keep=false}}
var _ttR9=title;
title=function(){var t=_ttR9();if(isRev9()&&S.rfu!=null&&SUBJ[S.rfu])t+=" \u00b7 "+SUBJ[S.rfu][1];return t};
P.allq9='<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>';
var _rrR9=renderRail;
renderRail=function(){
 if(S.v==="block"&&!isRev9()&&typeof S.block!=="number"){_rrR9();[].forEach.call(document.querySelectorAll("#rail .ri.on"),function(e){e.classList.remove("on")});return}
 if(!isRev9())return _rrR9();
 var keep=S.rfu;S.rfu=null;var pool=[];try{pool=buildBlock()}finally{S.rfu=keep}
 var cnt={};pool.forEach(function(p){cnt[p[0]]=(cnt[p[0]]||0)+1});
 var it=['<div class="ri" title="Home" style="animation:none" onclick="go(\'home\')">'+ic("home")+'</div><div class="ri sep"></div>','<div class="ri'+(keep==null?' on':'')+'" title="All units ('+pool.length+')" style="--c:#1d7a57;animation:none" onclick="rfSet9(null)">'+ic("allq9")+'</div>'];
 visUnits().forEach(function(s,i){if(!cnt[s])return;it.push('<div class="ri'+(keep===s?' on':'')+'" title="'+h(SUBJ[s][1])+' ('+cnt[s]+')" style="--c:#1d7a57;animation:none" onclick="rfSet9('+s+')">'+ic(uIcon15(s,i))+'</div>')});
 $("rail").innerHTML=it.join("");RK="rev9"};


/* ================= Wave 1: discount codes, payout requests, free sample lessons, live + gifts ================= */
/* ---- discount code at checkout ---- */
function net9(n){var p=AC9.promo;return p&&p.percent?Math.round(n*(100-p.percent)/100):n}
function pc9(n){var p=AC9.promo;return p&&p.percent?'<s class="pw9old">'+dzd9(n)+'</s> '+dzd9(net9(n))+' <em class="pw9off">\u2212'+p.percent+'%</em>':dzd9(n)}
function pmB9(){var p=AC9.promo;return '<div class="pw9pm"><input id="pm9" placeholder="Discount code (optional)" value="'+esc(p?p.code:"")+'"><i onclick="applyPromo9()">'+(p?"Change":"Apply")+'</i></div>'}
function applyPromo9(){var v=(($("pm9")||{}).value||"").trim();if(!v){AC9.promo=null;return showPay9(AC9.pending)}
 cl().rpc("check_promo",{c:v}).then(function(r){var d=r&&r.data;if(d&&d.percent){AC9.promo=d;toast("Code applied: "+d.percent+"% off","chk","#7ee08a")}else{AC9.promo=null;toast("That code is not valid","flag","#ffd166")}showPay9(AC9.pending)})}
/* ---- Studio: discount codes + payout requests (Partners tab) ---- */
AS9.pcodes=null;AS9.preq=null;
function loadCodes9(){if(!cl())return;cl().from("promo_codes").select("*").order("created_at",{ascending:false}).then(function(r){AS9.pcodes=(r&&r.data)||[];if(AD.tab==="partners"||AD.tab==="codes")renderAdmin()});cl().from("payout_requests").select("*").is("done_at",null).then(function(r){AS9.preq=(r&&r.data)||[];if(AD.tab==="partners"||AD.tab==="codes")renderAdmin()})}
function codesCard9(){var L=AS9.pcodes||[],P=AS9.pt||[];
 return '<div class="adc"><h3>Discount codes</h3><p class="sub" style="margin-bottom:10px">A student types the code when paying and gets the percentage off. If you link a code to a partner, that student counts as theirs and the partner earns on what the student actually pays.</p><div class="adg"><label>Code<input id="dc-c" placeholder="e.g. HOPITAL10"></label><label>Discount (%)<input id="dc-p" type="number" min="1" max="90" value="10"></label><label>For partner (optional)<select id="dc-pt"><option value="">No partner</option>'+P.map(function(p){return '<option value="'+p.id+'">'+h(p.name)+'</option>'}).join("")+'</select></label><label>Max uses (optional)<input id="dc-m" type="number" min="1" placeholder="no limit"></label></div><div class="btn pri sm" onclick="addCode9()">Add code</div>'
 +(L.length?'<div style="margin-top:14px">'+L.map(function(c){var pn=(P.filter(function(p){return p.id===c.partner_id})[0]||{}).name;return '<div class="sr7"><div class="tt"><b>'+h(c.code)+' <span class="pill8'+(c.active?" ok":"")+'">'+(c.active?"Active":"Paused")+'</span></b><span>'+c.percent+'% off \u00b7 used '+c.uses+(c.max_uses?' of '+c.max_uses:'')+' times'+(pn?' \u00b7 partner '+h(pn):'')+'</span></div><div class="acts"><div class="btn sec sm" onclick="togCode9(\''+c.id+'\','+(c.active?"false":"true")+')">'+(c.active?"Pause":"Resume")+'</div><div class="btn sec sm" style="color:var(--bad)" onclick="delCode9(\''+c.id+'\')">Delete</div></div></div>'}).join("")+'</div>':'')+'</div>'}
function addCode9(){var c=$("dc-c").value.trim().replace(/\s+/g,"").toUpperCase(),pc=parseInt($("dc-p").value),pt=$("dc-pt").value||null,mx=parseInt($("dc-m").value)||null;if(!c)return toast("Type the code","flag","#ffd166");if(!(pc>=1&&pc<=90))return toast("Discount must be 1 to 90","flag","#ffd166");
 cl().from("promo_codes").insert({code:c,percent:pc,partner_id:pt,max_uses:mx}).select().then(function(r){if(r.error)return toast(/duplicate/.test(r.error.message)?"That code already exists":r.error.message,"clock","#ff6b6b");toast("Code added","chk","#7ee08a");loadCodes9()})}
function togCode9(id,on){cl().from("promo_codes").update({active:on}).eq("id",id).select().then(function(r){if(r.error)return toast(r.error.message,"clock","#ff6b6b");loadCodes9()})}
function delCode9(id){if(!confirm("Delete this code? Students who already paid with it keep their discount."))return;cl().from("promo_codes").delete().eq("id",id).then(function(r){if(r.error)return toast(r.error.message,"clock","#ff6b6b");loadCodes9()})}
var _ptt9=partTab9;
partTab9=function(){var o=_ptt9();if(AS9.pcodes===null||AS9.preq===null){loadCodes9()}
 var rq=(AS9.preq||[]);
 if(AS9.pv){var q=rq.filter(function(x){return x.partner_id===AS9.pv})[0];if(q)o='<div class="adc pn9a"><h3>Payout requested</h3><p class="sub">They asked on '+dt9(q.requested_at)+' for '+(dzd9(q.amount)||"0 DA")+'. Pay the month below and mark it as paid, and this request closes by itself.</p></div>'+o;return o}
 
 rq.forEach(function(q){var k="openPart9('"+q.partner_id+"')";o=o.replace(k+'" style="cursor:pointer"><div class="tt"><b>','X'+k+'" style="cursor:pointer"><div class="tt"><b><span class="pill8 w" style="margin-right:6px">Payout requested</span>');o=o.replace('X'+k,k)});
 return o};
/* ---- partner page: request a payout ---- */
var _lp9=loadPt9;loadPt9=function(){_lp9();try{cl().rpc("partner_payout_info").then(function(r){PT9.pi=(r&&r.data)||null;if($("pt9")&&$("pt9").className!=="gone"&&PT9.d)renderPt9()})}catch(e){}};
var _rpt9=renderPt9;renderPt9=function(){_rpt9();try{var pi=PT9.pi,e=$("pt9");if(!pi||!e||!PT9.d)return;var hs=[].slice.call(e.querySelectorAll(".adc h3")).filter(function(x){return x.textContent==="Monthly payments"})[0];if(!hs)return;
 var c=pi.requested_at?'<p class="sub">You asked for your payout on '+dt9(pi.requested_at)+'. We will send it soon and you will see the proof below.</p>':(pi.owed>=pi.min?'<p class="sub" style="margin-bottom:10px">You have <b>'+dzd9(pi.owed)+'</b> ready to receive.</p><div class="btn pri sm" onclick="reqPay9()">Request my payout</div>':'<p class="sub">You can request a payout once you reach <b>'+dzd9(pi.min)+'</b>. You are at '+(dzd9(pi.owed)||"0 DA")+'.</p>');
 hs.parentNode.insertAdjacentHTML("beforebegin",'<div class="adc"><h3>Payout</h3>'+c+'</div>')}catch(x){}};
function reqPay9(){cl().rpc("request_payout").then(function(r){var d=r&&r.data;toast(d==="ok"?"Request sent. Thank you!":d==="already"?"You already have a request open":d==="too_small"?"Not enough yet":"Could not send","chk",d==="ok"?"#7ee08a":"#ffd166");loadPt9()})}
/* ---- free sample lessons ---- */
var _ed9L=editor7;editor7=function(){var o=_ed9L();try{if(AS.ed&&AS.ed.t==="lessons")o=inject9(o,'<div class="adc ed7"><h3>Free sample lesson</h3><label style="display:flex;gap:10px;align-items:center;font-size:16px"><input type="checkbox" id="e-lfs"'+(AS.ed.d.free_sample?" checked":"")+' style="width:20px;height:20px"> Students who have not paid can read this lesson and answer its questions</label><p class="sub" style="margin-top:6px">Pick one strong lesson per unit. Its questions become free samples too.</p></div>')}catch(e){}return o};
var _sy9L=syncEd;syncEd=function(){_sy9L();try{if(AS.ed&&AS.ed.t==="lessons"&&$("e-lfs"))AS.ed.d.free_sample=$("e-lfs").checked}catch(e){}};
var _sl9=saveLesson9;saveLesson9=function(E,row,d){var was=E.id?!!((DB.lessons.filter(function(x){return x.id===E.id})[0]||{}).free_sample):false,now=!!d.free_sample;row.free_sample=now;var r=_sl9(E,row,d);if(E.id&&was!==now){try{cl().from("questions").update({is_sample:now}).eq("lesson_id",E.id).then(function(){})}catch(e){}}return r};
/* ---- log answers so the Live tab can see who is studying ---- */
var AL9={q:[],t:null};
function alog9(k,ok){try{if(DB.role||!CLOUD.user||!AC9.p||!cl())return;var cq=typeof k==="string"&&/^[0-9a-f]{8}-[0-9a-f]{4}-/.test(k);AL9.q.push({user_id:CLOUD.user.id,faculty:AC9.p.faculty,year_id:AC9.p.year_id,question_id:cq?k:null,correct:cq?!!ok:null,selected:(cq&&AL9.ls&&AL9.ls.k===k)?[AL9.ls.i]:null,ms:(cq&&AL9.ls&&AL9.ls.k===k)?AL9.ls.ms:null});if(!AL9.t)AL9.t=setTimeout(alFlush9,6000)}catch(e){}}
function alFlush9(){AL9.t=null;var q=AL9.q;AL9.q=[];if(!q.length)return;try{var r=cl().from("answer_log").insert(q);if(r&&r.then)r.then(function(){},function(){})}catch(e){}}
addEventListener("visibilitychange",function(){if(document.hidden)alFlush9()});
var _su9=srsUpdate;srsUpdate=function(k,ok){alog9(k,ok);return _su9.apply(this,arguments)};
/* ---- Studio: Live tab + gift ---- */
AS9.live=null;
function loadLive9(){if(!cl())return;cl().rpc("live_now").then(function(r){AS9.live=(r&&r.data)||{online:0,by_faculty:[],students:[],min:15};if(AD.tab==="live")renderAdmin()})}
setInterval(function(){try{if(AD.tab==="live"&&$("admin")&&$("admin").offsetParent!==null&&!document.querySelector("#ov9 .pw9x"))loadLive9()}catch(e){}},20000);
function ago9(t){var m=Math.max(0,Math.round((Date.now()-new Date(t))/60000));return m<1?"just now":m<60?m+" min ago":Math.floor(m/60)+" h ago"}
function liveTab9(){var d=AS9.live;if(d===null){loadLive9();return '<div class="adc"><p class="sub">Loading\u2026</p></div>'}
 var o='<div class="pt9g">'+statC9("Studying now",d.online,"answered a question in the last 10 minutes","hero")+statC9("Tonight",d.students.length,"students active in the last 4 hours","")+'</div>';
 if(d.by_faculty.length)o+='<div class="adc"><h3>By faculty</h3><div style="display:flex;gap:8px;flex-wrap:wrap">'+d.by_faculty.map(function(f){return '<span class="pill8 ok">'+h(f.faculty)+' \u00b7 '+f.n+'</span>'}).join("")+'</div></div>';
 o+='<div class="adc"><h3>Students</h3><p class="sub" style="margin-bottom:10px">The gift button works only while a student is answering right now and has answered at least '+d.min+' questions tonight. One gift per student every six months.</p>'+(d.students.length?d.students.map(function(s){
  var live=s.recent>0,why=s.last_gift&&(Date.now()-new Date(s.last_gift))<180*864e5?"Gifted "+dt9(s.last_gift):!live?"Not answering right now":s.tonight<d.min?"Needs "+(d.min-s.tonight)+" more answers":"";
  return '<div class="sr7"><div class="tt"><b><i class="lv9d'+(live?" on":"")+'"></i>'+h(s.email)+'</b><span>'+h(s.faculty||"")+' \u00b7 '+h(s.year||"")+' \u00b7 '+s.tonight+' answers tonight \u00b7 '+ago9(s.last_at)+'</span></div><div class="acts">'+(s.can_gift?'<div class="btn pri sm" onclick="giftForm9(\''+s.user_id+'\')">\ud83c\udf81 Send gift</div>':'<div class="btn sec sm dis" title="'+h(why)+'">\ud83c\udf81 '+h(why||"Not available")+'</div>')+'</div></div>'}).join(""):'<p class="sub">Nobody has answered a question in the last 4 hours.</p>')+'</div>';
 return o}
function giftForm9(uid){var s=((AS9.live||{}).students||[]).filter(function(x){return x.user_id===uid})[0];if(!s)return;var ms=DB.modules.filter(function(m){return m.year_id===s.year_id});
 ov9('<h2>Send a gift</h2><p class="sub" style="margin-bottom:12px">'+h(s.email)+' is answering right now. Choose what to unlock.</p><label class="pw9sel">Module<select id="gf-m">'+ms.map(function(m){var u=DB.units.filter(function(x){return x.id===m.unit_id})[0];return '<option value="'+m.id+'">'+h((u?u.name+" \u00b7 ":"")+m.name)+'</option>'}).join("")+'</select></label><label class="pw9sel" style="margin-top:10px">For how long<select id="gf-d"><option value="3">3 days</option><option value="7" selected>7 days</option><option value="14">14 days</option><option value="30">30 days</option></select></label><div class="btn pri" style="margin-top:14px" id="gf-b" onclick="sendGift9(\''+uid+'\')">Send gift</div><div class="pw9x"><span onclick="closeOv9()">Cancel</span></div>')}
function sendGift9(uid){var b=$("gf-b");if(b){b.classList.add("dis");b.textContent="Sending\u2026"}cl().rpc("send_gift",{uid:uid,mid:$("gf-m").value,days:parseInt($("gf-d").value)||7}).then(function(r){var d=r&&r.data;closeOv9();
 if(d==="ok")toast("Gift sent. They will see it now.","chk","#7ee08a");else toast(d==="not_active"?"They stopped answering, so no gift was sent":d==="cooldown"?"This student already got a gift recently":"Could not send","flag","#ffd166");loadLive9()})}

/* ================= Wave 2: public question links + readiness quiz (the funnel) ================= */
var PUB9={q:null,sel:[],done:false,quiz:null,i:0,ans:[],ref:""};
function ev9(k,ref){try{if(!cl())return;var r=cl().from("funnel_events").insert({kind:k,ref:ref||null});if(r&&r.then)r.then(function(){},function(){})}catch(e){}}
function pubBase9(){return location.origin+location.pathname}
function pubShell9(inner){var o=$("pub9");if(!o){o=document.createElement("div");o.id="pub9";document.body.appendChild(o)}o.innerHTML='<div class="pb9h"><b>BAMS</b><span class="pb9a" onclick="pubCta9()">'+(CLOUD.user?"Open the app":"Sign in free")+'</span></div><div class="pb9c">'+inner+'</div>';o.scrollTop=0}
function closePub9(){var o=$("pub9");if(o&&o.parentNode)o.parentNode.removeChild(o)}
function pubCta9(ref){ev9("click_signup",ref||PUB9.ref);try{if(!CLOUD.user&&(ref||PUB9.ref))localStorage.setItem("bams_from",ref||PUB9.ref)}catch(e){}closePub9();try{history.replaceState(null,"",location.pathname+location.search)}catch(e){}if(!CLOUD.user&&CLOUD.on){AS.gate=true;renderGate()}}
function waitClient9(f){var n=0,iv=setInterval(function(){n++;if(CLOUD.client||n>40){clearInterval(iv);f()}},150)}
function pubRoute9(){var m=(location.hash||"").match(/^#\/(quiz|pack|q)(?=\/|$)(?:\/([^\/]+))?(?:\/([^\/]+))?/);if(!m){closePub9();return}
 pubShell9('<div class="pb9k"><p class="sub">Loading\u2026</p></div>');waitClient9(function(){if(m[1]==="q")pubQ9(m[2]);else if(m[1]==="pack")pubPack9(m[2]);else if(!m[2])pubList9();else pubRun9(m[2],m[3])})}
addEventListener("hashchange",pubRoute9);
function pubOpts9(o,sel,reveal,cor){return o.map(function(t,i){var c="pb9o";if(reveal){if(cor.indexOf(i)>-1)c+=" ok";else if(sel.indexOf(i)>-1)c+=" no"}else if(sel.indexOf(i)>-1)c+=" sel";return '<div class="'+c+'"'+(reveal?'':' onclick="pubPick9('+i+')"')+'><b>'+String.fromCharCode(65+i)+'</b><span>'+h(t)+'</span></div>'}).join("")}
function pubCard9(ref,unit,hasQ,qs,qi){return '<div class="pb9k pb9cta"><h3>'+(unit?'Practise '+h(unit)+' the way you will be asked':'Keep practising with the full question bank')+'</h3><p>Faculty-specific questions, every wrong answer explained, and the exact line highlighted in your lesson PDF. Free to sign up.</p><div class="pb9b" onclick="pubCta9(\''+ref+'\')">Create my free account</div>'+(hasQ?'<div class="pb9l" onclick="location.hash=\'#/quiz/'+qs+'/'+qi+'\'">First, test my readiness on '+h(unit)+' (10 questions)</div>':'')+'</div>'}
/* ---- one public question ---- */
function pubQ9(id){PUB9.ref="q:"+id;PUB9.sel=[];PUB9.done=false;PUB9.q=null;ev9("open_q",PUB9.ref);
 cl().rpc("public_question",{qid:id}).then(function(r){var d=r&&r.data;if(!d){pubShell9('<div class="pb9k"><h2>This question is not available</h2><p class="sub">It may have been removed. You can still create a free account and practise the full bank.</p><div class="pb9b" onclick="pubCta9(\'q:none\')">Create my free account</div></div>');return}PUB9.q=d;pubDrawQ9()})}
function pubDrawQ9(){var d=PUB9.q,multi=d.correct.length>1,tag=[d.year,d.unit,d.module].filter(Boolean).join(" \u00b7 ");
 var o='<div class="pb9k"><span class="pb9t">'+h(tag)+'</span><div class="pb9s">'+h(d.stem)+'</div>'+(d.image_url?'<img class="pb9i" src="'+h(d.image_url)+'" alt="">':'')+(multi&&!PUB9.done?'<p class="sub" style="margin:-6px 0 10px">Select all that apply.</p>':'')+pubOpts9(d.options,PUB9.sel,PUB9.done,d.correct);
 if(!PUB9.done)o+=(multi?'<div class="pb9b" onclick="pubCheck9()" style="margin-top:6px">Check my answer</div>':'');
 else{var ok=PUB9.sel.length===d.correct.length&&PUB9.sel.every(function(x){return d.correct.indexOf(x)>-1}),w=PUB9.sel.filter(function(x){return d.correct.indexOf(x)<0})[0],nt=(d.option_notes||[])[w];
  o+='<div class="pb9r '+(ok?"ok":"no")+'">'+(ok?"Correct!":"Not quite.")+'</div><div class="pb9e"><h4>Explanation</h4><p>'+h(d.explanation||"")+'</p>'+(d.takeaway?'<p class="pb9tk"><b>Remember:</b> '+h(d.takeaway)+'</p>':'')+(nt?'<p class="sub"><b>Why your answer is wrong:</b> '+h(nt)+'</p>':'')+'</div>'
  +'<div class="pb9lock"><div class="pb9bl"><div class="pb9e"><h4>Why every other option is wrong</h4><p>Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor.</p><p>Ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi.</p></div><div class="pb9e"><h4>The exact line in your lesson PDF</h4><p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.</p></div></div><div class="pb9ov">\ud83d\udd12 Sign in to see the rest</div></div>'}
 o+='</div>';if(PUB9.done)o+=pubCard9("q:"+d.id,d.unit||d.module,d.has_quiz,d.quiz_sc,d.quiz_id);
 pubShell9(o)}
function pubPick9(i){var d=PUB9.q;if(!d||PUB9.done)return;var multi=d.correct.length>1;if(multi){var k=PUB9.sel.indexOf(i);if(k>-1)PUB9.sel.splice(k,1);else PUB9.sel.push(i);pubDrawQ9()}else{PUB9.sel=[i];pubCheck9()}}
function pubCheck9(){if(!PUB9.sel.length)return;PUB9.done=true;ev9("answer_q",PUB9.ref);pubDrawQ9()}
/* ---- readiness quiz ---- */
function pubList9(){PUB9.ref="quiz";ev9("open_quiz","quiz");cl().rpc("public_quiz_list").then(function(r){var L=(r&&r.data)||[];
 pubShell9('<div class="pb9k"><h2>How ready are you?</h2><p class="sub">Ten quick questions, about five minutes. You will see your score and exactly which lessons to revise. No account needed.</p></div>'+(L.length?L.map(function(x){return '<div class="pb9k pb9q" onclick="location.hash=\'#/quiz/'+x.sc+'/'+x.id+'\'"><div><b>'+h(x.name)+'</b><span class="sub">'+h(x.year||"")+' \u00b7 '+x.n+' questions</span></div><i>Start</i></div>'}).join(""):'<div class="pb9k"><p class="sub">No quizzes are ready yet. Come back soon.</p></div>'))})}
function pubRun9(sc,id){PUB9.ref="quiz:"+sc+":"+id;PUB9.i=0;PUB9.ans=[];PUB9.sel=[];ev9("start_quiz",PUB9.ref);
 cl().rpc("public_quiz",{sc:sc,gid:id}).then(function(r){var d=r&&r.data;if(!d){pubShell9('<div class="pb9k"><h2>This quiz is not available</h2><div class="pb9b" onclick="location.hash=\'#/quiz\'">See other quizzes</div></div>');return}PUB9.quiz=d;pubDrawQz9()})}
function pubDrawQz9(){var d=PUB9.quiz,n=d.questions.length;if(PUB9.i>=n)return pubResult9();var q=d.questions[PUB9.i],multi=q.correct.length>1;
 pubShell9('<div class="pb9k"><div class="pb9pg"><i style="width:'+Math.round(PUB9.i/n*100)+'%"></i></div><span class="pb9t">'+h(d.name)+' \u00b7 question '+(PUB9.i+1)+' of '+n+'</span><div class="pb9s">'+h(q.stem)+'</div>'+(multi?'<p class="sub" style="margin:-6px 0 10px">Select all that apply.</p>':'')+pubOpts9(q.options,PUB9.sel,false,[])+'<div class="pb9b'+(PUB9.sel.length?'':' dis')+'" onclick="pubNext9()" style="margin-top:6px">'+(PUB9.i+1<n?"Next":"See my score")+'</div></div>')}
function pubQzPick9(i){var q=PUB9.quiz.questions[PUB9.i];if(q.correct.length>1){var k=PUB9.sel.indexOf(i);if(k>-1)PUB9.sel.splice(k,1);else PUB9.sel.push(i)}else PUB9.sel=[i];pubDrawQz9()}
var _pp9=pubPick9;pubPick9=function(i){if(PUB9.quiz&&PUB9.ref.indexOf("quiz")===0)return pubQzPick9(i);return _pp9(i)};
function pubNext9(){if(!PUB9.sel.length)return;PUB9.ans.push(PUB9.sel.slice());PUB9.sel=[];PUB9.i++;pubDrawQz9()}
function pubResult9(){var d=PUB9.quiz,n=d.questions.length,miss=[],sc=0;d.questions.forEach(function(q,i){var a=PUB9.ans[i]||[],ok=a.length===q.correct.length&&a.every(function(x){return q.correct.indexOf(x)>-1});if(ok)sc++;else miss.push({q:q,a:a})});ev9("finish_quiz",PUB9.ref+":"+sc);
 var pct=sc/n,lab=pct>=.8?"You are in good shape":pct>=.5?"You are getting there":"Not ready yet, but this is fixable",ls=[];miss.forEach(function(m){var t=m.q.lesson||m.q.module;if(t&&ls.indexOf(t)<0)ls.push(t)});
 var o='<div class="pb9k pb9sc"><span class="pb9t">'+h(d.name)+'</span><div class="pb9n">'+sc+'<small>/'+n+'</small></div><h2>'+lab+'</h2>'+(ls.length?'<p class="sub">Lessons to revise first</p><div class="pb9ls">'+ls.slice(0,6).map(function(t){return '<span>'+h(t)+'</span>'}).join("")+'</div>':'<p class="sub">You answered everything correctly.</p>')+'</div>';
 if(miss.length){o+='<div class="pb9k"><h3>What you missed</h3>'+miss.map(function(m,i){var q=m.q,cr=q.correct.map(function(x){return q.options[x]}).join(", "),b='<div class="pb9m"><b>'+h(q.stem)+'</b><p class="sub">Correct answer: '+h(cr)+'</p><p>'+h(q.explanation||"")+'</p></div>';return i<2?b:'<div class="pb9lock"><div class="pb9bl">'+b+'</div></div>'}).join("")+(miss.length>2?'<div class="pb9ov2">\ud83d\udd12 Sign in to see the other '+(miss.length-2)+' explanations</div>':'')+'</div>'}
 o+=pubCard9(PUB9.ref,PUB9.ref.indexOf("pack")===0?"":d.name,false,"","");pubShell9(o)}
/* ---- share button on a question inside the app ---- */
var _rs9=renderExp;renderExp=function(){_rs9();try{if(!CLOUD.on||S.v!=="block")return;var c=cur();if(!c||!c.d[9]||!c.d[9].id||!c.d[9].cloud)return;var ev=$("exp").querySelector(".ev");if(ev&&!ev.querySelector(".sh9"))ev.insertAdjacentHTML("beforeend",'<div class="btn sec sm sh9" style="margin-top:12px;margin-left:8px" onclick="shareQ9(\''+c.d[9].id+'\')">Share this question</div>')}catch(e){}};
function shareQ9(id){var u=pubBase9()+"#/q/"+id;try{if(navigator.share){navigator.share({title:"BAMS question",url:u});return}}catch(e){}try{navigator.clipboard.writeText(u).then(function(){toast("Link copied. Anyone can try this question.","chk","#7ee08a")},function(){prompt("Copy this link",u)})}catch(e){prompt("Copy this link",u)}}
/* ---- count sign-ups that came from a public page ---- */
var _cfw9=claimRef9;claimRef9=function(){try{var f=localStorage.getItem("bams_from");if(f&&AC9.p&&cl()){localStorage.removeItem("bams_from");ev9("signup",f)}}catch(e){}return _cfw9()};
/* ---- Studio: readiness quiz tick box + public pages card ---- */
var _ed9Q=editor7;editor7=function(){var o=_ed9Q();try{if(AS.ed&&AS.ed.t==="questions")o=inject9(o,'<div class="adc ed7"><h3>Readiness quiz</h3><label style="display:flex;gap:10px;align-items:center;font-size:16px"><input type="checkbox" id="e-qz"'+(AS.ed.d.in_quiz?" checked":"")+' style="width:20px;height:20px"> Use this question in the public 10-question quiz for its unit</label><p class="sub" style="margin-top:6px">Pick your best trap questions. Anyone can take the quiz without an account, so only tick questions you are happy to show.</p></div>')}catch(e){}return o};
var _sy9Q=syncEd;syncEd=function(){_sy9Q();try{if(AS.ed&&AS.ed.t==="questions"&&$("e-qz"))AS.ed.d.in_quiz=$("e-qz").checked}catch(e){}};
var _lo9=loadOv9;loadOv9=function(){_lo9();try{cl().rpc("funnel_stats").then(function(r){AS9.fs=(r&&r.data)||{};if(AD.tab==="overview")renderAdmin()})}catch(e){}};
var _ov9F=ovTab9;ovTab9=function(){var o=_ov9F(),f=AS9.fs;if(!f)return o;var g=function(k){return f[k]||0};
 return o+'<div class="adc"><h3>Public pages (last 30 days)</h3><div class="pt9g">'+statC9("Question links opened",g("open_q"),g("answer_q")+" answered","")+statC9("Quizzes started",g("start_quiz"),g("finish_quiz")+" finished","")+statC9("Pressed sign up",g("click_signup"),g("signup")+" created an account","hero")+'</div><div class="btn sec sm" style="margin-top:12px" onclick="copyQuizLink9()">Copy the quiz link</div><p class="sub" style="margin-top:8px">Share the quiz link in your Telegram and Facebook groups. To share one question, open it in the app and press "Share this question".</p></div>'};
function copyQuizLink9(){var u=pubBase9()+"#/quiz";try{navigator.clipboard.writeText(u).then(function(){toast("Quiz link copied","chk","#7ee08a")},function(){prompt("Copy this link",u)})}catch(e){prompt("Copy this link",u)}}
setTimeout(pubRoute9,0);


/* ================= Insights: performance, hardest questions, ready packs ================= */
function pubPack9(id){PUB9.ref="pack:"+id;PUB9.i=0;PUB9.ans=[];PUB9.sel=[];ev9("start_quiz",PUB9.ref);
 cl().rpc("public_pack",{pid:id}).then(function(r){var d=r&&r.data;if(!d){pubShell9('<div class="pb9k"><h2>This pack is not available</h2><p class="sub">It may have been removed.</p><div class="pb9b" onclick="pubCta9(\'pack:none\')">Create my free account</div></div>');return}PUB9.quiz=d;pubDrawQz9()})}
AS9.pf={fac:"Djelfa",yr:null,d:null,mid:null,mname:"",hard:null,sel:{},order:[],name:"",busy:0};AS9.pk=null;
function pfYear9(){var p=AS9.pf;if(!p.yr&&DB.years.length){var y=DB.years.filter(function(y){return yNum(y)===2})[0]||DB.years[0];p.yr=y.id}return p.yr}
function loadPerf9(){var p=AS9.pf;pfYear9();p.busy=1;p.d=null;p.hard=null;p.mid=null;cl().rpc("perf_overview",{fac:p.fac,yid:p.yr}).then(function(r){p.busy=0;p.d=(r&&r.data)||{modules:[],students:[]};if(AD.tab==="perf")renderAdmin()})}
function pfSet9(k,v){var p=AS9.pf;if(Object.keys(p.sel).length&&!confirm("Changing this clears the questions you picked. Continue?"))return renderAdmin();p[k]=v;p.sel={};p.order=[];loadPerf9();renderAdmin()}
function pfMod9(id,nm){var p=AS9.pf;p.mid=id;p.mname=nm;p.hard=null;renderAdmin();cl().rpc("hard_questions",{fac:p.fac,yid:p.yr,mid:id}).then(function(r){p.hard=(r&&r.data)||[];if(AD.tab==="perf")renderAdmin()})}
function pfTog9(id){var p=AS9.pf;if(p.sel[id]){delete p.sel[id];p.order=p.order.filter(function(x){return x!==id})}else{var q=(p.hard||[]).filter(function(x){return x.id===id})[0];if(!q)return;p.sel[id]={stem:q.stem,mod:p.mname};p.order.push(id)}renderAdmin()}
function pfTop9(n){var p=AS9.pf;(p.hard||[]).slice(0,n).forEach(function(q){if(!p.sel[q.id]){p.sel[q.id]={stem:q.stem,mod:p.mname};p.order.push(q.id)}});renderAdmin()}
function pfClear9(){var p=AS9.pf;p.sel={};p.order=[];renderAdmin()}
function accC9(a,b){if(!a||a<5)return '<span class="pill8">Too early</span>';var pc=Math.round((a-b)/a*100);return '<span class="pill8 '+(pc>=70?"ok":pc>=50?"w":"bad")+'">'+pc+'% correct</span>'}
function perfTab9(){var p=AS9.pf;pfYear9();if(p.d===null){if(!p.busy)loadPerf9();return pfHead9()+'<div class="adc"><p class="sub">Loading\u2026</p></div>'}
 var d=p.d,o=pfHead9(),act=d.students.filter(function(s){return s.recent>0}).length;
 if(!d.students.length&&!d.modules.length)return o+'<div class="adc"><h3>No answers yet</h3><p class="sub">This fills up as students of this faculty and year answer questions. Only answers from now on are counted.</p></div>';
 o+='<div class="adc"><h3>Students \u00b7 '+d.students.length+' <span class="sub" style="font-weight:normal">('+act+' studying now)</span></h3>'+d.students.slice(0,40).map(function(s){return '<div class="sr7"><div class="tt"><b><i class="lv9d'+(s.recent>0?" on":"")+'"></i>'+h(s.email||"Unknown")+'</b><span>'+s.week+' answers this week \u00b7 last seen '+ago9(s.last_at)+'</span></div><div class="acts">'+accC9(s.att,s.wrong)+'</div></div>'}).join("")+'</div>';
 o+='<div class="adc"><h3>Modules</h3><p class="sub" style="margin-bottom:10px">Tap a module to see its hardest questions.</p>'+(d.modules.length?d.modules.map(function(m){return '<div class="sr7 pick'+(p.mid===m.id?" on":"")+'" onclick="pfMod9(\''+m.id+'\',\''+esc(m.name).replace(/'/g,"")+'\')"><div class="tt"><b>'+h(m.name)+'</b><span>'+(m.unit?h(m.unit)+' \u00b7 ':'')+m.att+' answers \u00b7 '+m.students+' students</span></div><div class="acts">'+accC9(m.att,m.wrong)+'</div></div>'}).join(""):'<p class="sub">No question answers recorded yet.</p>')+'</div>';
 if(p.mid){o+='<div class="adc"><h3>Hardest questions \u00b7 '+h(p.mname)+'</h3>';if(p.hard===null)o+='<p class="sub">Loading\u2026</p>';else if(!p.hard.length)o+='<p class="sub">Not enough answers yet. A question appears here after 3 attempts.</p>';else{o+='<div class="adr" style="margin-bottom:8px"><div class="btn sec sm" onclick="pfTop9(10)">Pick the top 10</div></div>'+p.hard.map(function(q){var pc=Math.round(q.wrong/q.att*100),on=!!p.sel[q.id];return '<div class="hq9'+(on?" on":"")+'" onclick="pfTog9(\''+q.id+'\')"><span class="ck">'+(on?"\u2713":"")+'</span><div><b>'+h(q.stem.length>150?q.stem.slice(0,150)+"\u2026":q.stem)+'</b><div class="bar9"><i style="width:'+pc+'%"></i></div><small>'+pc+'% wrong \u00b7 '+q.att+' attempts \u00b7 '+q.users+' students</small></div></div>'}).join("")}o+='</div>'}
 var n=p.order.length;if(n){var mods={};p.order.forEach(function(id){mods[p.sel[id].mod]=1});o+='<div class="pk9bar"><div><b>'+n+' question'+(n>1?"s":"")+' picked</b><small>from '+Object.keys(mods).join(", ")+'</small></div><input id="pk-n" placeholder="Name this pack" value="'+esc(p.name||"")+'" oninput="AS9.pf.name=this.value"><div class="btn pri sm" onclick="savePack9()">Save ready pack</div><div class="btn sec sm" onclick="pfClear9()">Clear</div></div>'}
 return o}
function pfHead9(){var p=AS9.pf;return '<div class="adc"><div class="adg"><label>Faculty<select onchange="pfSet9(\'fac\',this.value)">'+FAC.map(function(f){return '<option'+(f===p.fac?" selected":"")+'>'+f+'</option>'}).join("")+'</select></label><label>Year<select onchange="pfSet9(\'yr\',this.value)">'+DB.years.map(function(y){return '<option value="'+y.id+'"'+(y.id===p.yr?" selected":"")+'>'+h(y.name)+'</option>'}).join("")+'</select></label></div></div>'}
function savePack9(){var p=AS9.pf,nm=(($("pk-n")||{}).value||p.name||"").trim()||"Ready pack";if(!p.order.length)return;
 cl().from("ready_packs").insert({name:nm,faculty:p.fac,year_id:p.yr,question_ids:p.order.slice()}).select().then(function(r){if(r.error)return toast(r.error.message,"clock","#ff6b6b");toast("Pack saved. Copy its link below.","chk","#7ee08a");p.sel={};p.order=[];p.name="";AS9.pk=null;adTab("packs")})}
function loadPacks9(){if(!cl())return;cl().from("ready_packs").select("*").order("created_at",{ascending:false}).then(function(r){AS9.pk=(r&&r.data)||[];if(AD.tab==="packs")renderAdmin()});cl().from("funnel_events").select("kind,ref").like("ref","pack:%").limit(5000).then(function(r){var t={};((r&&r.data)||[]).forEach(function(e){var id=String(e.ref).split(":")[1];t[id]=t[id]||{s:0,f:0};if(e.kind==="start_quiz")t[id].s++;if(e.kind==="finish_quiz")t[id].f++});AS9.pkev=t;if(AD.tab==="packs")renderAdmin()})}
function packsTab9(){if(AS9.pk===null){loadPacks9();return '<div class="adc"><p class="sub">Loading\u2026</p></div>'}
 if(!AS9.pk.length)return '<div class="adc"><h3>Ready packs</h3><p class="sub">A ready pack is a short test made of your hardest questions. Open <b>Performance</b>, pick a module, tick the questions that students get wrong most, save the pack, then share its link in a group. Anyone can take it without an account.</p></div>';
 return '<div class="adc"><h3>Ready packs</h3><p class="sub" style="margin-bottom:10px">Share the link in a group. Students take the test, see their score, and are invited to sign up.</p>'+AS9.pk.map(function(k){var e=(AS9.pkev||{})[k.id]||{s:0,f:0},y=DB.years.filter(function(y){return y.id===k.year_id})[0];return '<div class="sr7"><div class="tt"><b>'+h(k.name)+'</b><span>'+k.question_ids.length+' questions \u00b7 '+h(k.faculty||"")+(y?' \u00b7 '+h(y.name):'')+' \u00b7 started '+e.s+' \u00b7 finished '+e.f+'</span></div><div class="acts"><div class="btn pri sm" onclick="copyPack9(\''+k.id+'\')">Copy link</div><div class="btn sec sm" onclick="window.open(pubBase9()+\'#/pack/'+k.id+'\')">Open</div><div class="btn sec sm" style="color:var(--bad)" onclick="delPack9(\''+k.id+'\')">Delete</div></div></div>'}).join("")+'</div>'}
function copyPack9(id){var u=pubBase9()+"#/pack/"+id;try{navigator.clipboard.writeText(u).then(function(){toast("Pack link copied","chk","#7ee08a")},function(){prompt("Copy this link",u)})}catch(e){prompt("Copy this link",u)}}
function delPack9(id){if(!confirm("Delete this pack? Its link will stop working."))return;cl().from("ready_packs").delete().eq("id",id).then(function(r){if(r.error)return toast(r.error.message,"clock","#ff6b6b");AS9.pk=null;renderAdmin()})}

/* ---- admin clarity: General, Codes, Campaigns, tab intros ---- */
function genTab9(){if(AS9.set===null||AS9.bundles===null){loadBundles9();return '<div class="adc"><p class="sub">Loading\u2026</p></div>'}
 var S=AS9.set||{};function f(l,id,v,ph,tp,hint){return '<label>'+l+'<input id="'+id+'"'+(tp?' type="'+tp+'" min="0"':'')+' value="'+esc(v)+'" placeholder="'+esc(ph||"")+'">'+(hint?'<span class="sub" style="font-size:12.5px">'+hint+'</span>':'')+'</label>'}
 return '<div class="adc"><h3>Payment</h3><p class="sub" style="margin-bottom:8px">What students see when they pay.</p><div class="adg">'+f("BaridiMob RIP","st-rip",S.baridimob_rip||"","Your RIP number","","Shown on the payment window")+f("Short note (optional)","st-note",S.payment_note||"","e.g. Send the exact amount","","Printed under the RIP")+'</div></div>'
 +'<div class="adc"><h3>Help</h3><p class="sub" style="margin-bottom:8px">Where a student goes when something is wrong.</p><div class="adg">'+f("Telegram username or link","st-help",S.help_url||"","@yourname or https://t.me/yourname","","Appears as the Help link in the app")+'</div></div>'
 +'<div class="adc"><h3>Rules</h3><p class="sub" style="margin-bottom:8px">Two numbers that decide when things unlock.</p><div class="adg">'+f("Smallest payout for a partner (DA)","st-pmin",S.payout_min||"3000","","number","A partner can ask to be paid once they are owed this much")+f("Answers needed before a gift","st-gmin",S.gift_min_answers||"15","","number","The gift button on Live tonight works only after a student answered this many in 4 hours")+'</div></div>'
 +'<div class="adr"><div class="btn pri" onclick="saveSet9()">Save changes</div></div>'}
function codesTab9(){if(AS9.pt===null)loadPart9();if(AS9.pcodes===null)loadCodes9();return codesCard9()}
var CT9={ramadan:["Ramadan Mubarak","Shorter days, calmer nights. Ten questions after Iftar keep you moving without wearing you out."],eid:["Eid Mubarak","Wishing you and your family a blessed Eid. Rest well, the question bank will be here when you are back."],exam:["Exam week, you have got this","Open Today's review to clear your mistakes, then take the readiness quiz."],custom:["",""]};
var CK9={ramadan:"Ramadan",eid:"Eid",exam:"Exam time",custom:"Your own message"};
function campState9(c){var t=new Date().toISOString().slice(0,10);return !c.active?["Paused",""]:t<c.starts_on?["Scheduled","w"]:t>c.ends_on?["Ended",""]:["Showing now","ok"]}
function loadCamp9(){if(!cl())return;cl().from("campaigns").select("*").order("starts_on",{ascending:false}).then(function(r){AS9.camp=(r&&r.data)||[];if(AD.tab==="campaigns")renderAdmin()})}
function campTab9(){if(AS9.camp===undefined||AS9.camp===null){AS9.camp=null;loadCamp9()}
 var L=AS9.camp||[],t=new Date().toISOString().slice(0,10),w=new Date(Date.now()+6048e5).toISOString().slice(0,10);
 return '<div class="adc"><h3>New banner</h3><p class="sub" style="margin-bottom:8px">A short message shown at the top of every student\u2019s Home between two dates. Pick an occasion to fill it in, then edit the words.</p><div class="adg"><label>Occasion<select id="cp-k" onchange="campFill9()">'+Object.keys(CK9).map(function(k){return '<option value="'+k+'">'+CK9[k]+'</option>'}).join("")+'</select></label><label>Who sees it<select id="cp-f"><option value="">Everyone</option>'+FAC.map(function(x){return '<option>'+h(x)+'</option>'}).join("")+'</select></label><label>From<input id="cp-a" type="date" value="'+t+'"></label><label>Until<input id="cp-b" type="date" value="'+w+'"></label></div><label style="display:block;margin-top:8px">Title<input id="cp-t" class="oin" placeholder="A few words"></label><label style="display:block;margin-top:8px">Message<textarea id="cp-m" class="oin" rows="3" placeholder="One or two sentences"></textarea></label><div class="adr" style="margin-top:10px"><div class="btn pri sm" onclick="addCamp9()">Add banner</div></div></div>'
 +'<div class="adc"><h3>Your banners</h3>'+(AS9.camp===null?'<p class="sub">Loading\u2026</p>':L.length?L.map(function(c){var s=campState9(c);return '<div class="sr7"><div class="tt"><b>'+h(c.title)+' <span class="pill8 '+s[1]+'">'+s[0]+'</span></b><span>'+dt9(c.starts_on)+' to '+dt9(c.ends_on)+' \u00b7 '+(c.faculty?h(c.faculty):'everyone')+'</span></div><div class="acts"><div class="btn sec sm" onclick="togCamp9(\''+c.id+'\','+(c.active?"false":"true")+')">'+(c.active?"Pause":"Resume")+'</div><div class="btn sec sm" style="color:var(--bad)" onclick="delCamp9(\''+c.id+'\')">Delete</div></div></div>'}).join(""):'<p class="sub">Nothing yet. Ramadan and Eid dates change each year, so add them when they get close.</p>')+'</div>'}
function campFill9(){var k=$("cp-k").value,x=CT9[k]||["",""];$("cp-t").value=x[0];$("cp-m").value=x[1]}
function addCamp9(){var t=$("cp-t").value.trim(),m=$("cp-m").value.trim(),a=$("cp-a").value,b=$("cp-b").value;if(!t)return toast("Write a title","flag","#ffd166");if(!a||!b||b<a)return toast("Check the dates","flag","#ffd166");
 cl().from("campaigns").insert({kind:$("cp-k").value,title:t,body:m,starts_on:a,ends_on:b,faculty:$("cp-f").value||null}).select().then(function(r){if(r.error)return toast(r.error.message,"clock","#ff6b6b");toast("Banner added","chk","#7ee08a");loadCamp9()})}
function togCamp9(id,on){cl().from("campaigns").update({active:on}).eq("id",id).select().then(function(r){if(r.error)return toast(r.error.message,"clock","#ff6b6b");loadCamp9()})}
function delCamp9(id){if(!confirm("Delete this banner?"))return;cl().from("campaigns").delete().eq("id",id).then(function(r){if(r.error)return toast(r.error.message,"clock","#ff6b6b");loadCamp9()})}
var ADI9={interest:"Which lessons students highlight most, and how they do on the questions linked to each lesson.",reports:"Mistakes students noticed in questions. Fix the question, then mark the report done.",concepts:"Medical terms and how they connect. This is the map the AI will use to explain why things happen.",overview:"How the platform is doing today.",live:"Students answering right now. Send a thank-you gift to someone studying late.",content:"Your years, units, modules and lessons.",questions:"Find and edit any question.",docs:"The lesson PDFs that questions point to.",import:"Add many questions at once from a file.",pay:"Receipts students sent. Open one, check it, approve or refuse.",access:"What each year or unit costs, per faculty.",codes:"Discount codes you give out. Students type them when paying.",partners:"People who bring students and earn a share.",students:"Everyone who signed up.",perf:"Who is studying, and which questions most students get wrong.",packs:"Hand-picked sets of hard questions, shared as a link.",campaigns:"Messages at the top of Home on special dates.",general:"Payment number, help link and two rules.",team:"Who else can edit content.",status:"Connection check and a full backup file."};
var _an9=adNav9;adNav9=function(t){var o=_an9(t);return o+(ADI9[AD.tab]&&!AS.ed?'<div class="adi9">'+ADI9[AD.tab]+'</div>':'')};
/* student banner */
function campB9(){if(DB.role||!window.CAMP9)return"";var t=new Date().toISOString().slice(0,10),f=(typeof PF!=="undefined"&&PF.fac)||"",o="";CAMP9.forEach(function(c){if(!c.active||t<c.starts_on||t>c.ends_on||(c.faculty&&c.faculty!==f))return;try{if(localStorage.getItem("bams_cp_"+c.id))return}catch(e){}o+='<div class="cp9"><div><b>'+h(c.title)+'</b>'+(c.body?'<span>'+h(c.body)+'</span>':'')+'</div><i onclick="this.parentNode.remove();try{localStorage.setItem(\'bams_cp_'+c.id+'\',1)}catch(e){}" aria-label="Close">\u00d7</i></div>'});return o}
var _rhc9=renderHome;renderHome=function(){var r=_rhc9.apply(this,arguments);try{if(window.CAMP9===undefined&&cl()&&!DB.role){window.CAMP9=[];cl().from("campaigns").select("*").then(function(q){window.CAMP9=(q&&q.data)||[];if(typeof renderHome==="function"&&$("home"))renderHome()})}var el=$("home"),b=campB9();if(el&&b&&!el.querySelector(".cp9"))el.insertAdjacentHTML("afterbegin",b)}catch(e){}return r};

/* ---- data foundation: what option was picked, how long it took, exam source, benchmark ---- */
var _rm29=renderMid;renderMid=function(){try{var c=cur();if(c){var k=key(c.s,c.q);if(AL9.t0k!==k){AL9.t0k=k;AL9.t0=Date.now()}}}catch(e){}return _rm29.apply(this,arguments)};
var _an29=answer;answer=function(i){try{var c=cur();if(c){var k=key(c.s,c.q);if(S.ans[k]===undefined)AL9.ls={k:k,i:i,ms:Math.min(600000,Math.max(0,Date.now()-(AL9.t0||Date.now())))}}}catch(e){}return _an29.apply(this,arguments)};
var _ed29=editor7;editor7=function(){var o=_ed29();try{if(AS.ed&&AS.ed.t==="questions")o=inject9(o,'<div class="adc ed7"><h3>Source and testing</h3><label>Which exam is it from? (optional)<input id="e-src" class="oin" value="'+esc(AS.ed.d.exam_source||"")+'" placeholder="e.g. Oran 2023 rattrapage"></label><label style="display:flex;gap:10px;align-items:center;font-size:16px;margin-top:10px"><input type="checkbox" id="e-bm"'+(AS.ed.d.is_benchmark?" checked":"")+' style="width:20px;height:20px"> Keep as a test question for the future AI</label><p class="sub" style="margin-top:6px">Tick this only for your trickiest questions. They are kept out of anything used to train the AI so they can test it fairly.</p></div>')}catch(e){}return o};
var _sy29=syncEd;syncEd=function(){_sy29();try{if(AS.ed&&AS.ed.t==="questions"){if($("e-src"))AS.ed.d.exam_source=$("e-src").value;if($("e-bm"))AS.ed.d.is_benchmark=$("e-bm").checked}}catch(e){}};

/* ---- concepts: the medical dictionary and its links ---- */
var CC9={l:null,k:null,t:null,q:"",o:null,busy:0};
var REL9={CAUSES:"causes",TREATS:"treats",CONTRAINDICATED_IN:"is contraindicated in",PART_OF:"is part of",PREREQUISITE_OF:"must be learned before",SIGN_OF:"is a sign of",COMPLICATION_OF:"is a complication of",DIAGNOSED_BY:"is diagnosed by"};
function loadCon9(){if(!cl())return;CC9.busy=1;Promise.all([cl().from("concepts").select("*").order("name_en"),cl().from("concept_links").select("*").order("created_at",{ascending:false}),cl().from("concept_tags").select("*")]).then(function(r){CC9.l=(r[0]&&r[0].data)||[];CC9.k=(r[1]&&r[1].data)||[];CC9.t=(r[2]&&r[2].data)||[];CC9.busy=0;if(AD.tab==="concepts")renderAdmin()})}
function cnm9(id){var c=(CC9.l||[]).filter(function(x){return x.id===id})[0];return c?(c.name_en||c.name_fr||c.slug):"?"}
function conTab9(){if(CC9.l===null){if(!CC9.busy)loadCon9();return '<div class="adc"><p class="sub">Loading\u2026</p></div>'}
 var L=CC9.l,K=CC9.k,T=CC9.t,pr=K.filter(function(x){return x.status==="proposed"}),ap=K.filter(function(x){return x.status==="approved"}),q=CC9.q.toLowerCase(),o="";
 if(pr.length)o+='<div class="adc"><h3>Links waiting for your review ('+pr.length+')</h3><p class="sub" style="margin-bottom:8px">Read each sentence. Approve it only if it is medically right.</p>'+pr.map(function(k){return '<div class="sr7"><div class="tt"><b>'+h(cnm9(k.from_id))+' <span style="font-weight:500;color:var(--sub)">'+REL9[k.rel]+'</span> '+h(cnm9(k.to_id))+'</b>'+(k.note?'<span>'+h(k.note)+'</span>':'')+'</div><div class="acts"><div class="btn pri sm" onclick="setLink9(\''+k.id+'\',\'approved\')">Approve</div><div class="btn sec sm" onclick="setLink9(\''+k.id+'\',\'rejected\')">Reject</div></div></div>'}).join("")+'</div>';
 o+='<div class="adc"><h3>Add a concept</h3><p class="sub" style="margin-bottom:8px">One medical idea, written in each language. Add the short forms people use, for example IDM.</p><div class="adg"><label>French<input id="cn-fr" placeholder="Infarctus du myocarde"></label><label>English<input id="cn-en" placeholder="Myocardial infarction"></label><label>Arabic<input id="cn-ar" dir="rtl"></label><label>Short forms (comma)<input id="cn-ab" placeholder="IDM, MI"></label><label>MeSH ID (optional)<input id="cn-me" placeholder="D009203"></label><label>ICD-11 code (optional)<input id="cn-ic" placeholder="BA41"></label><label>SNOMED code (optional)<input id="cn-sn" placeholder="22298006"></label></div><div class="adr"><div class="btn pri sm" onclick="addCon9()">Add concept</div></div></div>';
 o+='<div class="adc"><h3>Concepts ('+L.length+')</h3><input class="oin sm" placeholder="Search in any language" value="'+esc(CC9.q)+'" oninput="CC9.q=this.value;renderAdmin()" style="margin-bottom:8px">'+(L.length?'':'<p class="sub">No concepts yet. Start with ten or twenty from one module.</p>')
 +L.filter(function(c){return !q||[c.name_fr,c.name_en,c.name_ar,c.slug].concat(c.abbreviations||[]).join(" ").toLowerCase().indexOf(q)>-1}).slice(0,60).map(function(c){var on=CC9.o===c.id,nk=ap.filter(function(k){return k.from_id===c.id||k.to_id===c.id}).length,nt=T.filter(function(t){return t.concept_id===c.id}).length;
  var r='<div class="sr7"><div class="tt" onclick="CC9.o=\''+(on?"":c.id)+'\';renderAdmin()" style="cursor:pointer"><b>'+h(c.name_en||c.name_fr||c.slug)+'</b><span>'+[c.name_fr,c.name_ar].filter(Boolean).map(h).join(" \u00b7 ")+((c.abbreviations||[]).length?' \u00b7 '+h(c.abbreviations.join(", ")):'')+'</span><span>'+nk+' links \u00b7 in '+nt+' lessons/questions'+(c.mesh_id?' \u00b7 MeSH '+h(c.mesh_id):'')+(c.icd11_code?' \u00b7 ICD-11 '+h(c.icd11_code):'')+(c.snomed_code?' \u00b7 SNOMED '+h(c.snomed_code):'')+'</span></div><div class="acts"><div class="btn sec sm" onclick="CC9.o=\''+(on?"":c.id)+'\';renderAdmin()">'+(on?"Close":"Open")+'</div></div></div>';
  if(on){var mine=ap.filter(function(k){return k.from_id===c.id||k.to_id===c.id});
   r+='<div class="adc" style="margin:0 0 10px;background:var(--pri)"><h4 style="margin:0 0 6px">Links</h4>'+(mine.length?mine.map(function(k){return '<div class="sr7"><div class="tt"><span>'+h(cnm9(k.from_id))+' <b>'+REL9[k.rel]+'</b> '+h(cnm9(k.to_id))+'</span></div><div class="acts"><div class="btn sec sm" style="color:var(--bad)" onclick="delLink9(\''+k.id+'\')">Remove</div></div></div>'}).join(""):'<p class="sub">No links yet.</p>')
   +'<div class="adg" style="margin-top:8px"><label>This concept<select id="lk-r">'+Object.keys(REL9).map(function(x){return '<option value="'+x+'">'+REL9[x]+'</option>'}).join("")+'</select></label><label>Other concept<select id="lk-t">'+L.filter(function(x){return x.id!==c.id}).map(function(x){return '<option value="'+x.id+'">'+h(x.name_en||x.name_fr)+'</option>'}).join("")+'</select></label></div><div class="adr"><div class="btn pri sm" onclick="addLink9(\''+c.id+'\')">Add link</div></div>'
   +'<h4 style="margin:14px 0 6px">Appears in</h4>'+T.filter(function(t){return t.concept_id===c.id}).map(function(t){var ls=t.lesson_id?DB.lessons.filter(function(x){return x.id===t.lesson_id})[0]:null,qs=t.question_id?DB.questions.filter(function(x){return x.id===t.question_id})[0]:null;return '<div class="sr7"><div class="tt"><span>'+(ls?'Lesson: '+h(ls.title):qs?'Question: '+h((qs.stem||"").slice(0,70)):'Item')+'</span></div><div class="acts"><div class="btn sec sm" onclick="delTag9(\''+t.id+'\')">Remove</div></div></div>'}).join("")
   +'<div class="adg" style="margin-top:8px"><label>Add to a lesson<select id="tg-l"><option value="">Choose a lesson</option>'+DB.lessons.slice().sort(function(a,b){return (a.title||"").localeCompare(b.title||"")}).map(function(x){return '<option value="'+x.id+'">'+h(x.title)+'</option>'}).join("")+'</select></label></div><div class="adr"><div class="btn sec sm" onclick="addTag9(\''+c.id+'\')">Add to lesson</div><div class="btn sec sm" style="color:var(--bad)" onclick="delCon9(\''+c.id+'\')">Delete concept</div></div></div>'}
  return r}).join("")+'</div>';return o}
function addCon9(){var fr=$("cn-fr").value.trim(),en=$("cn-en").value.trim(),ar=$("cn-ar").value.trim();if(!fr&&!en)return toast("Write the name in French or English","flag","#ffd166");
 var slug=(en||fr).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
 cl().from("concepts").insert({slug:slug,name_fr:fr,name_en:en,name_ar:ar,abbreviations:$("cn-ab").value.split(",").map(function(x){return x.trim()}).filter(Boolean),mesh_id:$("cn-me").value.trim()||null,icd11_code:$("cn-ic").value.trim()||null,snomed_code:$("cn-sn").value.trim()||null}).select().then(function(r){if(r.error)return toast(/duplicate/.test(r.error.message)?"That concept already exists":r.error.message,"clock","#ff6b6b");toast("Concept added","chk","#7ee08a");loadCon9()})}
function delCon9(id){if(!confirm("Delete this concept and its links?"))return;cl().from("concepts").delete().eq("id",id).then(function(r){if(r.error)return toast(r.error.message,"clock","#ff6b6b");CC9.o=null;loadCon9()})}
function addLink9(id){var rel=$("lk-r").value,to=$("lk-t").value;if(!to)return toast("Add another concept first","flag","#ffd166");cl().from("concept_links").insert({from_id:id,rel:rel,to_id:to,status:"approved"}).select().then(function(r){if(r.error)return toast(/duplicate/.test(r.error.message)?"That link already exists":r.error.message,"clock","#ff6b6b");loadCon9()})}
function setLink9(id,s){cl().from("concept_links").update({status:s}).eq("id",id).select().then(function(r){if(r.error)return toast(r.error.message,"clock","#ff6b6b");loadCon9()})}
function delLink9(id){cl().from("concept_links").delete().eq("id",id).then(function(r){if(r.error)return toast(r.error.message,"clock","#ff6b6b");loadCon9()})}
function addTag9(id){var l=$("tg-l").value;if(!l)return toast("Choose a lesson","flag","#ffd166");cl().from("concept_tags").insert({concept_id:id,lesson_id:l}).select().then(function(r){if(r.error)return toast(/duplicate/.test(r.error.message)?"Already added":r.error.message,"clock","#ff6b6b");loadCon9()})}
function delTag9(id){cl().from("concept_tags").delete().eq("id",id).then(function(r){if(r.error)return toast(r.error.message,"clock","#ff6b6b");loadCon9()})}

/* ---- reports from students + export for the AI ---- */
var CR9={l:null,n:0,busy:0};
function loadRep9(){if(!cl()||CR9.busy)return;CR9.busy=1;cl().from("content_reports").select("*").order("created_at",{ascending:false}).limit(300).then(function(r){CR9.l=(r&&r.data)||[];CR9.n=CR9.l.filter(function(x){return x.status==="open"}).length;CR9.busy=0;if(AD.tab==="reports"||AD.tab==="content")renderAdmin()})}
var _ra29=renderAdmin;renderAdmin=function(){var r=_ra29.apply(this,arguments);try{if(CR9.l===null&&!CR9.busy&&DB.role)loadRep9()}catch(e){}return r};
function repTab9(){if(CR9.l===null){loadRep9();return '<div class="adc"><p class="sub">Loading\u2026</p></div>'}
 var K={wrong_answer:"The answer looks wrong",typo:"Typo or wording",unclear:"Explanation unclear",other:"Something else"},L=CR9.l.filter(function(x){return x.status==="open"}),D=CR9.l.filter(function(x){return x.status==="done"}).slice(0,10);
 function row(x,open){var q=x.question_id?DB.questions.filter(function(z){return z.id===x.question_id})[0]:null;return '<div class="sr7"><div class="tt"><b>'+h(K[x.kind]||x.kind)+'</b><span>'+(q?h((q.stem||"").slice(0,110)):'Question not found')+'</span>'+(x.note?'<span style="color:var(--text)">\u201c'+h(x.note)+'\u201d</span>':'')+'<span>'+dt9(x.created_at)+'</span></div><div class="acts">'+(q?'<div class="btn sec sm" onclick="s7edit(\'questions\',\''+q.id+'\')">Open question</div>':'')+(open?'<div class="btn pri sm" onclick="repDone9(\''+x.id+'\')">Done</div>':'')+'</div></div>'}
 return '<div class="adc"><h3>Waiting ('+L.length+')</h3>'+(L.length?L.map(function(x){return row(x,1)}).join(""):'<p class="sub">Nothing waiting. Students can report a mistake from any explanation.</p>')+'</div>'+(D.length?'<div class="adc"><h3>Recently done</h3>'+D.map(function(x){return row(x,0)}).join("")+'</div>':'')}
function repDone9(id){cl().from("content_reports").update({status:"done"}).eq("id",id).select().then(function(r){if(r.error)return toast(r.error.message,"clock","#ff6b6b");CR9.l=null;loadRep9()})}
var _rs29=renderExp;renderExp=function(){_rs29();try{if(!CLOUD.on||S.v!=="block"||DB.role)return;var c=cur();if(!c||!c.d[9]||!c.d[9].id||!c.d[9].cloud)return;var ev=$("exp").querySelector(".ev");if(ev&&!ev.querySelector(".rp9"))ev.insertAdjacentHTML("beforeend",'<div class="btn sec sm rp9" style="margin-top:12px;margin-left:8px" onclick="reportQ9(\''+c.d[9].id+'\')">Report a mistake</div>')}catch(e){}};
function reportQ9(id){ov9('<h2 style="margin-bottom:6px">Report a mistake</h2><p class="sub" style="margin-bottom:10px">Thank you for helping us keep BAMS correct.</p><label class="sub">What is wrong?<select id="rp-k" class="oin" style="margin:4px 0 10px"><option value="wrong_answer">The answer looks wrong</option><option value="typo">Typo or wording</option><option value="unclear">The explanation is unclear</option><option value="other">Something else</option></select></label><label class="sub">Tell us more (optional)<textarea id="rp-n" class="oin" rows="3" maxlength="1000" style="margin-top:4px"></textarea></label><div class="adr" style="margin-top:12px"><div class="btn pri" onclick="sendRep9(\''+id+'\')">Send</div><div class="btn sec" onclick="closeOv9()">Cancel</div></div>')}
function sendRep9(id){cl().from("content_reports").insert({question_id:id,kind:$("rp-k").value,note:$("rp-n").value.trim()}).then(function(r){if(r.error)return toast("Could not send. Try again.","clock","#ff6b6b");closeOv9();toast("Thank you. We will check it.","chk","#7ee08a")})}
var _stt29=statusTab;statusTab=function(){var o=_stt29();return o+(DB.role==="admin"?'<div class="adc"><h3>Export for the AI</h3><p class="sub" style="margin-bottom:10px">One file with your lessons (with paragraph IDs), questions, source passages, concepts and approved links, plus how often each question is missed. No student names or emails. Questions marked as test questions are labelled so they stay out of training.</p><div class="btn pri sm" onclick="exportAI9()">Download export</div></div>':'')};
function exportAI9(){if(!cl())return;toast("Preparing the file\u2026","chk","#7ee08a");
 Promise.all([cl().from("lesson_text").select("*"),cl().from("lesson_articles").select("lesson_id,body"),cl().from("annotations").select("id,question_id,page,source_text,lesson_ref,documents(code,title)"),cl().from("concepts").select("*"),cl().from("concept_links").select("*").eq("status","approved"),cl().from("concept_tags").select("*"),cl().rpc("qstats_export"),cl().rpc("block_heat"),cl().rpc("lesson_interest")]).then(function(r){
  var tx={},bd={},st={},cn={},ht={},li={};(r[8]&&r[8].data||[]).forEach(function(x){li[x.lesson_id]=x});var thr9=intThr9(r[8]&&r[8].data||[]);(r[7]&&r[7].data||[]).forEach(function(x){ht[x.lesson_id+"|"+x.block_id]=x.users});(r[0].data||[]).forEach(function(x){tx[x.lesson_id]=x.plain});(r[1].data||[]).forEach(function(x){bd[x.lesson_id]=x.body});(r[6].data||[]).forEach(function(x){st[x.question_id]=x});(r[3].data||[]).forEach(function(x){cn[x.id]=x});
  var tg={};(r[5].data||[]).forEach(function(t){var k=t.lesson_id||t.question_id;(tg[k]=tg[k]||[]).push((cn[t.concept_id]||{}).slug)});
  var P=function(id){var m=DB.modules.filter(function(x){return x.id===id})[0]||{},u=DB.units.filter(function(x){return x.id===m.unit_id})[0]||{},y=DB.years.filter(function(x){return x.id===m.year_id})[0]||{};return {year:y.name||null,unit:u.name||u.title||null,module:m.name||m.title||null}};
  var out=[];
  DB.lessons.forEach(function(l){var blocks=[];try{((bd[l.id]||{}).sections||[]).forEach(function(s){var d=new DOMParser().parseFromString("<div>"+(s.html||"")+"</div>","text/html");d.querySelectorAll("[data-block-id]").forEach(function(e){blocks.push({id:e.getAttribute("data-block-id"),text:e.textContent.replace(/\s+/g," ").trim(),highlighted_by:ht[l.id+"|"+e.getAttribute("data-block-id")]||0})})})}catch(e){}
   out.push(Object.assign({type:"lesson",id:l.id,title:l.title,published:l.article_status==="published",reviewed:!!l.reviewed_at,concepts:tg[l.id]||[],signals:(function(){var x=li[l.id]||{};var lb=intLab9(x,thr9);return {students_highlighting:x.students||0,highlights:x.highlights||0,qbank_attempts:x.att||0,qbank_wrong_rate:(x.att>=10?Math.round(1000*x.wrong/x.att)/1000:null),label:lb?lb[0]:null}})(),text:tx[l.id]||"",blocks:blocks},P(l.module_id)))});
  var an={};(r[2].data||[]).forEach(function(a){(an[a.question_id]=an[a.question_id]||[]).push({document:(a.documents||{}).code||null,page:a.page,text:a.source_text})});
  DB.questions.forEach(function(q){var s=st[q.id]||{},att=s.att||0;out.push(Object.assign({type:"question",id:q.id,lesson_id:q.lesson_id,faculty:q.faculty||null,exam_source:q.exam_source||null,split:q.is_benchmark?"benchmark":"train",published:q.status==="published",concepts:tg[q.id]||[],stem:q.stem,options:q.options,correct:q.correct,explanation:q.explanation,option_notes:q.option_notes,takeaway:q.takeaway,sources:an[q.id]||[],stats:{attempts:att,wrong_rate:att>=3?Math.round(1000*s.wrong/att)/1000:null,picks:s.picks||{}}},P(q.module_id)))});
  (r[3].data||[]).forEach(function(c){out.push({type:"concept",slug:c.slug,fr:c.name_fr,en:c.name_en,ar:c.name_ar,short_forms:c.abbreviations,mesh:c.mesh_id,icd11:c.icd11_code,snomed:c.snomed_code})});
  (r[4].data||[]).forEach(function(k){out.push({type:"link",from:(cn[k.from_id]||{}).slug,relation:k.rel,to:(cn[k.to_id]||{}).slug})});
  var b=new Blob([out.map(function(x){return JSON.stringify(x)}).join("\n")],{type:"application/x-ndjson"}),a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="bams-ai-export-"+new Date().toISOString().slice(0,10)+".jsonl";document.body.appendChild(a);a.click();setTimeout(function(){a.remove()},500);toast(out.length+" records exported","chk","#7ee08a")}).catch(function(){toast("Export failed","clock","#ff6b6b")})}

/* ---- new school year: upload a new version of a PDF and carry the highlights over ---- */
var _dt32=docsTab;docsTab=function(){var o=_dt32();if(!AS8.docs)return o;
 var k=o.indexOf("<h3>Documents ("),head=k>-1?o.slice(0,k):o,tail=k>-1?o.slice(k):"",n=0;
 tail=tail.replace(/<div class="sr7"><div class="tt"><b>([^<]*)<\/b><span>([^<]*)/g,function(m,t,s){var d=AS8.docs[n++]||{};return '<div class="sr7"'+(d.archived?' style="opacity:.6"':'')+'><div class="tt"><b>'+t+'</b><span>'+s+(d.school_year?' \u00b7 '+h(d.school_year):'')});
 n=0;tail=tail.replace(/<div class="btn sec sm" onclick="prevDoc8\('([^']+)'\)">Open<\/div>/g,function(m,id){var d=AS8.docs.filter(function(x){return x.id===id})[0]||{};return m+(d.archived?'<span class="pill8">Old version</span>':'<div class="btn sec sm" onclick="newVer8(\''+id+'\')">New version</div>')});
 return head+tail};
function newVer8(id){var d=AS8.docs.filter(function(x){return x.id===id})[0];if(!d)return;var y=new Date().getFullYear(),guess=(d.school_year&&/^\d{4}/.test(d.school_year))?(parseInt(d.school_year)+1)+"-"+String((parseInt(d.school_year)+2)%100).padStart(2,"0"):y+"-"+String((y+1)%100).padStart(2,"0");
 ov9('<h2 style="margin-bottom:6px">New version of \u201c'+h(d.title)+'\u201d</h2><p class="sub" style="margin-bottom:10px">Upload this year\u2019s PDF. We copy every source highlight onto it and look for the same sentence. The ones we find are ready. The ones we cannot find are marked for you to check. The old PDF is kept, but students stop seeing it.</p><label class="sub">School year<input id="nv-y" class="oin" value="'+guess+'" style="margin:4px 0 10px"></label><label class="sub">New PDF file<input id="nv-f" type="file" accept="application/pdf" style="margin-top:4px"></label><div class="adr" style="margin-top:12px"><div class="btn pri" onclick="runVer8(\''+id+'\')">Start</div><div class="btn sec" onclick="closeOv9()">Cancel</div></div>')}
function runVer8(id){if(AS8.dbusy)return;var d=AS8.docs.filter(function(x){return x.id===id})[0],f=$("nv-f").files[0],yr=($("nv-y").value||"").trim();if(!f)return toast("Choose the new PDF","flag","#ffd166");if(!yr)return toast("Write the school year","flag","#ffd166");if(f.size>52428800)return toast("The file is bigger than 50 MB","flag","#ffd166");
 closeOv9();AS8.dbusy=true;AS8.dmsg="Checking the new PDF...";renderAdmin();
 var base=d.code.replace(/-\d{4}(-\d{2})?$/,""),code=(base+"-"+yr).replace(/[^A-Za-z0-9._-]/g,"-"),path="f-"+Date.now().toString(36)+Math.random().toString(36).slice(2,8)+".pdf",pages=0,nd=null,npdf=null,total=0,okN=0,badN=0;
 lib8().then(function(L){return f.arrayBuffer().then(function(ab){return L.getDocument({data:new Uint8Array(ab)}).promise})}).then(function(pdf){pages=pdf.numPages;AS8.dmsg="Uploading "+pages+" pages...";renderAdmin();return store9.put(path,f,{contentType:"application/pdf"})})
 .then(function(r){if(r.error)throw r.error;return cl().from("documents").insert({code:code,title:d.title,file_path:path,page_count:pages,module_id:d.module_id,lesson_id:d.lesson_id,unit_id:d.unit_id,faculty:d.faculty,school_year:yr,replaces:d.id}).select().single()})
 .then(function(r){if(r.error){store9.del([path]);throw r.error}nd=r.data;AS8.dmsg="Reading the text of the new PDF...";renderAdmin();return pdfOf8(nd)})
 .then(function(pdf){npdf=pdf;return indexPdf8(pdf,nd.id,function(a,n){AS8.dmsg="Reading text: page "+a+" of "+n;renderAdmin()})})
 .then(function(){return cl().from("annotations").select("*").eq("document_id",d.id).order("position")})
 .then(function(r){var list=(r&&r.data)||[],i=0;total=list.length;
  function nxt(){if(i>=list.length)return Promise.resolve();var a=list[i++];AS8.dmsg="Carrying over highlights: "+i+" of "+total+"...";renderAdmin();
   return locateAny8(npdf,a.page,a.source_text).catch(function(){return {ok:false}}).then(function(x){var row={question_id:a.question_id,document_id:nd.id,page:x.ok&&x.moved?x.page:a.page,source_text:a.source_text,anchor:a.anchor,lesson_ref:a.lesson_ref,position:a.position,status:x.ok?"ok":"review",rects:x.ok?x.rects:null};if(x.ok)okN++;else badN++;return cl().from("annotations").insert(row).select().then(function(){return nxt()})})}
  return nxt()})
 .then(function(){return cl().from("documents").update({archived:true}).eq("id",d.id).select()})
 .then(function(){S8.ann={};AS8.dbusy=false;AS8.dmsg="New version ready ("+yr+"). "+okN+" of "+total+" source highlights were found in the new PDF"+(badN?", "+badN+" need a manual look (hidden from students until you fix them)":"")+". The old PDF is now hidden from students.";loadDocs8()})
 .catch(function(e){AS8.dbusy=false;AS8.dmsg="Could not finish: "+((e&&e.message)||"error")+(/duplicate|unique/i.test((e&&e.message)||"")?" (a version with that school year already exists)":"");loadDocs8()})}

/* ---- student highlights and private notes in lessons ---- */
var HL9={lid:null,list:[],busy:0,rng:null,t:0};
function hlLid9(){try{if(S.v!=="lsn"||!S.lk)return null;var r=lesRow9(S.lu,S.lk.m,S.lk.l);return r?r.id:null}catch(e){return null}}
function hlLoad9(lid,cb){if(!cl()||DB.role&&0)return;HL9.busy=1;cl().from("user_highlights").select("*").eq("lesson_id",lid).order("created_at").then(function(r){HL9.busy=0;if(HL9.lid!==lid)return;HL9.list=(r&&r.data)||[];cb&&cb()})}
function hlText9(block){var w=document.createTreeWalker(block,NodeFilter.SHOW_TEXT,null),n,out=[];while(n=w.nextNode()){if(n.parentNode&&n.parentNode.closest&&n.parentNode.closest("mark.hl9"))out.push(n);else out.push(n)}return out}
function hlMark9(block,quote,id){var nodes=hlText9(block),full="",map=[],i,j;nodes.forEach(function(n,ni){var v=n.nodeValue;for(j=0;j<v.length;j++){var c=v[j];if(/\s/.test(c)){if(full.length&&full[full.length-1]===" ")continue;c=" "}full+=c;map.push([ni,j])}});
 var q=quote.replace(/\s+/g," ").trim(),at=full.indexOf(q);if(at<0)return false;var a=map[at],b=map[at+q.length-1];
 for(i=a[0];i<=b[0];i++){var n=nodes[i],from=i===a[0]?a[1]:0,to=i===b[0]?b[1]+1:n.nodeValue.length;if(to<=from)continue;if(n.parentNode.closest&&n.parentNode.closest("mark[data-hid='"+id+"']"))continue;
  var mid=n;if(from>0)mid=n.splitText(from);if(to-from<mid.nodeValue.length)mid.splitText(to-from);var m=document.createElement("mark");m.className="hl9";m.setAttribute("data-hid",id);mid.parentNode.insertBefore(m,mid);m.appendChild(mid)}
 return true}
function hlApply9(){var root=$("left");if(!root)return;root.querySelectorAll("mark.hl9").forEach(function(m){var p=m.parentNode;while(m.firstChild)p.insertBefore(m.firstChild,m);p.removeChild(m);p.normalize()});
 HL9.list.forEach(function(x){var b=root.querySelector('[data-block-id="'+x.block_id+'"]');if(b)hlMark9(b,x.quote,x.id)});
 var bt=root.querySelector(".hlb9");if(bt)bt.textContent="My highlights ("+HL9.list.length+")"}
function hlBtn9(){var root=$("left");if(!root||root.querySelector(".hlb9"))return;var bc=root.querySelector(".la-bc");if(bc)bc.insertAdjacentHTML("afterend",'<div class="btn sec sm hlb9" style="margin:0 0 12px" onclick="hlList9()">My highlights ('+HL9.list.length+')</div>')}
var _rlp33=renderLessonPage;renderLessonPage=function(){_rlp33();try{var lid=hlLid9();if(!lid||!cl()||!CLOUD.on){HL9.lid=null;return}hlBtn9();if(HL9.lid!==lid){HL9.lid=lid;HL9.list=[];hlLoad9(lid,function(){hlApply9()})}else hlApply9()}catch(e){}};
function hlBar9(show,rect){var b=$("hlbar9");if(!show){if(b)b.style.display="none";return}
 if(!b){b=document.createElement("div");b.id="hlbar9";b.className="hlbar9";b.innerHTML='<span onpointerdown="event.preventDefault()" onclick="hlSave9(0)">Highlight</span><span onpointerdown="event.preventDefault()" onclick="hlSave9(1)">Add note</span>';document.body.appendChild(b)}
 b.style.display="flex";var w=b.offsetWidth||190,x=Math.min(window.innerWidth-w-8,Math.max(8,rect.left+rect.width/2-w/2)),y=rect.top-48;if(y<8)y=rect.bottom+10;b.style.left=x+"px";b.style.top=y+"px"}
document.addEventListener("selectionchange",function(){clearTimeout(HL9.t);HL9.t=setTimeout(function(){try{if(S.v!=="lsn"||!HL9.lid){hlBar9(0);return}var s=window.getSelection();if(!s||s.isCollapsed||!s.rangeCount){hlBar9(0);return}var r=s.getRangeAt(0),a=r.startContainer.nodeType===1?r.startContainer:r.startContainer.parentNode,blk=a&&a.closest?a.closest("[data-block-id]"):null;if(!blk||!blk.closest(".la-h")){hlBar9(0);return}
  var br=document.createRange();br.selectNodeContents(blk);var rr=r.cloneRange();if(rr.compareBoundaryPoints(Range.END_TO_END,br)>0)rr.setEnd(br.endContainer,br.endOffset);var q=rr.toString().replace(/\s+/g," ").trim();if(q.length<3){hlBar9(0);return}
  HL9.rng={block:blk,quote:q.slice(0,600)};hlBar9(1,r.getBoundingClientRect())}catch(e){}},220)});
function hlSave9(note){var g=HL9.rng;if(!g||!HL9.lid)return;var lid=HL9.lid,bid=g.block.getAttribute("data-block-id");try{window.getSelection().removeAllRanges()}catch(e){}hlBar9(0);
 cl().from("user_highlights").insert({lesson_id:lid,block_id:bid,quote:g.quote}).select().single().then(function(r){if(r.error||!r.data)return toast("Could not save the highlight","clock","#ff6b6b");HL9.list.push(r.data);hlApply9();if(note)hlOpen9(r.data.id)})}
function hlOpen9(id){var x=HL9.list.filter(function(k){return k.id===id})[0];if(!x)return;ov9('<h2 style="margin-bottom:8px">Your highlight</h2><p class="sub" style="margin-bottom:10px;border-left:3px solid var(--p500);padding-left:10px">'+h(x.quote)+'</p><label class="sub">Your note (only you can see it)<textarea id="hl-n" class="oin" rows="4" maxlength="2000" style="margin-top:4px">'+h(x.note||"")+'</textarea></label><div class="adr" style="margin-top:12px"><div class="btn pri" onclick="hlNote9(\''+id+'\')">Save</div><div class="btn sec" style="color:var(--bad)" onclick="hlDel9(\''+id+'\')">Remove highlight</div></div>')}
function hlNote9(id){var v=$("hl-n").value.trim();cl().from("user_highlights").update({note:v}).eq("id",id).select().then(function(r){if(r.error)return toast("Could not save","clock","#ff6b6b");HL9.list.forEach(function(k){if(k.id===id)k.note=v});closeOv9();toast("Saved","chk","#7ee08a")})}
function hlDel9(id){cl().from("user_highlights").delete().eq("id",id).then(function(r){if(r.error)return toast("Could not remove","clock","#ff6b6b");HL9.list=HL9.list.filter(function(k){return k.id!==id});closeOv9();hlApply9()})}
function hlList9(){var L=HL9.list;ov9('<h2 style="margin-bottom:8px">My highlights</h2>'+(L.length?'<div class="hll9">'+L.map(function(x){return '<div class="hli9" onclick="hlGo9(\''+x.id+'\')"><b>'+h(x.quote.length>140?x.quote.slice(0,140)+"\u2026":x.quote)+'</b>'+(x.note?'<span>'+h(x.note)+'</span>':'')+'</div>'}).join("")+'</div>':'<p class="sub">Nothing yet. Select any sentence in the lesson, then tap Highlight or Add note.</p>')+'<div class="pw9x"><span onclick="closeOv9()">Close</span></div>')}
function hlGo9(id){closeOv9();var m=document.querySelector('mark[data-hid="'+id+'"]');if(m){m.scrollIntoView({behavior:"smooth",block:"center"});m.classList.add("pulse9");setTimeout(function(){m.classList.remove("pulse9")},1600)}}
document.addEventListener("click",function(e){var m=e.target&&e.target.closest?e.target.closest("mark.hl9"):null;if(m&&S.v==="lsn"){var s=window.getSelection();if(s&&!s.isCollapsed)return;hlOpen9(m.getAttribute("data-hid"))}});

/* ---- lesson interest: highlights next to question-bank results ---- */
var IN9={l:null,heat:null,open:null,busy:0,body:{}};
function loadInt9(){if(!cl()||IN9.busy)return;IN9.busy=1;Promise.all([cl().rpc("lesson_interest"),cl().rpc("block_heat")]).then(function(r){IN9.l=(r[0]&&r[0].data)||[];IN9.heat=(r[1]&&r[1].data)||[];IN9.busy=0;if(AD.tab==="interest")renderAdmin()}).catch(function(){IN9.busy=0;IN9.l=[];IN9.heat=[]})}
function intLab9(r,thr){var acc=r.att>=10?1-r.wrong/r.att:null,hard=acc!==null&&acc<0.6,pop=r.students>=thr;return hard&&pop?["High-yield and students struggle","bad"]:pop?["High-yield","ok"]:hard?["Hard in the question bank","w"]:null}
function intThr9(L){var a=L.filter(function(x){return x.students>0}).map(function(x){return x.students}).sort(function(x,y){return x-y});if(!a.length)return 3;return Math.max(3,a[Math.floor(a.length*0.75)])}
function intTab9(){if(IN9.l===null){loadInt9();return '<div class="adc"><p class="sub">Loading\u2026</p></div>'}
 var L=IN9.l.slice(),thr=intThr9(L),any=L.some(function(x){return x.students>0||x.att>0});
 L.forEach(function(x){x.lab=intLab9(x,thr);x.ord=(x.lab?(x.lab[1]==="bad"?3:x.lab[1]==="ok"?2:1):0)});
 L.sort(function(a,b){return b.ord-a.ord||b.students-a.students||b.att-a.att});
 var o='<div class="adc"><h3>How to read this</h3><p class="sub"><b>High-yield</b> means many students highlight the lesson. <b>Hard</b> means less than 60% of answers on its questions are correct. A lesson that is both is the first one to improve. Only counts are shown, never who or what they wrote.</p></div>';
 o+='<div class="adc"><h3>Lessons ('+L.length+')</h3>'+(any?'':'<p class="sub" style="margin-bottom:8px">Nothing to show yet. This fills in as students highlight and answer questions.</p>')+L.map(function(x){var ls=DB.lessons.filter(function(z){return z.id===x.lesson_id})[0];if(!ls)return"";var md=mOf(ls.module_id),on=IN9.open===x.lesson_id,acc=x.att>=3?Math.round(100*(1-x.wrong/x.att))+"% correct ("+x.att+" answers)":(x.qs?x.qs+" questions, too early":"no questions linked");
  var r='<div class="sr7" style="cursor:pointer" onclick="IN9.open=\''+(on?"":x.lesson_id)+'\';renderAdmin();if(!IN9.open)return;intBody9(\''+x.lesson_id+'\')"><div class="tt"><b>'+h(ls.title)+(x.lab?' <span class="pill8 '+x.lab[1]+'">'+x.lab[0]+'</span>':'')+'</b><span>'+(md?h(md.name)+' \u00b7 ':'')+x.students+' students highlighted \u00b7 '+x.highlights+' highlights \u00b7 '+acc+'</span></div></div>';
  if(on)r+=intBlocks9(x.lesson_id);return r}).join("")+'</div>';return o}
function intBody9(lid){if(IN9.body[lid]!==undefined||!cl())return;IN9.body[lid]=null;cl().from("lesson_articles").select("body").eq("lesson_id",lid).maybeSingle().then(function(r){IN9.body[lid]=(r&&r.data&&r.data.body)||{sections:[]};if(IN9.open===lid)renderAdmin()})}
function intBlocks9(lid){var b=IN9.body[lid];if(b===undefined||b===null)return '<div class="adc" style="margin:0 0 10px"><p class="sub">Loading\u2026</p></div>';
 var hm={};(IN9.heat||[]).forEach(function(x){if(x.lesson_id===lid)hm[x.block_id]=x.users});var rows=[];
 (b.sections||[]).forEach(function(s){try{var d=new DOMParser().parseFromString("<div>"+(s.html||"")+"</div>","text/html");d.querySelectorAll("[data-block-id]").forEach(function(e){var id=e.getAttribute("data-block-id");if(hm[id])rows.push({t:e.textContent.replace(/\s+/g," ").trim(),n:hm[id]})})}catch(e){}});
 rows.sort(function(a,c){return c.n-a.n});var mx=rows.length?rows[0].n:1;
 return '<div class="adc" style="margin:0 0 10px;background:var(--pri)"><h4 style="margin:0 0 8px">Most highlighted paragraphs</h4>'+(rows.length?rows.slice(0,12).map(function(x){return '<div style="margin-bottom:10px"><div style="font-size:14px">'+h(x.t.length>220?x.t.slice(0,220)+"\u2026":x.t)+'</div><div class="bar9"><i style="width:'+Math.round(100*x.n/mx)+'%"></i></div><span class="sub" style="font-size:12.5px">'+x.n+' students</span></div>'}).join(""):'<p class="sub">No paragraph has been highlighted by at least 3 students yet.</p>')+'</div>'}

/* ---------- Studio: bulk PDF upload (file name = Unit - Module - Title.pdf) ---------- */
var BU9={busy:false,log:[]};
function bulkCard9(){
 var yrs=yrs9();
 return '<div class="adc ed7"><h3>Bulk upload</h3><p class="sub">Choose many PDFs at once. Name each file <b>Unit - Module - Title.pdf</b> (for example <i>Cardiovascular - Anatomy - Anatomy of the aorta.pdf</i>). BAMS files each one in the right unit and module, uploads it and reads its text. Files that already exist are skipped.</p>'+
 '<label>Faculty / state</label><select id="bu9-fac">'+facOpts8("")+'</select><label>Year</label><select id="bu9-yr"><option value="">Choose a year</option>'+yrs.map(function(y){return '<option value="'+y.id+'">'+h(y.name)+'</option>'}).join("")+'</select>'+
 '<label>PDF files</label><input id="bu9-f" type="file" accept="application/pdf" multiple>'+
 '<div class="adr" style="margin-top:14px"><div class="btn pri sm" onclick="bulkRun9()">'+(BU9.busy?"Working...":"Upload all")+'</div></div>'+
 (BU9.log.length?'<div style="margin-top:10px">'+BU9.log.map(function(l){return '<p class="sub" style="margin:3px 0">'+h(l)+'</p>'}).join("")+'</div>':'')+'</div>'}
function bulkSlug9(s){return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,48)}
function bulkRun9(){
 if(BU9.busy)return;var yr=$("bu9-yr").value,fac=$("bu9-fac").value||null,fs=Array.prototype.slice.call($("bu9-f").files||[]);
 if(!yr)return toast("Choose the year","flag","#ffd166");if(!fs.length)return toast("Choose the PDF files","flag","#ffd166");
 var units=DB.units.filter(function(u){return u.year_id===yr}),have={};(AS8.docs||[]).forEach(function(d){have[d.code]=1});
 BU9.busy=true;BU9.log=["Starting: "+fs.length+" files"];renderAdmin();var i=0,ok=0;
 function say(t){BU9.log.push(t);if(BU9.log.length>60)BU9.log.shift();renderAdmin()}
 function next(){
  if(i>=fs.length){BU9.busy=false;say("Done: "+ok+" of "+fs.length+" uploaded.");loadDocs8();return}
  var f=fs[i++],nm=f.name.replace(/\.pdf$/i,""),p=nm.split(" - ");
  if(p.length<3){say("Skipped (name must be Unit - Module - Title): "+f.name);return next()}
  var un=p[0].trim(),mo=p[1].trim(),title=p.slice(2).join(" - ").trim();
  var u=units.filter(function(x){return x.name.toLowerCase()===un.toLowerCase()})[0];
  if(!u){say("Skipped (unit not found: "+un+"): "+f.name);return next()}
  var m=DB.modules.filter(function(x){return x.unit_id===u.id&&x.name.toLowerCase()===mo.toLowerCase()})[0];
  if(!m&&!/^(whole unit|unit|biochemistry)$/i.test(mo)){say("Skipped (module not found: "+mo+"): "+f.name);return next()}
  var code=bulkSlug9(un+"-"+mo+"-"+title)+"-"+new Date().getFullYear().toString().slice(2)+(new Date().getFullYear()+1).toString().slice(2);
  if(have[code]){say("Already there: "+title);return next()}
  if(f.size>52428800){say("Too big (50 MB max): "+f.name);return next()}
  var path="f-"+Date.now().toString(36)+Math.random().toString(36).slice(2,8)+".pdf",pages=null;
  say("Uploading: "+title);
  lib8().then(function(L){return f.arrayBuffer().then(function(ab){return L.getDocument({data:new Uint8Array(ab)}).promise})}).then(function(pdf){pages=pdf.numPages;return store9.put(path,f,{contentType:"application/pdf"})})
  .then(function(r){if(r.error)throw r.error;return cl().from("documents").insert({code:code,title:(m?title:mo+": "+title),file_path:path,page_count:pages,module_id:m?m.id:null,lesson_id:null,unit_id:m?null:u.id,faculty:fac,school_year:"2026-2027"}).select().single()})
  .then(function(r){if(r.error){store9.del([path]);throw r.error}have[code]=1;return pdfOf8(r.data).then(function(pdf){return indexPdf8(pdf,r.data.id)}).then(function(){ok++;say("OK: "+title+" ("+pages+" pages)")},function(){ok++;say("OK, but text not read: "+title)})})
  .catch(function(e){say("Failed: "+title+" - "+((e&&e.message)||"error"))}).then(next)
 }
 next()}
var _dt33=docsTab;docsTab=function(){var o=_dt33();if(typeof o!=="string")return o;var k='<div class="adc"><h3>Documents (';var ix=o.indexOf(k);return ix<0?o:o.slice(0,ix)+bulkCard9()+o.slice(ix)};

/* ---------- Concepts: map view (Obsidian-style) + auto-match ---------- */
var MP9={q:"",sel:null,show:{l:1,d:1},pos:null,sig:""};
function mpTitle9(t){var o=t.lesson_id?(DB.lessons.filter(function(x){return x.id===t.lesson_id})[0]||{}).title:t.document_id?((AS8.docs||[]).filter(function(x){return x.id===t.document_id})[0]||{}).title:null;return o}
function mpBuild9(){
 var N=[],E=[],ix={};
 CC9.l.forEach(function(c){ix["c"+c.id]=N.length;N.push({id:"c"+c.id,k:"c",t:c.name_en||c.name_fr||"?",f:c.name_fr||"",deg:0,x:0,y:0,vx:0,vy:0})});
 CC9.k.filter(function(k){return k.status==="approved"}).forEach(function(k){var a=ix["c"+k.from_id],b=ix["c"+k.to_id];if(a==null||b==null)return;E.push({a:a,b:b,rel:k.rel,k:"l"});N[a].deg++;N[b].deg++});
 CC9.t.forEach(function(t){var kind=t.lesson_id?"l":t.document_id?"d":null;if(!kind||!MP9.show[kind])return;var ti=mpTitle9(t);if(!ti)return;var c=ix["c"+t.concept_id];if(c==null)return;var id=(kind==="l"?"l":"d")+(t.lesson_id||t.document_id),n=ix[id];if(n==null){n=N.length;ix[id]=n;N.push({id:id,k:kind,t:ti,deg:0,x:0,y:0,vx:0,vy:0})}E.push({a:n,b:c,k:"t"});N[n].deg++;N[c].deg++});
 var W=1000,H=640,n=N.length;N.forEach(function(p,i){var a=i/n*6.2832,r=Math.min(W,H)*0.35;p.x=W/2+r*Math.cos(a);p.y=H/2+r*Math.sin(a)});
 var kf=Math.sqrt(W*H/Math.max(n,1))*0.6;
 for(var it=0;it<260;it++){var T=(1-it/260)*kf*0.6+1;
  for(var i=0;i<n;i++){var p=N[i];p.vx=0;p.vy=0;for(var j=0;j<n;j++){if(i===j)continue;var q=N[j],dx=p.x-q.x,dy=p.y-q.y,d=Math.sqrt(dx*dx+dy*dy)||0.1,f=kf*kf*0.35/d;p.vx+=dx/d*f;p.vy+=dy/d*f}p.vx+=(W/2-p.x)*0.35;p.vy+=(H/2-p.y)*0.55}
  E.forEach(function(e){var p=N[e.a],q=N[e.b],dx=p.x-q.x,dy=p.y-q.y,d=Math.sqrt(dx*dx+dy*dy)||0.1,f=d*d/kf*(e.k==="t"?0.7:1);dx=dx/d*f;dy=dy/d*f;p.vx-=dx;p.vy-=dy;q.vx+=dx;q.vy+=dy});
  N.forEach(function(p){var d=Math.sqrt(p.vx*p.vx+p.vy*p.vy)||0.1,m=Math.min(d,T);p.x+=p.vx/d*m;p.y+=p.vy/d*m;p.x=Math.max(40,Math.min(W-40,p.x));p.y=Math.max(30,Math.min(H-30,p.y))})}
 MP9.pos={N:N,E:E,W:W,H:H}}
function mpNav9(id){MP9.sel=MP9.sel===id?null:id;renderAdmin()}
function mpShow9(k){MP9.show[k]=MP9.show[k]?0:1;MP9.pos=null;renderAdmin()}
function mapView9(){
 if(AS8.docs===null&&!MP9.ld){MP9.ld=1;loadDocs8(function(){renderAdmin()})}
 var sig=CC9.l.length+"|"+CC9.k.length+"|"+CC9.t.length+"|"+MP9.show.l+MP9.show.d;if(!MP9.pos||MP9.sig!==sig){mpBuild9();MP9.sig=sig}
 var P=MP9.pos,N=P.N,E=P.E,sel=MP9.sel,nb={};
 if(sel){nb[sel]=1;E.forEach(function(e){if(N[e.a].id===sel)nb[N[e.b].id]=1;if(N[e.b].id===sel)nb[N[e.a].id]=1})}
 var col={c:"#1d7a57",l:"#d9a21b",d:"#7a6ad8"},o='<div class="adc"><h3>Map</h3><p class="sub" style="margin-bottom:8px">Green dots are topics. Yellow dots are lessons and violet dots are course PDFs. Lines show how they connect. Tap a dot to see what it links to.</p><div class="adr" style="margin-bottom:8px"><div class="btn '+(MP9.show.l?'pri':'sec')+' sm" onclick="mpShow9(\'l\')">Lessons</div><div class="btn '+(MP9.show.d?'pri':'sec')+' sm" onclick="mpShow9(\'d\')">PDFs</div><div class="btn sec sm" onclick="tagAll9()">Tag everything now</div></div><div class="adr" style="margin-bottom:8px"><input id="mp-q" value="'+h(MP9.q||"")+'" placeholder="Search a topic, for example oesophagus" onkeydown="if(event.keyCode==13)mpSearch9()" style="flex:1"><div class="btn pri sm" onclick="mpSearch9()">Search</div></div>';
 o+='<svg viewBox="0 0 '+P.W+' '+P.H+'" style="width:100%;height:auto;background:var(--bg2,#f2f6f4);border-radius:14px">';
 E.forEach(function(e){var a=N[e.a],b=N[e.b],on=!sel||(nb[a.id]&&nb[b.id]&&(a.id===sel||b.id===sel));o+='<line x1="'+a.x.toFixed(1)+'" y1="'+a.y.toFixed(1)+'" x2="'+b.x.toFixed(1)+'" y2="'+b.y.toFixed(1)+'" stroke="'+(e.k==="t"?"#b8c4bd":"#5f7a6d")+'" stroke-width="'+(e.k==="t"?1:1.8)+'"'+(e.k==="t"?' stroke-dasharray="3 3"':'')+' opacity="'+(on?0.9:0.12)+'"/>'});
 N.forEach(function(p){var on=!sel||nb[p.id],r=p.k==="c"?7+Math.min(p.deg,8)*1.3:5;o+='<g onclick="mpNav9(\''+p.id+'\')" style="cursor:pointer" opacity="'+(on?1:0.18)+'"><circle cx="'+p.x.toFixed(1)+'" cy="'+p.y.toFixed(1)+'" r="'+r.toFixed(1)+'" fill="'+col[p.k]+'"'+(p.id===sel?' stroke="#15202b" stroke-width="3"':'')+'/>'+((p.k==="c"||p.id===sel||(sel&&nb[p.id]))?'<text x="'+p.x.toFixed(1)+'" y="'+(p.y+r+12).toFixed(1)+'" text-anchor="middle" font-size="'+(p.k==="c"?12:10)+'" fill="#15202b" style="paint-order:stroke;stroke:#f8fafb;stroke-width:3px">'+h(p.t.length>30?p.t.slice(0,28)+"\u2026":p.t)+'</text>':'')+'</g>'});
 o+='</svg>';
 if(sel){var p=N.filter(function(x){return x.id===sel})[0];if(p)o+=mpCard9(p)}
 return o+'</div>'}
function mpNorm9(s){return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/oesoph/g,"esoph").replace(/haem/g,"hem").replace(/[^a-z0-9 ]/g," ").split(/\s+/).filter(function(w){return w&&["and","of","the","system","in","du","de","la","le","les","des"].indexOf(w)<0}).map(function(w){return w.replace(/s$/,"")})}
function autoMatch9(){
 var tagged={};CC9.t.forEach(function(t){tagged[t.lesson_id||t.document_id]=1});
 var cs=CC9.l.map(function(c){return {c:c,w:mpNorm9(c.name_en||"")}}).filter(function(x){return x.w.length}),rows=[];
 function best(title){var tw=mpNorm9(title),b=null;cs.forEach(function(x){if(x.w.every(function(w){return tw.indexOf(w)>=0})&&(!b||x.w.length>b.w.length))b=x});return b}
 (AS8.docs||[]).forEach(function(d){if(tagged[d.id]||d.archived)return;var m=best(d.title||"");if(m)rows.push({concept_id:m.c.id,document_id:d.id})});
 DB.lessons.forEach(function(l){if(tagged[l.id])return;var m=best(l.title||"");if(m)rows.push({concept_id:m.c.id,lesson_id:l.id})});
 if(!rows.length)return toast("Nothing new to match","flag","#ffd166");
 cl().from("concept_tags").insert(rows).then(function(r){if(r.error)return toast("Could not save","flag","#ff6b6b");toast(rows.length+" matched","check","#27d6a2");MP9.pos=null;loadCon9()})}
var _ct34=conTab9;conTab9=function(){var o=_ct34();if(CC9.l===null||typeof o!=="string")return o;var bar='<div class="adr" style="margin-bottom:12px"><div class="btn '+(CC9.view==="map"?'sec':'pri')+' sm" onclick="CC9.view=\'list\';renderAdmin()">List</div><div class="btn '+(CC9.view==="map"?'pri':'sec')+' sm" onclick="CC9.view=\'map\';renderAdmin()">Map</div></div>';return CC9.view==="map"?bar+mapView9():bar+o};

function mpSearch9(){var q=($("mp-q").value||"").trim();MP9.q=q;if(!q)return;var w=mpNorm9(q).join(" ");var m=CC9.l.filter(function(c){return [c.name_en,c.name_fr].concat(c.abbreviations||[]).some(function(x){return x&&mpNorm9(x).join(" ").indexOf(w)>=0})})[0];if(!m)return toast("No topic called that yet","flag","#ffd166");MP9.sel="c"+m.id;renderAdmin()}
function tagAll9(){toast("Tagging...","flag","#ffd166");cl().rpc("auto_tag_all").then(function(r){if(r.error)return toast("Could not tag","flag","#ff6b6b");var n=r.data||0;autoMatch9();setTimeout(function(){MP9.pos=null;loadCon9()},800);toast(n+" new tags","check","#27d6a2")})}
var _ip37=indexPdf8;indexPdf8=function(pdf,id,prog){return Promise.resolve(_ip37(pdf,id,prog)).then(function(x){try{cl().rpc("auto_tag_doc",{p_id:id}).then(function(){},function(){})}catch(e){}return x})};

function mpMod9(t){var mid=t.lesson_id?(DB.lessons.filter(function(x){return x.id===t.lesson_id})[0]||{}).module_id:((AS8.docs||[]).filter(function(x){return x.id===t.document_id})[0]||{}).module_id;var m=mid?DB.modules.filter(function(x){return x.id===mid})[0]:null;return m?m.name:"Other"}
function mpCard9(p){
 var cid=p.id.slice(1),G={},rel=[],nq=0,esc=h;
 if(p.k!=="c"){var ts=CC9.t.filter(function(t){return (p.k==="l"?t.lesson_id:t.document_id)===p.id.slice(1)}),cs=ts.map(function(t){return (CC9.l.filter(function(c){return c.id===t.concept_id})[0]||{}).name_en}).filter(Boolean);return '<div class="adc" style="margin-top:12px;background:var(--bg2,#f2f6f4)"><b>'+esc(p.t)+'</b><p class="sub" style="margin:6px 0 0">'+(p.k==="l"?"Lesson":"Course PDF")+(cs.length?" about: "+esc(cs.join(", ")):"")+'</p></div>'}
 CC9.t.filter(function(t){return t.concept_id===cid}).forEach(function(t){if(t.question_id){nq++;return}var ti=mpTitle9(t);if(!ti)return;var g=mpMod9(t);(G[g]=G[g]||[]).push((t.document_id?"PDF: ":"Lesson: ")+ti)});
 CC9.k.filter(function(k){return k.status==="approved"&&(k.from_id===cid||k.to_id===cid)}).forEach(function(k){rel.push(k.from_id===cid?(REL9[k.rel]+" "+cnm9(k.to_id)):(cnm9(k.from_id)+" "+REL9[k.rel]+" this"))});
 var ord=["Anatomy","Histology","Physiology","Biophysics","Clinical cases"],ks=Object.keys(G).sort(function(a,b){var x=ord.indexOf(a),y=ord.indexOf(b);return (x<0?9:x)-(y<0?9:y)});
 var box=function(t,items){return '<div style="flex:1 1 220px;border:1px solid var(--line,#dfe6e2);border-radius:12px;padding:10px 12px;background:#fff"><div style="font-weight:700;margin-bottom:4px">'+esc(t)+'</div>'+items.map(function(i){return '<div class="sub" style="margin:3px 0">'+esc(i)+'</div>'}).join("")+'</div>'};
 var o='<div style="margin-top:14px"><div style="font-weight:700;font-size:17px">'+esc(p.t)+(p.f?' <span class="sub" style="font-weight:500">'+esc(p.f)+'</span>':'')+'</div><div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:10px">';
 ks.forEach(function(g){o+=box(g,G[g])});
 if(nq)o+=box("Questions",[nq+" question"+(nq>1?"s":"")+" tagged with this topic"]);
 if(rel.length)o+=box("Related topics",rel);
 if(!ks.length&&!nq&&!rel.length)o+='<p class="sub">Nothing connected yet.</p>';
 return o+'</div></div>'}

/* ---------- section-aware chunks with page boxes (audit step 2) ---------- */
var CH9={MAX:1200,MIN:300};
function chLines9(pdf){var n=pdf.numPages,out=[],p=1;
 function nxt(){if(p>n)return Promise.resolve(out);var cp=p++;
  return pdf.getPage(cp).then(function(pg){var vp=pg.getViewport({scale:1});return pg.getTextContent().then(function(tc){
   var its=[];tc.items.forEach(function(it){if(!it.str||!it.str.trim())return;var t=it.transform,h=Math.abs(it.height)||Math.abs(t[3])||0;its.push({s:it.str,x:t[4],y:t[5],x2:t[4]+(it.width||0),h:h})});
   its.sort(function(a,b){return b.y-a.y||a.x-b.x});
   var lines=[],cur=null;
   its.forEach(function(it){if(cur&&Math.abs(cur.y-it.y)<=Math.max(2,0.5*Math.max(cur.h,it.h))){cur.parts.push(it);cur.x=Math.min(cur.x,it.x);cur.x2=Math.max(cur.x2,it.x2);cur.h=Math.max(cur.h,it.h)}else{cur={y:it.y,x:it.x,x2:it.x2,h:it.h,parts:[it]};lines.push(cur)}});
   lines.forEach(function(l){l.parts.sort(function(a,b){return a.x-b.x});l.text=l.parts.map(function(q){return q.s}).join(" ").replace(/\s+/g," ").trim();
    l.box={x:Math.max(0,l.x/vp.width),y:Math.max(0,(vp.height-l.y-l.h)/vp.height),w:Math.min(1,(l.x2-l.x)/vp.width),h:Math.min(1,l.h*1.25/vp.height)}});
   lines=lines.filter(function(l){return l.text});
   out.push({n:cp,W:vp.width,H:vp.height,lines:lines});return nxt()})})}
 return nxt()}
function chBuild9(pages){var np=pages.length,cnt={},sz={};
 pages.forEach(function(pg){pg.lines.forEach(function(l){var k=l.text.replace(/\d+/g,"#")+"|"+Math.round(l.y/pg.H*50);cnt[k]=(cnt[k]||0)+1;l.k=k;var r=Math.round(l.h*2)/2;sz[r]=(sz[r]||0)+l.text.length})});
 var body=0,best=0;Object.keys(sz).forEach(function(r){if(sz[r]>best){best=sz[r];body=+r}});
 var cut=np>=3?Math.max(3,Math.ceil(np*0.5)):1e9;
 var tot=0;pages.forEach(function(pg){pg.lines.forEach(function(l){tot+=l.text.length})});var slide=np>0&&tot/np<700;
 var chunks=[],cur=null,head="",lastY=null,lastPage=0,lastH=0,newPara=true;
 function isHead(l){var t=l.text;if(t.length>110)return false;if(/^[a-zà-ÿ]/.test(t))return false;if(/[.;,]$/.test(t)&&!/^(\d+(\.\d+)*[.)]|[IVX]+[.)])\s+\S{1,40}(\s\S{1,20}){0,6}\.$/.test(t))return false;if(/\s(par|de|du|des|la|le|les|et|ou|en|au|aux|un|une|sur|dans|of|the|and|or|to|in|on|with|by|for|a|an|at|from|is|are|that|which)$/i.test(t))return false;var w=t.split(/\s+/).length;if(body&&l.h>=body*1.15)return w<=14;var L=t.replace(/[^A-Za-zÀ-ÿ]/g,"");if(L.length>=4&&t===t.toUpperCase()&&t.length<=80)return true;return /^(\d+(\.\d+)*[.)]|[IVX]+[.)]|[A-Z][.)])\s+\S/.test(t)&&t.length<=60&&w<=9&&!/:\s*\S/.test(t)}
 function flush(){if(cur&&cur.body.replace(/\s/g,"").length>=20){chunks.push(cur)}cur=null}
 function open(pg){cur={heading:head||null,page:pg,page_end:pg,body:"",boxes:{}}}
 function addBox(pg,b){var o=cur.boxes[pg];if(!o)cur.boxes[pg]={x:b.x,y:b.y,x2:b.x+b.w,y2:b.y+b.h};else{o.x=Math.min(o.x,b.x);o.y=Math.min(o.y,b.y);o.x2=Math.max(o.x2,b.x+b.w);o.y2=Math.max(o.y2,b.y+b.h)}}
 function addText(pg,l,para){if(!cur)open(pg);if(para&&cur.body)cur.body+="\n\n";else if(cur.body)cur.body+=" ";cur.body+=l.text;cur.page_end=pg;addBox(pg,l.box)}
 pages.forEach(function(pg){lastY=null;newPara=true;if(slide){flush();head=""}
  pg.lines.forEach(function(l){if(cnt[l.k]>=cut)return;
   if(isHead(l)){var joined=cur&&cur.body===""&&head;flush();head=joined?head+" "+l.text:l.text;cur=null;lastY=l.y;lastH=l.h;newPara=true;return}
   var gap=lastY==null?0:lastY-l.y;var para=newPara||(lastY!=null&&gap>1.6*Math.max(lastH,l.h));
   if(para&&cur&&cur.body.length>=CH9.MIN&&cur.body.length+l.text.length>CH9.MAX){flush()}
   if(cur&&cur.body.length>=CH9.MAX*1.5&&/[.!?]$/.test(cur.body)){flush()}
   addText(pg.n,l,para&&!!cur&&cur.body!=="");lastY=l.y;lastH=l.h;newPara=false})});
 flush();
 function absorb(d,sr,before){d.body=before?sr.body+"\n\n"+d.body:d.body+"\n\n"+sr.body;if(before)d.heading=sr.heading||d.heading;d.page=Math.min(d.page,sr.page);d.page_end=Math.max(d.page_end,sr.page_end);Object.keys(sr.boxes).forEach(function(pg){var a=sr.boxes[pg],b=d.boxes[pg];if(!b)d.boxes[pg]=a;else{b.x=Math.min(a.x,b.x);b.y=Math.min(a.y,b.y);b.x2=Math.max(a.x2,b.x2);b.y2=Math.max(a.y2,b.y2)}})}
 var m=[],k;for(k=0;k<chunks.length;k++){var c=chunks[k],nx=chunks[k+1];
  if(c.body.length<120&&nx&&(!slide||nx.page===c.page)){absorb(nx,c,true);continue}
  if(slide&&c.body.length<40&&m.length){absorb(m[m.length-1],c,false);continue}
  m.push(c)}
 chunks=m;
 if(chunks.length>1&&chunks[chunks.length-1].body.length<40){var lt=chunks.pop();absorb(chunks[chunks.length-1],lt,false)}
 return chunks.map(function(c,i){var rects=[];Object.keys(c.boxes).forEach(function(k){var b=c.boxes[k];rects.push({page:+k,x:+b.x.toFixed(4),y:+b.y.toFixed(4),w:+(b.x2-b.x).toFixed(4),h:+(b.y2-b.y).toFixed(4)})});
  return{seq:i+1,page:c.page,page_end:c.page_end,heading:c.heading,body:c.body,rects:rects}})}
function chunkPdf9(pdf){return chLines9(pdf).then(chBuild9)}
function uid9(){return (window.crypto&&crypto.randomUUID)?crypto.randomUUID():"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,function(c){var r=Math.random()*16|0;return(c=="x"?r:(r&3|8)).toString(16)})}
function chSave9(pdf,docId){var fp=(pdf.fingerprints&&pdf.fingerprints[0])||pdf.fingerprint||"";
 return chunkPdf9(pdf).then(function(ch){var ids=ch.map(function(){return uid9()}),rows=ch.map(function(c,i){return{id:ids[i],document_id:docId,doc_version:fp?"pdfjs:"+fp+(pdf._ocrUsed?"+ocr":""):null,seq:c.seq,page:c.page,page_end:c.page_end,heading:c.heading,body:c.body,rects:c.rects,prev_id:i>0?ids[i-1]:null,next_id:i<ids.length-1?ids[i+1]:null}});
  return cl().from("doc_chunks").delete().eq("document_id",docId).then(function(d){if(d.error)throw d.error;var jobs=[],i;for(i=0;i<rows.length;i+=50)(function(b){jobs.push(cl().from("doc_chunks").insert(b).then(function(r){if(r.error)throw r.error}))})(rows.slice(i,i+50));return Promise.all(jobs)})
  .then(function(){if(fp)return cl().from("documents").update({checksum:"pdfjs:"+fp}).eq("id",docId).is("checksum",null).then(function(){return rows.length});return rows.length})})}
var _ip39=indexPdf8;indexPdf8=function(pdf,id,prog){return Promise.resolve(_ip39(pdf,id,prog)).then(function(x){return chSave9(pdf,id).then(function(){try{cl().rpc("verify_links").then(function(){},function(){})}catch(e){}try{embedPending9().then(function(){},function(){})}catch(e){}return x},function(){return x})})};

/* ---------- system check: finds problems, fixes what it can, flags the rest (audit step 3) ---------- */
var HC9={res:null,busy:false,msg:"",loaded:false,at:null};
function loadHealth9(){if(!cl()||HC9.busy)return Promise.resolve();HC9.loaded=true;return cl().rpc("system_health").then(function(r){if(r.error)throw r.error;HC9.res=r.data||[];HC9.at=new Date();if(AD.tab==="status")renderAdmin()},function(e){HC9.msg="Could not run the check: "+((e&&e.message)||"error");if(AD.tab==="status")renderAdmin()})}
var HCW9={upload:"The file is gone from storage. Upload it again.",verify:"Looks for a PDF passage that mentions both topics. Fixed by Fix what I can once the PDFs are loaded.",none:"Flagged for you or for the AI to review.",tag:"Fixed by Fix what I can.",reread:"Fixed by Fix what I can.",rechunk:"Fixed by Fix what I can.",embed:"Fixed by Fix what I can (free, built in).",evidence:"Fixed by Fix what I can once the PDFs are loaded. The system looks for the PDF passage; a person still confirms it."};
function healthCard9(){if(DB.role!=="admin"&&DB.role!=="editor"&&!(CLOUD&&CLOUD.ready))return"";if(!HC9.loaded)setTimeout(loadHealth9,0);
 var r=HC9.res,h='<div class="adc"><h3>System check</h3><p class="sub" style="margin-bottom:10px">Looks for problems in your content (PDFs, topics, links, highlights, questions). It runs by itself every night. Fix what I can repairs the easy ones.</p>';
 if(!r){h+='<p class="sub">'+(HC9.msg||"Checking...")+'</p></div>';return h}
 var er=r.filter(function(x){return x.severity==="error"}).length,wr=r.filter(function(x){return x.severity==="warn"}).length,fx=r.filter(function(x){return x.fix==="rechunk"||x.fix==="reread"||x.fix==="tag"||x.fix==="verify"||x.fix==="embed"||x.fix==="evidence"}).length;
 h+='<p style="margin-bottom:10px"><b>'+(r.length?(er?er+" serious, ":"")+wr+" to look at, "+(r.length-er-wr)+" just so you know":"Everything checks out.")+'</b>'+(HC9.at?' <span class="sub">Checked '+HC9.at.toLocaleTimeString()+'</span>':'')+'</p>';
 r.forEach(function(x){var c=x.severity==="error"?"#c0392b":x.severity==="warn"?"#d9a21b":"#8a9a8f";
  h+='<div style="border-left:4px solid '+c+';padding:6px 10px;margin:6px 0;background:rgba(0,0,0,.03);border-radius:6px"><b>'+esc(x.label)+'</b> <span class="sub">('+x.n+')</span><div class="sub" style="font-size:12px">'+esc(HCW9[x.fix]||"")+((x.sample&&x.sample.length)?' Examples: '+x.sample.slice(0,3).map(function(s){return esc(String(s))}).join("; "):"")+'</div></div>'});
 h+='<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><button class="btn" onclick="HC9.res=null;HC9.msg=\'\';renderAdmin();loadHealth9()"'+(HC9.busy?" disabled":"")+'>Check now</button>'+(fx?'<button class="btn pri" onclick="fixHealth9()"'+(HC9.busy?" disabled":"")+'>Fix what I can</button>':"")+'</div>';
 if(HC9.msg)h+='<p class="sub" style="margin-top:8px">'+esc(HC9.msg)+'</p>';
 return h+'</div>'}
function fixHealth9(){if(!cl()||HC9.busy)return;HC9.busy=true;HC9.msg="Working...";renderAdmin();var before=(HC9.res||[]).length,done=0,bad=[];
 cl().rpc("health_todo").then(function(t){if(t.error)throw t.error;var ids=(t.data&&t.data.redo)||[];return new Promise(function(ok){loadDocs8(ok)}).then(function(){var i=0;function nxt(){if(i>=ids.length)return Promise.resolve();var d=(AS8.docs||[]).filter(function(x){return x.id===ids[i]})[0];i++;if(!d)return nxt();HC9.msg="Fixing "+d.title+" ("+i+" of "+ids.length+")...";renderAdmin();return pdfOf8(d).then(function(pdf){return indexPdf8(pdf,d.id)}).then(function(){done++},function(e){bad.push(d.title+": "+((e&&e.message)||"error"))}).then(nxt)}return nxt()})})
 .then(function(){if(!(HC9.res||[]).some(function(x){return x.fix==="embed"}))return 0;HC9.msg="Preparing meaning-search data...";renderAdmin();return embedPending9().then(function(){},function(){})})
 .then(function(){return(HC9.res||[]).some(function(x){return x.fix==="evidence"})?cl().rpc("find_question_evidence").then(function(){},function(){}):0})
 .then(function(){var tg=(HC9.res||[]).some(function(x){return x.fix==="tag"});return tg?cl().rpc("auto_tag_all").then(function(){},function(){}):0}).then(function(){return(HC9.res||[]).some(function(x){return x.fix==="verify"})?cl().rpc("verify_links").then(function(){},function(){}):0})
 .then(function(){HC9.busy=false;return cl().rpc("system_health")}).then(function(r){HC9.res=(r&&r.data)||[];HC9.at=new Date();HC9.msg="Tried "+done+" PDF"+(done===1?"":"s")+(bad.length?", could not fix: "+bad.join("; "):"")+". "+(HC9.res.length<before?"Problems went from "+before+" to "+HC9.res.length+".":"Nothing more could be fixed automatically.");renderAdmin()})
 .catch(function(e){HC9.busy=false;HC9.msg="Could not fix: "+((e&&e.message)||"error");renderAdmin()})}
var _stx40=statusTab;statusTab=function(){var o=_stx40();return typeof o==="string"?healthCard9()+o:o};

/* ---------- meaning search: free built-in gte-small model through the "embed" function (audit step 4) ---------- */
function embedPending9(){if(!cl())return Promise.reject(new Error("offline"));var total=0;
 function round(){return cl().from("doc_chunks").select("id,heading,body").is("embedding",null).limit(30).then(function(r){if(r.error)throw r.error;var rows=r.data||[];if(!rows.length)return total;var i=0;
  function nb(){if(i>=rows.length)return Promise.resolve();var b=rows.slice(i,i+6);i+=6;
   return cl().functions.invoke("embed",{body:{texts:b.map(function(x){return((x.heading||"")+" "+x.body).slice(0,4000)})}}).then(function(f){if(f.error||!f.data||!f.data.embeddings||f.data.embeddings.length!==b.length)throw (f.error||new Error("embed failed"));
    return Promise.all(b.map(function(x,k){return cl().from("doc_chunks").update({embedding:JSON.stringify(f.data.embeddings[k])}).eq("id",x.id).then(function(u){if(u.error)throw u.error;total++})}))}).then(nb)}
  return nb().then(round)})}
 return round()}
function searchMeaning9(q,k,unit,mod){return cl().functions.invoke("embed",{body:{texts:[q]}}).then(function(f){if(f.error||!f.data||!f.data.embeddings)throw (f.error||new Error("embed failed"));
 return cl().rpc("search_chunks_v",{p_q:q,p_emb:JSON.stringify(f.data.embeddings[0]),p_k:k||5,p_unit:unit||null,p_module:mod||null}).then(function(r){if(r.error)throw r.error;return r.data})})}

/* ---------- how much to trust each PDF (source tier 1-4), used when search ranks passages ---------- */
var TIER9=[[1,"Official course"],[2,"Slides / notes"],[3,"Textbook"],[4,"Other"]];
var _dt45=docsTab;docsTab=function(){var o=_dt45();if(typeof o!=="string"||!AS8.docs)return o;
 return o.replace(/<div class="btn sec sm" onclick="prevDoc8\('([^']+)'\)">Open<\/div>/g,function(m,id){var d=AS8.docs.filter(function(x){return x.id===id})[0]||{},t=d.source_tier||1;
  return '<select title="How much to trust this PDF when two PDFs say the same thing" onchange="setTier9(\''+id+'\',this.value)" style="border:1px solid rgba(0,0,0,.18);border-radius:8px;padding:5px 8px;font-size:12px;background:transparent;color:inherit">'+TIER9.map(function(x){return'<option value="'+x[0]+'"'+(x[0]===t?" selected":"")+'>'+x[1]+'</option>'}).join("")+'</select>'+m})};
function setTier9(id,v){v=parseInt(v,10);if(!cl()||!(v>=1&&v<=4))return;cl().from("documents").update({source_tier:v}).eq("id",id).then(function(r){if(r.error){toast("Could not save","clock","#ff6b6b");loadDocs8();return}
 var d=(AS8.docs||[]).filter(function(x){return x.id===id})[0];if(d)d.source_tier=v;toast("Saved","chk","#7ee08a")})}

/* ---------- free text reading (OCR) for scanned PDFs: runs in the browser, only on pages with no text ---------- */
var OCR9={lib:"https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js",worker:"https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/worker.min.js",core:"https://cdn.jsdelivr.net/npm/tesseract.js-core@5.1.0",lang:"https://cdn.jsdelivr.net/npm/@tesseract.js-data/eng/4.0.0_best_int",langs:"eng",scale:2,max:400,minConf:45};
function ocrLoad9(){if(window.Tesseract)return Promise.resolve();return new Promise(function(ok,no){var s=document.createElement("script");s.src=OCR9.lib;s.onload=ok;s.onerror=function(){no(new Error("Could not load the text-reading tool"))};document.head.appendChild(s)})}
function ocrMsg9(a,n){var m="Reading scanned pages (OCR): page "+a+" of "+n+"...";try{if(typeof HC9!=="undefined"&&HC9.busy){HC9.msg=m;renderAdmin()}else if(typeof AS8!=="undefined"&&AS8.dbusy){AS8.dmsg=m;renderAdmin()}}catch(e){}}
function ocrLinesOf9(res,S,vp){var out=[];((res&&res.data&&res.data.lines)||[]).forEach(function(l){var t=(l.text||"").replace(/\s+/g," ").trim();if(t.length<2||(l.confidence!=null&&l.confidence<OCR9.minConf))return;
  var al=(t.match(/[A-Za-z0-9\u00C0-\u024F\u0600-\u06FF]/g)||[]).length;if(al/t.length<0.55)return;var b=l.bbox,h=(b.y1-b.y0)/S*0.75,x=b.x0/S,x2=b.x1/S,y=vp.height-b.y1/S;
  out.push({y:y,x:x,x2:x2,h:h,text:t,box:{x:Math.max(0,x/vp.width),y:Math.max(0,(vp.height-y-h)/vp.height),w:Math.min(1,(x2-x)/vp.width),h:Math.min(1,h*1.25/vp.height)}})});return out}
/* Resolves to {scanned:bool, pages:{n:{text,lines}}}; cached on the pdf object. Never rejects: a failure just means no OCR text. */
function ocrDoc9(pdf){if(pdf._ocrP)return pdf._ocrP;var n=pdf.numPages,empty=[],chars=0,p=1;
 function scan(){if(p>n)return Promise.resolve();var cp=p++;return pdf.getPage(cp).then(function(pg){return pg.getTextContent()}).then(function(tc){var c=0;tc.items.forEach(function(it){c+=(it.str||"").trim().length});chars+=c;if(c<15)empty.push(cp);return scan()})}
 pdf._ocrP=scan().then(function(){var res={scanned:false,pages:{}};if(!n||chars>=30*n||!empty.length||empty.length>OCR9.max)return res;res.scanned=true;
  return ocrLoad9().then(function(){return Tesseract.createWorker(OCR9.langs,1,{workerPath:OCR9.worker,corePath:OCR9.core,langPath:OCR9.lang})}).then(function(w){var i=0;
   function nxt(){if(i>=empty.length)return w.terminate().then(function(){return res},function(){return res});var cp=empty[i++];ocrMsg9(i,empty.length);
    return pdf.getPage(cp).then(function(pg){var vp=pg.getViewport({scale:1}),v2=pg.getViewport({scale:OCR9.scale}),c=document.createElement("canvas");c.width=Math.ceil(v2.width);c.height=Math.ceil(v2.height);
     return pg.render({canvasContext:c.getContext("2d"),viewport:v2}).promise.then(function(){return w.recognize(c)}).then(function(r){c.width=c.height=0;var ls=ocrLinesOf9(r,OCR9.scale,vp);res.pages[cp]={lines:ls,text:ls.map(function(l){return l.text}).join("\n")}})}).then(nxt,function(){return nxt()})}
   return nxt()})}).catch(function(){return{scanned:false,pages:{},failed:true}});
 return pdf._ocrP}
var _pt46=pageText8;pageText8=function(pdf,p){return Promise.resolve(_pt46(pdf,p)).then(function(t){if(t&&t.length>20)return t;return ocrDoc9(pdf).then(function(o){return(o.pages[p]&&o.pages[p].text)||t||""})})};
var _cl46=chLines9;chLines9=function(pdf){return Promise.resolve(_cl46(pdf)).then(function(pgs){return ocrDoc9(pdf).then(function(o){if(!o.scanned)return pgs;pdf._ocrUsed=true;pgs.forEach(function(pg){var q=o.pages[pg.n];if(q&&q.lines.length&&!pg.lines.length)pg.lines=q.lines});return pgs})})};

/* ---------- find pages that contain pictures/diagrams (no AI: just looks at the PDF's image objects) ---------- */
function figPages9(pdf){var n=pdf.numPages,per=[],p=1,OP=(window.pdfjsLib&&pdfjsLib.OPS)||{};
 function nxt(){if(p>n)return Promise.resolve();var cp=p++;return pdf.getPage(cp).then(function(pg){return pg.getOperatorList()}).then(function(ol){var keys={};
  for(var i=0;i<ol.fnArray.length;i++){var f=ol.fnArray[i];if(f===OP.paintImageXObject||f===OP.paintInlineImageXObject||f===OP.paintImageMaskXObject||f===OP.paintJpegXObject){var a=ol.argsArray[i]||[],w=+a[1]||0,h=+a[2]||0;if(w>=64&&h>=64)keys[w+"x"+h]=1}}
  per.push({p:cp,k:keys});return nxt()}).catch(function(){per.push({p:cp,k:{}});return nxt()})}
 return nxt().then(function(){var cnt={};per.forEach(function(x){Object.keys(x.k).forEach(function(k){cnt[k]=(cnt[k]||0)+1})});
  /* a picture size that shows up on 40%+ of the pages is a slide background or logo, not a figure */
  return per.filter(function(x){return Object.keys(x.k).some(function(k){return n<3||cnt[k]<0.4*n})}).map(function(x){return x.p})})}
function figSave9(pdf,docId){return figPages9(pdf).then(function(pg){return cl().from("document_pages").update({has_figure:false}).eq("document_id",docId).then(function(){if(!pg.length)return 0;return cl().from("document_pages").update({has_figure:true}).eq("document_id",docId).in("page",pg).then(function(r){if(r.error)throw r.error;return pg.length})})})}
var _ip47=indexPdf8;indexPdf8=function(pdf,id,prog){return Promise.resolve(_ip47(pdf,id,prog)).then(function(x){return figSave9(pdf,id).then(function(){return x},function(){return x})})};

/* ---------- ONE place that knows where PDF bytes live (today: Supabase bucket; later: Cloudflare R2) ---------- */
var store9={cfgP:null,
 /* "supabase" or "r2": which storage new PDFs go to (one row in storage_config; an admin flips it) */
 cfg:function(){if(!store9.cfgP)store9.cfgP=Promise.resolve().then(function(){return cl().from("storage_config").select("provider").eq("id",1).maybeSingle()}).then(function(r){return(r&&r.data&&r.data.provider)||"supabase"},function(){return"supabase"});return store9.cfgP},
 /* asks the server function for a short-lived R2 link; the R2 keys never reach the browser */
 sign:function(action,o){return cl().functions.invoke("pdf-url",{body:Object.assign({action:action},o)}).then(function(f){if(f.error||!f.data||!f.data.url){var m=(f.data&&f.data.error)||(f.error&&f.error.message)||"error";throw new Error(m==="r2_not_configured"?"R2 storage is not set up yet":m)}return f.data.url})},
 put:function(path,file,opts){return store9.cfg().then(function(p){if(p!=="r2")return cl().storage.from("course-pdfs").upload(path,file,opts);
  return store9.sign("put",{key:path}).then(function(u){return fetch(u,{method:"PUT",body:file,headers:{"Content-Type":"application/pdf"}})}).then(function(r){if(!r.ok)throw new Error("R2 upload failed ("+r.status+")");return{data:{path:path},error:null}}).catch(function(e){return{data:null,error:e}})})},
 del:function(paths){return store9.cfg().then(function(p){var a=cl().storage.from("course-pdfs").remove(paths);if(p!=="r2")return a;
  return Promise.all(paths.map(function(k){return store9.sign("delete",{key:k}).then(function(u){return fetch(u,{method:"DELETE"})}).catch(function(){})})).then(function(){return a})})},
 /* resolves to {data:Blob,error} like supabase storage.download */
 get:function(doc){if(doc&&doc.storage_provider==="r2")return r2get9(doc);return cl().storage.from("course-pdfs").download(doc.file_path)}};
function r2get9(doc){return store9.sign("get",{document_id:doc.id}).then(function(u){return fetch(u)}).then(function(r){if(!r.ok)throw new Error("R2 download failed ("+r.status+")");return r.blob()}).then(function(b){return{data:b,error:null}},function(e){return{data:null,error:e}})}

/* ---------- fingerprint of the exact PDF file (SHA-256) so the same file is never stored twice ---------- */
function sha9(bytes){return crypto.subtle.digest("SHA-256",bytes).then(function(b){return Array.prototype.map.call(new Uint8Array(b),function(x){return("0"+x.toString(16)).slice(-2)}).join("")})}
var _ip48=indexPdf8;indexPdf8=function(pdf,id,prog){return Promise.resolve(_ip48(pdf,id,prog)).then(function(x){try{if(!window.crypto||!crypto.subtle||!pdf.getData)return x;return pdf.getData().then(function(d){return sha9(d)}).then(function(h){return cl().from("documents").update({sha256:h}).eq("id",id).is("sha256",null)}).then(function(){return x},function(){return x})}catch(e){return x}})};

/* ---------- smaller images before they are stored: longest side 1600 px, same format, only when it really gets smaller ---------- */
var IMG9={max:1600,minBytes:300*1024};
function imgFit9(f){return new Promise(function(res){try{var t=f&&f.type;if(!f||!/^image\/(jpeg|png|webp)$/.test(t)||f.size<IMG9.minBytes)return res(f);
 var im=new Image(),u=URL.createObjectURL(f);im.onload=function(){URL.revokeObjectURL(u);var m=Math.max(im.width,im.height);if(m<=IMG9.max&&f.size<4*IMG9.minBytes)return res(f);
  var k=Math.min(1,IMG9.max/m),c=document.createElement("canvas");c.width=Math.max(1,Math.round(im.width*k));c.height=Math.max(1,Math.round(im.height*k));c.getContext("2d").drawImage(im,0,0,c.width,c.height);
  c.toBlob(function(b){res(b&&b.size<f.size*0.95&&b.type===t?b:f)},t,0.85)};im.onerror=function(){URL.revokeObjectURL(u);res(f)};im.src=u}catch(e){res(f)}})}

/* bulk upload: keep full file name in the code so long names never collide */
bulkSlug9=function(s){return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,90)};

/* ---------- meaning search data: small batches, retry one by one, never stop on one bad chunk ---------- */
embedPending9=function(){if(!cl())return Promise.reject(new Error("offline"));var total=0,bad={};
 function txt(x,n){return((x.heading||"")+" "+x.body).slice(0,n)}
 function call(texts){return cl().functions.invoke("embed",{body:{texts:texts}}).then(function(f){if(f.error||!f.data||!f.data.embeddings||f.data.embeddings.length!==texts.length)throw(f.error||new Error("embed failed"));return f.data.embeddings})}
 function save(x,v){return cl().from("doc_chunks").update({embedding:JSON.stringify(v)}).eq("id",x.id).then(function(u){if(u.error)throw u.error;total++})}
 function one(x){return call([txt(x,2000)]).then(function(e){return save(x,e[0])},function(){return call([txt(x,800)]).then(function(e){return save(x,e[0])},function(){bad[x.id]=1})})}
 function group(b){return call(b.map(function(x){return txt(x,2000)})).then(function(e){return Promise.all(b.map(function(x,k){return save(x,e[k])}))},function(){var p=Promise.resolve();b.forEach(function(x){p=p.then(function(){return one(x)})});return p})}
 function round(){return cl().from("doc_chunks").select("id,heading,body").is("embedding",null).limit(40).then(function(r){if(r.error)throw r.error;var rows=(r.data||[]).filter(function(x){return!bad[x.id]});if(!rows.length)return total;var i=0;
  function nb(){if(i>=rows.length)return Promise.resolve();var b=rows.slice(i,i+3);i+=3;return group(b).then(nb)}
  return nb().then(round)})}
 return round()};

/* ---------- PDFs in R2 load piece by piece (only the pages being read); every piece is kept on the device ---------- */
var RG9={blk:32768,first:65536,dbP:null,url:{},put:{},alias:{}};
function cat9(list){var n=0;list.forEach(function(x){n+=x.byteLength});var o=new Uint8Array(n),p=0;list.forEach(function(x){o.set(new Uint8Array(x),p);p+=x.byteLength});return o.buffer}
function rgdb9(){if(!RG9.dbP)RG9.dbP=new Promise(function(ok,no){try{var r=indexedDB.open("bams_pdf_blk",1);r.onupgradeneeded=function(){r.result.createObjectStore("b")};r.onsuccess=function(){ok(r.result)};r.onerror=function(){no(r.error)}}catch(e){no(e)}}).catch(function(){return null});return RG9.dbP}
function rgGet9(keys){return rgdb9().then(function(db){if(!db)return keys.map(function(){return null});return Promise.all(keys.map(function(k){return new Promise(function(ok){try{var q=db.transaction("b").objectStore("b").get(k);q.onsuccess=function(){ok(q.result||null)};q.onerror=function(){ok(null)}}catch(e){ok(null)}})}))})}
function rgPut9(pairs){return rgdb9().then(function(db){if(!db||!pairs.length)return;try{var s=db.transaction("b","readwrite").objectStore("b");pairs.forEach(function(p){s.put(p[1],p[0])})}catch(e){}})}
function rgUrl9(doc,fresh){var u=RG9.url[doc.id];if(!fresh&&u&&Date.now()-u.t<480000)return Promise.resolve(u.u);return store9.sign("get",{document_id:doc.id}).then(function(x){RG9.url[doc.id]={u:x,t:Date.now()};return x})}
/* bytes a..b-1; a link that expired is renewed once */
function rgFetch9(doc,a,b,again){return rgUrl9(doc,again).then(function(u){return fetch(u,{headers:{Range:"bytes="+a+"-"+(b-1)}})}).then(function(r){if((r.status===403||r.status===400)&&!again)return rgFetch9(doc,a,b,true);if(!r.ok)throw new Error("R2 download failed ("+r.status+")");return r.arrayBuffer().then(function(ab){return{st:r.status,ab:ab,cr:r.headers.get("Content-Range")}})})}
function rgOpen9(L,doc){var B=RG9.blk,pre=doc.id+"|"+doc.file_path+"|",n0=RG9.first/B,ks=[pre+"len"];for(var i=0;i<n0;i++)ks.push(pre+i);
 return rgGet9(ks).then(function(h){var len=h[0],bs=h.slice(1),need=len?Math.ceil(Math.min(len,RG9.first)/B):n0;
  if(len&&bs.slice(0,need).every(Boolean))return{len:len,init:cat9(bs.slice(0,need))};
  return rgFetch9(doc,0,RG9.first).then(function(r){if(r.st===200)return{whole:r.ab};
   var m=/\/(\d+)\s*$/.exec(r.cr||"");if(!m)return{whole:null};len=+m[1];var pairs=[[pre+"len",len]];
   for(var j=0;j*B<r.ab.byteLength;j++)pairs.push([pre+j,r.ab.slice(j*B,(j+1)*B)]);rgPut9(pairs);return{len:len,init:r.ab}})})
 .then(function(o){
  if(o.whole===null)return store9.get(doc).then(function(r){if(r.error||!r.data)throw new Error("Could not open this PDF");return r.data.arrayBuffer()}).then(function(ab){S8.mode="downloaded";cput8(doc.id+"|"+doc.file_path,ab.slice(0));return L.getDocument({data:new Uint8Array(ab)}).promise});
  if(o.whole){S8.mode="downloaded";cput8(doc.id+"|"+doc.file_path,o.whole.slice(0));return L.getDocument({data:new Uint8Array(o.whole)}).promise}
  var len=o.len,T=new L.PDFDataRangeTransport(len,new Uint8Array(o.init));
  T.requestDataRange=function(begin,end){end=Math.min(end,len);var b0=Math.floor(begin/B),b1=Math.ceil(end/B),k=[];for(var i=b0;i<b1;i++)k.push(pre+i);
   rgGet9(k).then(function(bs){var miss=[];bs.forEach(function(x,i){if(!x)miss.push(b0+i)});if(!miss.length)return bs;var a=miss[0],z=miss[miss.length-1];
    return rgFetch9(doc,a*B,Math.min((z+1)*B,len)).then(function(r){var base=r.st===200?0:a*B,pairs=[];for(var j=a;j<=z;j++){if(bs[j-b0])continue;var pc=r.ab.slice(j*B-base,(j+1)*B-base);bs[j-b0]=pc;pairs.push([pre+j,pc])}rgPut9(pairs);return bs})})
   .then(function(bs){var all=cat9(bs);T.onDataRange(begin,new Uint8Array(all,begin-b0*B,end-begin))}).catch(function(e){try{console.warn("BAMS: part of the PDF did not load",e)}catch(_){}})};
  S8.mode="streamed";return L.getDocument({range:T,length:len,rangeChunkSize:B,disableAutoFetch:true,disableStream:true}).promise})}
var _po53=pdfOf8;pdfOf8=function(doc){if(!doc||!doc.id)return _po53(doc);var id=doc.id;if(S8.pdf[id])return S8.pdf[id];
 var al=RG9.alias[doc.file_path];if(al){delete RG9.alias[doc.file_path];doc.file_path=al;doc.storage_key=al;cl().from("documents").update({file_path:al,storage_key:al}).eq("id",id).then(function(){})}
 var f=RG9.put[doc.file_path];
 if(f){delete RG9.put[doc.file_path];S8.pdf[id]=lib8().then(function(L){return f.arrayBuffer().then(function(ab){cput8(id+"|"+doc.file_path,ab.slice(0));S8.mode="cached";return L.getDocument({data:new Uint8Array(ab)}).promise})}).catch(function(e){delete S8.pdf[id];throw e});return S8.pdf[id]}
 var kind=doc.storage_provider?Promise.resolve(doc.storage_provider):cl().from("documents").select("storage_provider").eq("id",id).maybeSingle().then(function(r){return(r&&r.data&&r.data.storage_provider)||"supabase"},function(){return"supabase"});
 S8.pdf[id]=kind.then(function(k){doc.storage_provider=k;if(k!=="r2"){delete S8.pdf[id];return _po53(doc)}
  return cget8(id+"|"+doc.file_path).then(function(hit){if(hit){delete S8.pdf[id];return _po53(doc)}return lib8().then(function(L){return rgOpen9(L,doc)})})}).catch(function(e){delete S8.pdf[id];throw e});
 return S8.pdf[id]};

/* ---------- the same PDF file is stored once: a new upload with the same fingerprint reuses the stored file ---------- */
var _sp53=store9.put;store9.put=function(path,file,opts){
 return Promise.resolve(file&&file.arrayBuffer?file.arrayBuffer().then(sha9):null).catch(function(){return null}).then(function(h){
  if(!h)return _sp53(path,file,opts).then(function(r){if(!r.error)RG9.put[path]=file;return r});
  return cl().from("documents").select("file_path,storage_provider").eq("sha256",h).limit(1).then(function(q){var d=q&&q.data&&q.data[0];
   return store9.cfg().then(function(p){
    if(d&&d.file_path&&(d.storage_provider||"supabase")===p){RG9.alias[path]=d.file_path;RG9.put[d.file_path]=file;return{data:{path:d.file_path},error:null,reused:true}}
    return _sp53(path,file,opts).then(function(r){if(!r.error)RG9.put[path]=file;return r})})})})};
/* never delete a stored file that another document still uses */
var _sd53=store9.del;store9.del=function(paths){paths=(paths||[]).filter(Boolean);if(!paths.length)return Promise.resolve({data:[],error:null});
 return cl().from("documents").select("file_path").in("file_path",paths).then(function(q){var used={};((q&&q.data)||[]).forEach(function(x){used[x.file_path]=1});var go=paths.filter(function(p){return!used[p]&&!RG9.alias[p]});
  return go.length?_sd53(go):{data:[],error:null}},function(){return{data:[],error:null}})};

/* ---------- Studio: upload a whole folder (folder = module, each PDF = a lesson) ---------- */
var FU9={fac:"",yr:"",files:[],pick:{},busy:false,log:[]};
function fuKey9(s){return String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9\u0600-\u06ff]+/g,"")}
function fuFind9(a,name){var k=fuKey9(name);return a.filter(function(x){return fuKey9(x.name)===k})[0]||null}
/* work out year/unit/module/lesson title for every chosen file */
function fuPlan9(){
 var y=DB.years.filter(function(x){return x.id===FU9.yr})[0];if(!y)return[];
 var units=DB.units.filter(function(u){return u.year_id===y.id}),mods9=DB.modules.filter(function(m){return m.year_id===y.id}),G={},order=[];
 FU9.files.forEach(function(f){
  var seg=String(f.webkitRelativePath||f.name).split("/"),base=seg.pop().replace(/\.pdf$/i,""),parts=base.split(" - ").map(function(s){return s.trim()}),unit=null,mod="",title=base.trim(),i;
  for(i=seg.length-1;i>=0&&!unit;i--)unit=fuFind9(units,seg[i]);
  if(parts.length>=3&&fuFind9(units,parts[0])){unit=fuFind9(units,parts[0]);mod=parts[1];title=parts.slice(2).join(" - ")}
  else{mod=seg.length?seg[seg.length-1]:"";if(unit&&fuKey9(mod)===fuKey9(unit.name))mod="";
   if(parts.length>1&&fuKey9(parts[0])===fuKey9(mod))title=parts.slice(1).join(" - ")}
  var gk9=(unit?unit.id:"?")+"|"+fuKey9(mod);
  if(!G[gk9]){G[gk9]={key:gk9,unit:unit,mod:mod,items:[],found:!!unit};order.push(gk9)}
  G[gk9].items.push({f:f,title:title.replace(/\s+/g," ").trim()})});
 return order.map(function(k){var g=G[k];
  if(y.has_units&&!g.unit){var p=FU9.pick[k];if(p)g.unit=units.filter(function(u){return u.id===p})[0]||null;
   else{var same=mods9.filter(function(m){return fuKey9(m.name)===fuKey9(g.mod)});if(same.length===1)g.unit=units.filter(function(u){return u.id===same[0].unit_id})[0]||null}}
  g.year=y;g.module=g.mod?fuFind9(mods9.filter(function(m){return (m.unit_id||null)===(g.unit?g.unit.id:null)}),g.mod):null;
  g.ok=!!g.mod&&(!y.has_units||!!g.unit);
  g.items.sort(function(a,b){return a.title.localeCompare(b.title,undefined,{numeric:true})});return g})}
function fuChip9(on,label,click){return '<div class="btn sm '+(on?'pri':'sec')+'" style="margin:0 6px 6px 0" onclick="'+click+'">'+h(label)+'</div>'}
function fuPick9(list){var a=Array.prototype.slice.call(list||[]).filter(function(f){return /\.pdf$/i.test(f.name)});FU9.files=a;FU9.pick={};FU9.log=[];if(!a.length)toast("No PDF files in that folder","flag","#ffd166");if(AS8.docs===null)loadDocs8(function(){renderAdmin()});renderAdmin()}
function fuSetFac9(i){FU9.fac=i<0?"":FAC[i];renderAdmin()}
function fuSetYr9(id){FU9.yr=id;FU9.pick={};renderAdmin()}
function fuClear9(){FU9.files=[];FU9.log=[];renderAdmin()}
function folderCard9(){
 var yrs=yrs9();if(!FU9.yr&&yrs.length===1)FU9.yr=yrs[0].id;
 var o='<div class="adc ed7"><h3>Upload a folder</h3><p class="sub">The folder name is the <b>module</b> and every PDF inside becomes a <b>lesson</b>. You can pick one module folder, or a unit folder with module folders in it.</p>'+
 '<label>State</label><div style="display:flex;flex-wrap:wrap">'+fuChip9(!FU9.fac,"All states","fuSetFac9(-1)")+FAC.map(function(f,i){return fuChip9(FU9.fac===f,f,"fuSetFac9("+i+")")}).join("")+'</div>'+
 '<label>Year</label><div style="display:flex;flex-wrap:wrap">'+yrs.map(function(y){return fuChip9(FU9.yr===y.id,y.name,"fuSetYr9('"+y.id+"')")}).join("")+'</div>'+
 '<label>Folder</label><input type="file" webkitdirectory directory multiple onchange="fuPick9(this.files)">';
 if(FU9.files.length){
  var plan=fuPlan9(),ready=plan.length&&plan.every(function(g){return g.ok});
  if(!FU9.yr)o+='<p class="sub" style="margin-top:10px"><b>'+FU9.files.length+' PDFs chosen.</b> Now tap a year above.</p>';
  plan.forEach(function(g,gi){
   o+='<div style="margin-top:12px;padding:12px;border:1px solid var(--line,#d9e2dd);border-radius:12px"><b>'+(g.unit?h(g.unit.name)+' \u203a ':'')+h(g.mod||"No folder name")+'</b> '+(g.ok&&!g.module?'<span class="pill8">new module</span> ':'')+'<span class="sub">'+g.items.length+' lesson'+(g.items.length===1?'':'s')+'</span>';
   if(g.year.has_units&&!g.found&&g.mod)o+='<div style="margin-top:8px"><span class="sub">Which unit?</span><div style="display:flex;flex-wrap:wrap;margin-top:4px">'+DB.units.filter(function(u){return u.year_id===g.year.id}).map(function(u){return fuChip9(g.unit&&g.unit.id===u.id,u.name,"FU9.pick['"+g.key+"']='"+u.id+"';renderAdmin()")}).join("")+'</div></div>';
   if(!g.mod)o+='<p class="sub">Put these PDFs inside a folder named after their module.</p>';
   o+=g.items.slice(0,40).map(function(x){return '<p class="sub" style="margin:2px 0">'+h(x.title)+'</p>'}).join("")+(g.items.length>40?'<p class="sub">and '+(g.items.length-40)+' more</p>':'')+'</div>'});
  o+='<div class="adr" style="margin-top:12px"><div class="btn pri sm" style="'+(ready?'':'opacity:.5')+'" onclick="fuRun9()">'+(FU9.busy?"Working...":"Upload "+FU9.files.length+" PDFs")+'</div>'+(FU9.busy?'':'<div class="btn sec sm" onclick="fuClear9()">Cancel</div>')+'</div>'}
 if(FU9.log.length)o+='<div style="margin-top:10px">'+FU9.log.map(function(l){return '<p class="sub" style="margin:3px 0">'+h(l)+'</p>'}).join("")+'</div>';
 return o+'</div>'}
function fuSay9(t){FU9.log.push(t);if(FU9.log.length>80)FU9.log.shift();renderAdmin()}
function fuOne9(g,it,fac,tally){
 var title=it.title,f=it.f,yy=new Date().getFullYear(),m,les;
 return ensM(g.year,g.unit,g.mod).then(function(mm){m=mm;
  var k=fuKey9(title);les=DB.lessons.filter(function(l){return l.module_id===m.id&&fuKey9(l.title)===k})[0];
  if(les)return les;
  return dbIns("lessons",{module_id:m.id,title:title,content:{},position:nextPos(sibs("lessons",{module_id:m.id})),status:"published",article_status:"published"})
 }).then(function(l){les=l;
  var code=bulkSlug9((g.unit?g.unit.name:g.year.name)+"-"+m.name+"-"+title+(fac?"-"+fac:""))+"-"+String(yy).slice(2)+String(yy+1).slice(2);
  var have=(AS8.docs||[]).filter(function(d){return !d.archived&&(d.code===code||(d.module_id===m.id&&fuKey9(d.title)===fuKey9(title)&&(!d.faculty||d.faculty===fac)))})[0];
  if(have){if(have.lesson_id){tally.had++;fuSay9("Already there: "+title);return}
   return cl().from("documents").update({lesson_id:les.id}).eq("id",have.id).select().then(function(r){if(r.error)throw r.error;have.lesson_id=les.id;tally.had++;fuSay9("Already uploaded, now attached to its lesson: "+title)})}
  if(f.size>52428800)throw new Error("too big (50 MB max)");
  var path="f-"+Date.now().toString(36)+Math.random().toString(36).slice(2,8)+".pdf",pages=null;fuSay9("Uploading: "+title);
  return lib8().then(function(L){return f.arrayBuffer().then(function(ab){return L.getDocument({data:new Uint8Array(ab)}).promise})})
   .then(function(pdf){pages=pdf.numPages;return store9.put(path,f,{contentType:"application/pdf"})})
   .then(function(r){if(r.error)throw r.error;return cl().from("documents").insert({code:code,title:title,file_path:path,page_count:pages,module_id:m.id,lesson_id:les.id,unit_id:null,faculty:fac,school_year:yy+"-"+(yy+1)}).select().single()})
   .then(function(r){if(r.error){store9.del([path]);throw r.error}if(AS8.docs)AS8.docs.push(r.data);
    return Promise.race([pdfOf8(r.data).then(function(pdf){return indexPdf8(pdf,r.data.id)}),new Promise(function(_,no){setTimeout(function(){no(new Error("took too long"))},120000)})]).then(function(){tally.ok++;fuSay9("OK: "+title+" ("+pages+" pages)")},function(){tally.ok++;fuSay9("Uploaded, but its text could not be read: "+title)})})})}
function fuRun9(){
 if(FU9.busy||!cl())return;if(!FU9.yr)return toast("Choose the year","flag","#ffd166");
 var plan=fuPlan9();if(!plan.length)return toast("Choose a folder","flag","#ffd166");
 if(!plan.every(function(g){return g.ok}))return toast("Choose the unit for each folder","flag","#ffd166");
 var fac=FU9.fac||null,tally={ok:0,had:0,bad:0},jobs=[];plan.forEach(function(g){g.items.forEach(function(it){jobs.push([g,it])})});
 FU9.busy=true;FU9.log=["Starting: "+jobs.length+" PDFs. Keep this page open."];renderAdmin();
 var p=new Promise(function(res){loadDocs8(function(){res()})});
 jobs.forEach(function(j){p=p.then(function(){return fuOne9(j[0],j[1],fac,tally)}).catch(function(e){tally.bad++;fuSay9("Failed: "+j[1].title+" - "+((e&&e.message)||"error"))})});
 p.then(function(){FU9.busy=false;FU9.files=[];fuSay9("Done: "+tally.ok+" uploaded, "+tally.had+" already there, "+tally.bad+" failed.");loadDocs8()})}
var _bk54=bulkCard9;bulkCard9=function(){return folderCard9()+_bk54()};

/* ---------- Studio: exam inbox (upload exams; they are sorted into the question bank later) ---------- */
var EX9={fac:"",yr:"",files:[],list:null,busy:false,msg:""};
function exLoad9(){if(!cl()||EX9.ld)return;EX9.ld=1;cl().from("exam_inbox").select("id,year_id,faculty,title,files,status,questions_added,questions_flagged,note,created_at").order("created_at",{ascending:false}).limit(100).then(function(r){EX9.ld=0;EX9.list=(r&&r.data)||[];if(r&&r.error)EX9.msg="Could not load the list: "+r.error.message;renderAdmin()},function(){EX9.ld=0;EX9.list=[];renderAdmin()})}
function exFac9(i){EX9.fac=i<0?"":FAC[i];renderAdmin()}
function exYr9(id){EX9.yr=id;renderAdmin()}
function exPick9(list){EX9.files=Array.prototype.slice.call(list||[]).filter(function(f){return /\.(pdf|jpe?g|png|webp)$/i.test(f.name)});EX9.msg=EX9.files.length?"":"Choose PDF or picture files.";renderAdmin()}
/* one PDF = one exam; all pictures chosen together = one exam */
function exGroups9(){var p=[],im=[];EX9.files.forEach(function(f){(/\.pdf$/i.test(f.name)?p:im).push(f)});var g=p.map(function(f){return[f]});if(im.length){im.sort(function(a,b){return a.name.localeCompare(b.name,undefined,{numeric:true})});g.push(im)}return g}
function exText9(f){if(!/\.pdf$/i.test(f.name))return Promise.resolve("");
 return lib8().then(function(L){return f.arrayBuffer().then(function(ab){return L.getDocument({data:new Uint8Array(ab)}).promise})}).then(function(pdf){var out=[],p=Promise.resolve();
  for(var i=1;i<=pdf.numPages;i++)(function(n){p=p.then(function(){return pdf.getPage(n)}).then(function(pg){return pg.getTextContent()}).then(function(tc){var t=tc.items.map(function(x){return x.str+(x.hasEOL?"\n":"")}).join(" ").replace(/[ \t]+/g," ").trim();if(t.length>30)out.push("[page "+n+"]\n"+t)})})(i);
  return p.then(function(){return out.join("\n\n")})}).catch(function(){return""})}
function exOne9(group,yr,fac){var folder=yr+"/"+Date.now().toString(36)+Math.random().toString(36).slice(2,7),files=[],p=Promise.resolve();
 group.forEach(function(f,i){p=p.then(function(){var path=folder+"/"+(i+1)+"."+f.name.split(".").pop().toLowerCase();
  return cl().storage.from("exams").upload(path,f,{contentType:f.type||"application/octet-stream"}).then(function(r){if(r.error)throw r.error;files.push({path:path,name:f.name})})})});
 return p.then(function(){return exText9(group[0])}).then(function(body){var title=group[0].name.replace(/\.[^.]+$/,"")+(group.length>1?" (+"+(group.length-1)+" pictures)":"");
  return cl().from("exam_inbox").insert({year_id:yr,faculty:fac,title:title,files:files,body:body||null}).then(function(r){if(r.error)throw r.error})})
 .catch(function(e){if(files.length)cl().storage.from("exams").remove(files.map(function(x){return x.path})).then(function(){},function(){});throw e})}
function exRun9(){if(EX9.busy||!cl())return;if(!EX9.yr)return toast("Choose the year","flag","#ffd166");var groups=exGroups9();if(!groups.length)return toast("Choose the exam files","flag","#ffd166");
 var yr=EX9.yr,fac=EX9.fac||null,ok=0,bad=[],p=Promise.resolve();EX9.busy=true;EX9.msg="Uploading...";renderAdmin();
 groups.forEach(function(g){p=p.then(function(){return exOne9(g,yr,fac)}).then(function(){ok++},function(e){bad.push(g[0].name+": "+((e&&e.message)||"error"))})});
 p.then(function(){EX9.busy=false;EX9.files=[];EX9.msg=ok+" exam"+(ok===1?"":"s")+" uploaded."+(bad.length?" Failed: "+bad.join("; "):"");exLoad9();renderAdmin()})}
function exDel9(id){var x=(EX9.list||[]).filter(function(e){return e.id===id})[0];if(!x||!confirm("Remove \""+x.title+"\"?"))return;
 cl().from("exam_inbox").delete().eq("id",id).select().then(function(r){if(r.error||!r.data||!r.data.length)return toast("Could not remove","clock","#ff6b6b");cl().storage.from("exams").remove((x.files||[]).map(function(f){return f.path})).then(function(){},function(){});exLoad9()})}
function examCard9(){
 if(EX9.list===null){exLoad9()}
 var yrs=yrs9();if(!EX9.yr&&yrs.length===1)EX9.yr=yrs[0].id;
 var o='<div class="adc ed7" id="ex9"><h3>Upload exams</h3><p class="sub">Drop exam PDFs or photos here. They wait until they are sorted into the question bank, then show as <b>Done</b>. Each PDF is one exam; photos chosen together are one exam.</p>'+
 '<label>State</label><div style="display:flex;flex-wrap:wrap">'+fuChip9(!EX9.fac,"All states","exFac9(-1)")+FAC.map(function(f,i){return fuChip9(EX9.fac===f,f,"exFac9("+i+")")}).join("")+'</div>'+
 '<label>Year</label><div style="display:flex;flex-wrap:wrap">'+yrs.map(function(y){return fuChip9(EX9.yr===y.id,y.name,"exYr9('"+y.id+"')")}).join("")+'</div>'+
 '<label>Exam files</label><input type="file" accept="application/pdf,image/jpeg,image/png,image/webp" multiple onchange="exPick9(this.files)">'+
 (EX9.files.length?'<p class="sub" style="margin-top:6px">'+EX9.files.length+' file'+(EX9.files.length===1?'':'s')+' chosen.</p>':'')+
 '<div class="adr" style="margin-top:12px"><div class="btn pri sm" onclick="exRun9()">'+(EX9.busy?"Uploading...":"Upload")+'</div></div>'+
 (EX9.msg?'<p class="sub" style="margin-top:8px">'+h(EX9.msg)+'</p>':'');
 (EX9.list||[]).forEach(function(x){var y=DB.years.filter(function(z){return z.id===x.year_id})[0];
  o+='<div class="sr7"><div class="tt"><b>'+h(x.title)+'</b><span>'+h(x.faculty||"All states")+' \u00b7 '+h(y?y.name:"")+(x.status==="done"?' \u00b7 '+(x.questions_added|0)+' questions added'+(x.questions_flagged?', '+x.questions_flagged+' need checking':''):'')+(x.note?' \u00b7 '+h(x.note):'')+'</span></div><div class="acts"><span class="pill8'+(x.status==="done"?" ok":"")+'">'+(x.status==="done"?"Done":"Waiting")+'</span>'+(x.status==="waiting"?'<div class="btn sec sm" onclick="exDel9(\''+x.id+'\')">Remove</div>':'')+'</div></div>'});
 return o+'</div>'}
var _qt55=qTab;qTab=function(){var o=_qt55();return typeof o==="string"?examCard9()+o:o};

/* ---------- sign in / sign up card: one column, equal sizes, centred ---------- */
(function(){var st=document.createElement("style");st.textContent=
 ".gate-c{max-width:384px;padding:32px 28px 24px;border-radius:20px;text-align:center;box-sizing:border-box;margin:auto}"+
 ".gate-c .gate-logo{font-size:30px;line-height:1;margin:0 0 20px}.gate-c h1{font-size:24px;line-height:1.25;margin:0 0 8px}.gate-c .lg-sub{margin:0 0 24px;font-size:15px;line-height:1.5}"+
 ".lg56{display:flex;flex-direction:column;gap:12px}.lg56 .btn,.lg56 .oin{box-sizing:border-box;width:100%;height:50px;margin:0;border-radius:12px;font-size:16px;line-height:1.2;display:flex;align-items:center;justify-content:center}"+
 ".lg56 .oin{display:block;text-align:center;padding:0 14px}.lg56 .oin.lg-code{font-size:24px;font-weight:700;letter-spacing:.35em;padding-left:calc(14px + .35em)}.lg56 .oin.lg-code::placeholder{color:var(--line)}"+
 ".lg56 .lg-or{display:flex;align-items:center;gap:12px;font-size:13px;opacity:.6;margin:4px 0}.lg56 .lg-or:before,.lg56 .lg-or:after{content:'';flex:1;height:1px;background:var(--line)}"+
 ".lg56 .lg-ts{width:100%;min-height:65px}.lg56 .lg-msg{margin:0;font-size:14px;line-height:1.5}.lg56 .lg-link{cursor:pointer;color:var(--p500);font-size:14px;padding:4px}"+
 ".gate-c .lg-terms{margin:20px 0 0;font-size:12.5px;line-height:1.6}@media(max-width:400px){#gate{padding:12px}.gate-c{padding:28px 20px 20px}}";
 document.head.appendChild(st)})();
var EMAILCODE9=false; /* set true once an email sender (SMTP) is set up in Supabase */
loginForm=function(){var L=AS.L,msg=L.msg?'<p class="sub lg-msg" style="color:'+(L.err?'var(--bad)':'var(--ok)')+'">'+h(L.msg)+'</p>':'';
 if(L.step==="code")return '<div class="lg56"><p class="sub lg-msg">Enter the code sent to <b>'+h(L.email)+'</b>, or tap the link in that email.</p>'+
  '<input id="l7c" class="oin lg-code" inputmode="numeric" maxlength="8" placeholder="000000" aria-label="Code from the email" autocomplete="one-time-code" onkeydown="if(event.key===\'Enter\')verCode()">'+
  '<div class="btn pri" onclick="verCode()">Verify</div>'+msg+'<span class="lg-link" onclick="AS.L.step=\'start\';AS.L.msg=\'\';rl7()">Use a different email</span></div>';
 return '<div class="lg56"><div class="btn pri" onclick="gIn()">Continue with Google</div>'+(!EMAILCODE9?msg+'</div>':'<div class="lg-or">or use your email</div>'+
  '<input id="l7e" type="email" class="oin" placeholder="you@gmail.com" aria-label="Email" autocomplete="email" value="'+esc(L.email)+'" onkeydown="if(event.key===\'Enter\')sendCode()">'+
  (T7.sitekey?'<div id="ts7" class="lg-ts"></div>':'')+'<div class="btn sec" onclick="sendCode()">Send code</div>'+msg+'</div>')};
mountTs7=function(){var e=$("ts7");if(!e||!T7.sitekey||e.dataset.m)return;e.dataset.m=1;var go=function(){window.turnstile.render(e,{sitekey:T7.sitekey,size:"flexible",callback:function(t){AS.L.cap=t},"expired-callback":function(){AS.L.cap=""}})};
 if(window.turnstile)return go();var s=document.createElement("script");s.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";s.onload=go;document.head.appendChild(s)};
var _rg56=renderGate;renderGate=function(){_rg56();var g=$("gate");if(!g||g.classList.contains("gone"))return;var c=g.querySelector(".gate-c");if(!c)return;var code=AS.L.step==="code";
 var t=c.querySelector("h1");if(t)t.textContent=code?"Check your email":"Sign in or sign up";
 var sub=t&&t.nextElementSibling;if(sub&&sub.tagName==="P"){sub.className="sub lg-sub";if(code)sub.remove();else sub.textContent="One account for your questions and lessons."}
 var tm=c.lastElementChild;if(tm&&tm.tagName==="P"){tm.className="sub lg-terms";tm.removeAttribute("style")}};

/* a unit or module that has lesson titles shows up even before it has any question */
var _ac58=applyCustom;applyCustom=function(){_ac58.apply(this,arguments);if(!DB.live)return;var added=0;
 DB.lessons.forEach(function(x){if(x.status!=="published"||x.article_status!=="published")return;var md=mOf(x.module_id);if(!md)return;var u=md.unit_id?uOf(md.unit_id):null,y=yOf(md.year_id);if(!y)return;unitIdx(u?u.name:y.name,yNum(y),"");modIdx(md.name);added++});
 if(added)icons7()};
var _vu58=visUnits;visUnits=function(){var o=_vu58();if(!DB.live)return o;SUBJ.forEach(function(_,s){if(s>=SUBJ0.length&&o.indexOf(s)<0&&vis(s)&&MODS.some(function(x,m){return lessons(s,m).length>0}))o.push(s)});return o.sort(function(a,b){return a-b})};
var _md59=mods;mods=function(s){var o=_md59.apply(this,arguments);if(!DB.live||s==null||s<SUBJ0.length)return o;o=o.slice();MODS.forEach(function(x,m){if(o.indexOf(m)<0&&lessons(s,m).length)o.push(m)});return o.sort(function(a,b){return a-b})};
var _no60=navOK;navOK=function(){var n=S.nav;if(DB.live&&n.u!==null&&Q[n.u]&&!Q[n.u].length&&visUnits().indexOf(n.u)>-1){if(n.m!==null&&mods(n.u).indexOf(n.m)<0)n.m=null;if(n.m===null||(n.l!==null&&lessons(n.u,n.m).indexOf(n.l)<0))n.l=null;S.unit=n.u;if(n.m!==null)S.pm=n.m;return}_no60()};

/* ---------- folder upload, fast: several files at once; the text is read afterwards, in the background ---------- */
var FUQ9={lock:Promise.resolve(),read:Promise.resolve(),left:0,mods:{}};
/* titles and modules are made one at a time (order stays right, no doubles); only the file sending runs side by side */
function fuLock9(fn){var p=FUQ9.lock.then(fn);FUQ9.lock=p.then(function(){},function(){});return p}
function fuRead9(doc,title){FUQ9.left++;FUQ9.read=FUQ9.read.then(function(){var t;return Promise.race([pdfOf8(doc).then(function(pdf){return indexPdf8(pdf,doc.id)}),new Promise(function(_,no){t=setTimeout(function(){no(new Error("took too long"))},120000)})]).then(function(){clearTimeout(t)},function(){clearTimeout(t);fuSay9("Uploaded, but its text could not be read: "+title)})}).then(function(){FUQ9.left--;if(!FUQ9.left&&!FU9.busy)fuSay9("All text is read. You can close the page.")})}
fuOne9=function(g,it,fac,tally){
 var title=it.title,f=it.f,yy=new Date().getFullYear(),m,les;
 return fuLock9(function(){var gk=g.year.id+"|"+(g.unit?g.unit.id:"")+"|"+fuKey9(g.mod);
  if(!FUQ9.mods[gk])FUQ9.mods[gk]=Promise.resolve(ensM(g.year,g.unit,g.mod)).catch(function(e){delete FUQ9.mods[gk];throw e});
  return FUQ9.mods[gk].then(function(mm){m=mm;var k=fuKey9(title),old=DB.lessons.filter(function(l){return l.module_id===m.id&&fuKey9(l.title)===k})[0];
   return old||dbIns("lessons",{module_id:m.id,title:title,content:{},position:nextPos(sibs("lessons",{module_id:m.id})),status:"published",article_status:"published"})})
 }).then(function(l){les=l;
  var code=bulkSlug9((g.unit?g.unit.name:g.year.name)+"-"+m.name+"-"+title+(fac?"-"+fac:""))+"-"+String(yy).slice(2)+String(yy+1).slice(2);
  var have=(AS8.docs||[]).filter(function(d){return !d.archived&&(d.code===code||(d.module_id===m.id&&fuKey9(d.title)===fuKey9(title)&&(!d.faculty||d.faculty===fac)))})[0];
  if(have){if(!have.sha256)fuRead9(have,title);
   if(have.lesson_id){tally.had++;fuSay9("Already there: "+title);return}
   return cl().from("documents").update({lesson_id:les.id}).eq("id",have.id).select().then(function(r){if(r.error)throw r.error;have.lesson_id=les.id;tally.had++;fuSay9("Already uploaded, now attached to its lesson: "+title)})}
  if(f.size>52428800)throw new Error("too big (50 MB max)");
  var path="f-"+Date.now().toString(36)+Math.random().toString(36).slice(2,8)+".pdf",pages=null;fuSay9("Uploading: "+title);
  return lib8().then(function(L){return f.arrayBuffer().then(function(ab){return L.getDocument({data:new Uint8Array(ab)}).promise})})
   .then(function(pdf){pages=pdf.numPages;return store9.put(path,f,{contentType:"application/pdf"})})
   .then(function(r){if(r.error)throw r.error;return cl().from("documents").insert({code:code,title:title,file_path:path,page_count:pages,module_id:m.id,lesson_id:les.id,unit_id:null,faculty:fac,school_year:yy+"-"+(yy+1)}).select().single()})
   .then(function(r){if(r.error){store9.del([path]);throw r.error}if(AS8.docs)AS8.docs.push(r.data);tally.ok++;fuSay9("OK: "+title+" ("+pages+" pages)");fuRead9(r.data,title)})})};
fuRun9=function(){
 if(FU9.busy||!cl())return;if(!FU9.yr)return toast("Choose the year","flag","#ffd166");
 var plan=fuPlan9();if(!plan.length)return toast("Choose a folder","flag","#ffd166");
 if(!plan.every(function(g){return g.ok}))return toast("Choose the unit for each folder","flag","#ffd166");
 var fac=FU9.fac||null,tally={ok:0,had:0,bad:0},jobs=[],next=0;plan.forEach(function(g){g.items.forEach(function(it){jobs.push([g,it])})});
 FU9.busy=true;FUQ9.mods={};FU9.log=["Starting: "+jobs.length+" PDFs, 4 at a time. Keep this page open."];renderAdmin();
 function one(){if(next>=jobs.length)return Promise.resolve();var j=jobs[next++];return Promise.resolve().then(function(){return fuOne9(j[0],j[1],fac,tally)}).catch(function(e){tally.bad++;fuSay9("Failed: "+j[1].title+" - "+((e&&e.message)||"error"))}).then(one)}
 new Promise(function(res){loadDocs8(function(){res()})}).then(function(){return Promise.all([one(),one(),one(),one()])}).then(function(){FU9.busy=false;FU9.files=[];fuSay9("Done: "+tally.ok+" uploaded, "+tally.had+" already there, "+tally.bad+" failed."+(FUQ9.left?" Still reading the text of "+FUQ9.left+" - leave the page open.":""));loadDocs8()})};
/* one meaning-search pass at a time, instead of a new one for every file */
var _ep71=embedPending9,EP71=null,EP71again=false;embedPending9=function(){if(EP71){EP71again=true;return EP71}EP71=_ep71().then(function(x){EP71=null;if(EP71again){EP71again=false;return embedPending9()}return x},function(e){EP71=null;EP71again=false;throw e});return EP71};

/* ---------- folder upload: try each file again by itself, keep what failed, say why, one button to retry ---------- */
FU9.bad=[];FU9.unread=[];
var FUW9=2000;
function fuWhy9(e){var m=(e&&(e.message||e.error_description||e.name))||String(e||"error");
 if(/NotReadable|NotFound|could not be read|permission/i.test(((e&&e.name)||"")+" "+m))return"your computer would not open this file (if it is in OneDrive, open it once, then retry)";
 if(/failed to fetch|networkerror|load failed/i.test(m))return"the internet connection dropped";
 return m}
var _one72=fuOne9;fuOne9=function(g,it,fac,tally){var n=0;
 function go(){return Promise.resolve().then(function(){return _one72(g,it,fac,tally)}).catch(function(e){if(++n>=3){FU9.bad.push({g:g,it:it,fac:fac,why:fuWhy9(e)});throw new Error(fuWhy9(e))}
  fuSay9("Trying again: "+it.title);return new Promise(function(r){setTimeout(r,FUW9*n)}).then(go)})}
 return go()};
fuRead9=function(doc,title){FUQ9.left++;FUQ9.read=FUQ9.read.then(function(){var t;
  function read(){return Promise.race([pdfOf8(doc).then(function(pdf){return indexPdf8(pdf,doc.id)}),new Promise(function(_,no){t=setTimeout(function(){no(new Error("took too long"))},120000)})]).then(function(){clearTimeout(t)},function(e){clearTimeout(t);throw e})}
  return read().catch(function(){return new Promise(function(r){setTimeout(r,FUW9)}).then(read)}).catch(function(e){FU9.unread.push({doc:doc,title:title,why:fuWhy9(e)});fuSay9("Uploaded, but its text could not be read: "+title)})
 }).then(function(){FUQ9.left--;if(!FUQ9.left&&!FU9.busy)fuSay9(FU9.bad.length||FU9.unread.length?"Finished. Some need a retry, see the list above.":"All text is read. You can close the page.")})};
function fuRetry9(){if(FU9.busy||!cl())return;var bad=FU9.bad,un=FU9.unread;if(!bad.length&&!un.length)return;FU9.bad=[];FU9.unread=[];FU9.busy=true;FUQ9.mods={};
 var tally={ok:0,had:0,bad:0},p=new Promise(function(res){loadDocs8(function(){res()})});FU9.log=[];fuSay9("Retrying "+(bad.length+un.length)+"...");
 bad.forEach(function(j){p=p.then(function(){return fuOne9(j.g,j.it,j.fac,tally)}).catch(function(e){tally.bad++;fuSay9("Failed: "+j.it.title+" - "+fuWhy9(e))})});
 p.then(function(){un.forEach(function(u){fuRead9(u.doc,u.title)});FU9.busy=false;fuSay9("Done: "+tally.ok+" uploaded, "+tally.had+" already there, "+tally.bad+" failed."+(FUQ9.left?" Still reading the text of "+FUQ9.left+" - leave the page open.":""));loadDocs8()},function(e){FU9.busy=false;FU9.bad=bad;FU9.unread=un;fuSay9("Could not retry: "+fuWhy9(e))})}
var _run72=fuRun9;fuRun9=function(){if(!FU9.busy){FU9.bad=[];FU9.unread=[]}return _run72()};
var _card72=folderCard9;folderCard9=function(){var o=_card72(),all=FU9.bad.map(function(j){return[j.it.title,"not uploaded: "+j.why]}).concat(FU9.unread.map(function(u){return[u.title,"uploaded, text not read: "+u.why]}));
 if(!all.length)return o;
 var box='<div style="margin-top:12px;padding:12px;border:1px solid #e0a13a;border-radius:12px"><b>'+all.length+' need a retry</b>'+all.map(function(x){return'<p class="sub" style="margin:4px 0"><b>'+h(x[0])+'</b> \u2014 '+h(x[1])+'</p>'}).join("")+(FU9.busy?'':'<div class="adr" style="margin-top:8px"><div class="btn pri sm" onclick="fuRetry9()">Retry failed ('+all.length+')</div></div>')+'</div>';
 var i=o.lastIndexOf("</div>");return o.slice(0,i)+box+o.slice(i)};

/* ---------- Studio: show which highlights could not be matched, and why ---------- */
var WHY9={},BAD9=null,_la73=locateAny8;
locateAny8=function(pdf,page,text){return _la73(pdf,page,text).then(function(x){if(!x.ok)WHY9[text]=x.why;return x})};
function badLoad9(){if(!cl())return;cl().from("annotations").select("id,page,source_text,anchor,documents(title),questions(stem)").eq("status","review").order("created_at").limit(100).then(function(r){BAD9=(r&&r.data)||[];renderAdmin()},function(){})}
var _cp73=countPend8;countPend8=function(cb){badLoad9();return _cp73(cb)};
var _dt73=docsTab;docsTab=function(){var o=_dt73();if(!BAD9||!BAD9.length||AS8.dbusy)return o;
 var box='<div class="adc ed7"><h3>'+BAD9.length+' highlight'+(BAD9.length===1?'':'s')+' did not work</h3>'+BAD9.map(function(a){var q=((a.questions&&a.questions.stem)||"Question").replace(/\s+/g," ");return '<div style="margin-top:10px;padding:10px;border:1px solid #e0a13a;border-radius:12px"><p class="sub" style="margin:0"><b>'+h(q.length>110?q.slice(0,110)+"\u2026":q)+'</b></p><p class="sub" style="margin:4px 0">'+h((a.documents&&a.documents.title)||"PDF")+', page '+a.page+(a.anchor&&a.anchor!=="correct"?', option '+h(a.anchor):'')+'</p><p class="sub" style="margin:4px 0">Sentence: \u201c'+h(a.source_text)+'\u201d</p>'+(WHY9[a.source_text]?'<p class="sub" style="margin:4px 0">Why: '+h(WHY9[a.source_text])+'</p>':'')+'</div>'}).join("")+'</div>';
 return box+o};

/* ---------- highlights on picture pages: find the line in the text read from the picture ---------- */
var _lc74=locate8;
locate8=function(pdf,pageNo,text){return _lc74(pdf,pageNo,text).then(function(r){if(!r.scan)return r;
 return ocrDoc9(pdf).then(function(o){var pg=o.pages[pageNo],q=nz8(text);if(!pg||!pg.lines.length)return r;
  var big="",map=[];pg.lines.forEach(function(l,i){var n=nz8(l.text);for(var k=0;k<n.length;k++){big+=n.charAt(k);map.push(i)}});
  var at=big.indexOf(q);if(at<0)return{ok:false,why:"The sentence was not found in the picture on page "+pageNo+"."};
  var f=function(v){return Math.round(v*10000)/10000},rects=[],i;for(i=map[at];i<=map[at+q.length-1];i++){var b=pg.lines[i].box;rects.push({x:f(b.x),y:f(b.y),w:f(b.w),h:f(b.h)})}
  return{ok:true,multi:big.indexOf(q,at+1)>-1,rects:rects}})})};

/* ---------- red "needs review" note on flagged questions, team accounts only ---------- */
function revOf9(id){if(!DB.role||!id)return "";var r=DB.questions.filter(function(x){return x.id===id})[0];return (r&&r.extra&&r.extra.review)||""}
function revMark9(){var old=$("rev9");if(old&&old.parentNode)old.parentNode.removeChild(old);
 if(S.v!=="block"||S.done)return;var c=cur();if(!c||!c.d[9]||!c.d[9].cloud)return;var note=revOf9(c.d[9].id);if(!note)return;
 var st=document.querySelector(".stem");if(!st||!st.parentNode)return;var n=document.createElement("div");n.id="rev9";
 n.style.cssText="border:2px solid #d92d20;background:rgba(217,45,32,.08);color:#d92d20;border-radius:12px;padding:12px 14px;margin:0 0 14px;font-size:15px;line-height:1.45";
 n.innerHTML='<b>PS: needs review</b><br>'+h(note);st.parentNode.insertBefore(n,st)}
var _rs75=renderExp;renderExp=function(){_rs75();try{revMark9()}catch(e){}};
var _qt75=qTab;qTab=function(){return _qt75().replace(/(<div class="sr7"><div class="tt" onclick="s7edit\('questions','([^']+)'\)">[\s\S]*?<span>)/g,function(m,a,id){return revOf9(id)?a+'<b style="color:#d92d20">NEEDS REVIEW</b> \u00b7 ':m})};

/* ---------- landing page for signed-out visitors + the small sign in card ----------
   Layout rhythm: white bar, centred hero, moving strip, tabbed visual, arrow cards, dark tiles, device tabs, closing banner */
var LD9={open:false,timer:0};
(function(){var st=document.createElement("style");st.textContent=`
#gate.ld9{display:block;padding:0;overflow-x:hidden;overflow-y:auto;background:#f7f9f7;color:#263a33;scroll-behavior:smooth}#gate.ld9.gone{display:none}
.ld *{box-sizing:border-box}.ld h1,.ld h2,.ld h3,.ld p{margin:0}.ld button{font:inherit;border:0;background:none;cursor:pointer;color:inherit;padding:0}.ld a{color:inherit;text-decoration:none}.ld :focus-visible{outline:3px solid #3d7560;outline-offset:2px}
.ld-w{max-width:1120px;margin:0 auto;padding-left:24px;padding-right:24px}
.ld-top{position:sticky;top:0;z-index:3;background:#fff;border-bottom:1px solid #e5ebe7}.ld-nav{display:flex;align-items:center;gap:28px;height:64px}.ld-logo{font-size:20px;font-weight:800;color:#1f4a3b;letter-spacing:.02em}.ld-links{display:flex;gap:24px;margin-right:auto;font-size:14px}.ld-links a{transition:color .2s}.ld-links a:hover{color:#3d7560}.ld-act{display:flex;gap:8px;align-items:center;margin-left:auto}
.ld .ld-btn,.ld .ld-line,.ld .ld-lang{display:inline-flex;align-items:center;justify-content:center;min-height:40px;padding:0 16px;border-radius:8px;font-size:14px;font-weight:500;transition:background-color .2s,border-color .2s,transform .3s}
.ld .ld-btn{background:#3d7560;color:#fff}.ld .ld-btn:hover{background:#2f5f4d}.ld .ld-line{border:1px solid #d5ded9;background:#fff}.ld .ld-line:hover{border-color:#3d7560}.ld .ld-lang{padding:0 8px;color:#5c6f67}
.ld .ld-big{min-height:48px;padding:0 24px;font-size:16px;font-weight:600}
.ld-hero{position:relative;overflow:hidden;background:#e9eee9;text-align:center}.ld-wave{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.ld-hero .ld-w{position:relative;padding-top:96px;padding-bottom:104px}
.ld h1{font-size:clamp(34px,5vw,52px);line-height:1.2;font-weight:600;color:#1f3d32;max-width:720px;margin:0 auto}.ld .ld-sub{font-size:18px;line-height:1.65;max-width:600px;margin:24px auto 0}.ld .ld-tg{font-size:17px;margin-top:16px;min-height:26px;color:#4d615a}.ld-tw{font-weight:700;color:#2f6650}.ld .ld-hero .ld-btn{margin-top:32px}
.ld-strip{background:#173a2f;color:#cfe0d8;overflow:hidden;white-space:nowrap;padding:28px 0}.ld-run{display:inline-flex;animation:ldRun 32s linear infinite}.ld-run span{font-size:20px;font-weight:500;padding:0 36px}@keyframes ldRun{to{transform:translateX(-50%)}}
.ld-sec{padding-top:96px;padding-bottom:96px;scroll-margin-top:64px}.ld .ld-kick{font-size:13px;font-weight:600;color:#3d7560;margin-bottom:12px}.ld h2{font-size:clamp(28px,4vw,44px);line-height:1.25;font-weight:600;max-width:680px}.ld .ld-text{font-size:17px;line-height:1.8;color:#566a62;margin-top:20px;max-width:640px}
.ld-mid{text-align:center}.ld-mid h2,.ld-mid .ld-text{margin-left:auto;margin-right:auto}
.ld-stage{margin-top:48px;height:360px;border-radius:16px;background:#dfe8e3;display:grid;place-items:center;padding:20px}.ld-pane{display:none;width:100%;max-width:520px;background:#fff;border-radius:14px;padding:24px;text-align:left;box-shadow:0 18px 44px rgba(23,58,47,.12);animation:ldUp .3s ease}.ld-pane.on{display:block}
.ld .ld-meta{font-size:12px;color:#6b7d76;margin-bottom:8px}.ld .ld-stem{font-size:15px;font-weight:600;line-height:1.5;margin-bottom:10px}.ld-opt{display:flex;gap:10px;background:#f3f5f3;border-radius:8px;padding:9px 12px;margin-top:6px;font-size:13px;line-height:1.4}.ld-opt.ok{background:#dcefe5}.ld-opt.no{background:#f7e4e2}.ld-mark{background:#fbe9a6;padding:2px 4px}.ld-bar{height:6px;border-radius:6px;background:#e6ece8;overflow:hidden;margin:6px 0 14px}.ld-bar i{display:block;height:100%;background:#3d7560;width:40%}
.ld-tabs{display:grid;grid-template-columns:repeat(3,1fr);margin-top:32px}.ld .ld-tab{border-top:2px solid #dfe6e2;padding:20px 16px 0;text-align:center;transition:border-color .3s}.ld .ld-tab.on{border-top-color:#2f6650}.ld-tab b{display:block;font-size:18px;font-weight:600;margin-bottom:8px}.ld-tab span{display:block;font-size:14px;line-height:1.7;color:#5c6f67}
.ld-white{background:#fff}.ld-cards{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:48px}.ld .ld-card2{display:flex;align-items:center;justify-content:space-between;gap:16px;text-align:left;border:1px solid #e5ebe7;border-radius:14px;padding:24px;transition:box-shadow .3s,transform .3s}.ld .ld-card2:hover{box-shadow:0 10px 30px rgba(23,58,47,.1);transform:translateY(-2px)}.ld-card2 b{display:block;font-size:19px;font-weight:600}.ld-card2 span{display:block;font-size:14px;color:#5c6f67;margin-top:4px}.ld-card2 i{flex:none;width:36px;height:36px;border-radius:50%;border:1px solid #d5ded9;display:grid;place-items:center;font-style:normal;transition:background-color .2s,color .2s}.ld-card2:hover i{background:#2f6650;color:#fff}
.ld-dark{background:#1d4a3b;color:#fff}.ld-dark .ld-kick{color:#a9cbbc}.ld-bento{display:grid;grid-template-columns:1fr 2fr;gap:16px;margin-top:48px}.ld-tile{border-radius:16px;padding:24px;background:#2a6450;min-height:220px;display:flex;flex-direction:column;justify-content:space-between;gap:24px}.ld-tile.light{background:#f4f7f5;color:#263a33}.ld-tile.wide{grid-column:1/-1;min-height:0}.ld-tile h3{font-size:14px;font-weight:600;margin-bottom:10px}.ld-tile p{font-size:22px;line-height:1.45}.ld-tile .ld-opt{color:#263a33}.ld-tile small{font-size:13px;opacity:.75}
.ld-dev{display:grid;grid-template-columns:1fr 1fr;gap:48px;align-items:center;margin-top:48px}.ld .ld-side{display:block;width:100%;text-align:left;border-left:2px solid #dfe6e2;padding:16px 20px;transition:border-color .3s}.ld .ld-side.on{border-left-color:#2f6650}.ld-side small{display:block;font-size:12px;font-weight:600;color:#3d7560}.ld-side b{font-size:22px;font-weight:600}
.ld-screen{display:none;margin:0 auto;background:#fff;border:8px solid #1f3d32;animation:ldUp .3s ease}.ld-screen.on{display:block}.ld-phone{width:250px;border-radius:36px;padding:24px 14px}.ld-desk{width:100%;border-radius:14px;padding:24px}
.ld-end{background:#1d4a3b;color:#fff;text-align:center;border-radius:24px 24px 0 0;padding:88px 24px}.ld-end h2{margin:0 auto}.ld .ld-end .ld-btn{margin-top:32px;background:#fff;color:#1d4a3b}
.ld-foot{display:flex;justify-content:space-between;flex-wrap:wrap;gap:16px;padding-top:32px;padding-bottom:40px;font-size:13px;color:#5c6f67}
.ld-rev{opacity:0;transform:translateY(24px);transition:opacity .6s ease,transform .6s ease}.ld-rev.in{opacity:1;transform:none}
`+
".ld-m{position:fixed;inset:0;z-index:5;background:rgba(10,25,19,.45);display:none;align-items:center;justify-content:center;padding:16px}.ld-m.on{display:flex}.ld-card{position:relative;width:100%;max-width:340px;background:#f4f6f2;border-radius:16px;padding:32px 24px 20px;text-align:center;box-shadow:0 24px 60px rgba(0,0,0,.2);animation:ldUp .2s ease-out}.ld-card h2{font-size:20px;font-weight:600;margin-bottom:20px}.ld .ld-x{position:absolute;right:4px;top:4px;width:44px;height:44px;font-size:22px;color:#5b6c66}.ld-card .lg56 .btn,.ld-card .lg56 .oin{height:48px;font-size:15px;border-radius:10px}.ld-card .ld-t{font-size:12px;color:#5b6c66;margin-top:16px}.ld .ld-card .ld-t a{text-decoration:underline}"+
`@media(max-width:860px){.ld-links{display:none}.ld-nav{gap:8px}.ld-hero .ld-w{padding-top:56px;padding-bottom:64px}.ld-sec{padding-top:64px;padding-bottom:64px}.ld-tabs,.ld-cards,.ld-bento,.ld-dev{grid-template-columns:1fr}.ld-stage{height:auto;min-height:420px;padding:12px}.ld-tabs{gap:8px}.ld .ld-tab{padding-bottom:8px}.ld-dev{gap:32px}}
@media(max-width:420px){.ld .ld-line{display:none}.ld-w{padding-left:16px;padding-right:16px}}
@media(prefers-reduced-motion:reduce){.ld *{animation:none!important;transition:none!important}.ld-rev{opacity:1;transform:none}}`;
document.head.appendChild(st)})();
function ldHtml9(){var fr=S.set.lang==="fr",T=function(e,f){return fr?f:e};
 var go=function(t,c){return '<button class="'+c+'" onclick="ldOpen9(true)">'+t+'</button>'};
 var opt=function(k,t,c){return '<div class="ld-opt '+(c||"")+'"><b>'+k+'</b><span>'+t+'</span></div>'};
 var stem=T("In reverse mode, the Na+/Ca2+ exchanger:","En mode inverse, l'\u00e9changeur Na+/Ca2+ :");
 var oa=T("Moves 3 Na+ out and 1 Ca2+ in","Fait sortir 3 Na+ et entrer 1 Ca2+"),od=T("Helps sustain the plateau phase","Participe au maintien du plateau");
 var quote='<span class="ld-mark">3 Na\u207a are extruded from the cell and 1 Ca\u00b2\u207a enters</span>';
 var src=T("Cardiac electrophysiology, page 31","\u00c9lectrophysiologie cardiaque, page 31");
 var q='<p class="ld-meta">'+T("Cardiovascular, Physiology","Cardiovasculaire, Physiologie")+'</p><p class="ld-stem">'+stem+'</p>';
 var panes=[q+opt("A",oa)+opt("D",od)+opt("E",T("Delays repolarisation","Retarde la repolarisation")),
  q+opt("A",oa,"ok")+opt("D",od+". "+T("That is the forward mode.","C'est le mode direct."),"no")+'<p class="ld-meta" style="margin-top:16px">'+src+'</p><p style="font-size:14px">'+quote+'</p>',
  '<p class="ld-meta">'+T("Timed test","Examen chronom\u00e9tr\u00e9")+'</p><div class="ld-bar"><i></i></div><p class="ld-stem">'+stem+'</p>'+opt("A",oa)+opt("D",od)];
 var tabs=[[T("Question bank","Banque de questions"),T("The questions your faculty has already asked, sorted by module.","Les questions d\u00e9j\u00e0 pos\u00e9es par votre facult\u00e9, class\u00e9es par module.")],
  [T("Explanations","Explications"),T("Why the right answer is right, with the line from your course.","Pourquoi la bonne r\u00e9ponse est juste, avec la ligne de votre cours.")],
  [T("Timed tests","Examens chronom\u00e9tr\u00e9s"),T("Sit a module the way you will on exam day.","Passez un module comme le jour de l'examen.")]];
 var cards=[[T("Practise by module","R\u00e9viser par module"),T("Work through one module at a time","Avancez module par module")],[T("Take a timed test","Passer un examen chronom\u00e9tr\u00e9"),T("Check you are ready","V\u00e9rifiez que vous \u00eates pr\u00eat")],[T("Read your courses","Lire vos cours"),T("Courses beside their questions","Les cours \u00e0 c\u00f4t\u00e9 des questions")],[T("Second year, Algiers","Deuxi\u00e8me ann\u00e9e, Alger"),T("Where BAMS starts today","Le point de d\u00e9part de BAMS")]];
 var subj=TW.map(function(w){return '<span>'+(fr&&FRD[w[0]]||w[0])+'</span>'}).join(""),run=subj+subj;
 return '<div class="ld">'+
 '<header class="ld-top"><nav class="ld-w ld-nav"><span class="ld-logo">BAMS</span><div class="ld-links"><a href="#" onclick="return ldTo9(\'ld-study\')">'+T("What you get","Le contenu")+'</a><a href="#" onclick="return ldTo9(\'ld-how\')">'+T("How it works","Comment \u00e7a marche")+'</a><a href="#" onclick="return ldTo9(\'ld-any\')">'+T("Devices","Appareils")+'</a></div><div class="ld-act"><button class="ld-lang" onclick="ldLang9(\''+(fr?"en":"fr")+'\')">'+(fr?"EN":"FR")+'</button>'+go(T("Log in","Connexion"),"ld-line")+go(T("Sign up","S\'inscrire"),"ld-btn")+'</div></nav></header>'+
 '<main><section class="ld-hero"><canvas class="ld-wave" aria-hidden="true"></canvas><div class="ld-w"><h1>'+T("Your faculty\'s past exams, explained by your own courses","Les anciens examens de votre facult\u00e9, expliqu\u00e9s par vos cours")+'</h1><p class="ld-sub">'+T("A question bank and courses for medical students, in one place.","Une banque de questions et des cours pour les \u00e9tudiants en m\u00e9decine, au m\u00eame endroit.")+'</p><p class="ld-tg">'+T("Practice questions for","Questions d\'entra\u00eenement pour")+' <span class="ld-tw"></span></p>'+go(T("Get started","Commencer"),"ld-btn ld-big")+'</div></section>'+
 '<div class="ld-strip" aria-hidden="true"><div class="ld-run">'+run+run+'</div></div>'+
 '<section class="ld-w ld-sec ld-mid" id="ld-study"><div class="ld-rev"><p class="ld-kick">'+T("What you get","Le contenu")+'</p><h2>'+T("Answer, understand, then test yourself","R\u00e9pondre, comprendre, puis se tester")+'</h2><p class="ld-text">'+T("Every part is tied to the same courses, so you never have to hunt for where an answer comes from.","Tout est reli\u00e9 aux m\u00eames cours : vous savez toujours d\'o\u00f9 vient une r\u00e9ponse.")+'</p></div>'+
 '<div class="ld-rev"><div class="ld-stage">'+panes.map(function(p,i){return '<div class="ld-pane'+(i===1?" on":"")+'">'+p+'</div>'}).join("")+'</div><div class="ld-tabs">'+tabs.map(function(t,i){return '<button class="ld-tab'+(i===1?" on":"")+'" onclick="ldTab9(\'ld-tab\',\'ld-pane\','+i+')"><b>'+t[0]+'</b><span>'+t[1]+'</span></button>'}).join("")+'</div></div></section>'+
 '<section class="ld-white"><div class="ld-w ld-sec"><div class="ld-rev"><p class="ld-kick">'+T("Start where you are","Commencez o\u00f9 vous en \u00eates")+'</p><h2>'+T("Built around how your year is examined","Con\u00e7u autour des examens de votre ann\u00e9e")+'</h2></div><div class="ld-cards ld-rev">'+cards.map(function(c){return go('<div><b>'+c[0]+'</b><span>'+c[1]+'</span></div><i aria-hidden="true">\u2197</i>',"ld-card2")}).join("")+'</div></div></section>'+
 '<section class="ld-dark" id="ld-how"><div class="ld-w ld-sec"><div class="ld-rev"><p class="ld-kick">'+T("How it works","Comment \u00e7a marche")+'</p><h2>'+T("Three steps for every question","Trois \u00e9tapes pour chaque question")+'</h2></div><div class="ld-bento ld-rev">'+
  '<div class="ld-tile"><div><h3>1. '+T("Answer","R\u00e9pondre")+'</h3><p>'+T("Pick your answers as you would in the exam.","Cochez vos r\u00e9ponses comme \u00e0 l\'examen.")+'</p></div></div>'+
  '<div class="ld-tile light"><div><h3>2. '+T("Understand","Comprendre")+'</h3><p>'+T("See what was right and why yours was not.","Voyez la bonne r\u00e9ponse et pourquoi la v\u00f4tre ne l\'\u00e9tait pas.")+'</p></div><div>'+opt("A",oa,"ok")+opt("D",od,"no")+'</div></div>'+
  '<div class="ld-tile light wide"><div><h3>3. '+T("Check your course","V\u00e9rifier dans le cours")+'</h3><p>'+quote+'</p></div><small>'+src+'</small></div></div></div></section>'+
 '<section class="ld-w ld-sec" id="ld-any"><div class="ld-rev"><p class="ld-kick">'+T("Devices","Appareils")+'</p><h2>'+T("Study wherever you are","R\u00e9visez o\u00f9 que vous soyez")+'</h2><p class="ld-text">'+T("BAMS opens in your browser. There is nothing to install.","BAMS s\'ouvre dans votre navigateur. Rien \u00e0 installer.")+'</p></div><div class="ld-dev ld-rev"><div>'+
  [[T("Phone","T\u00e9l\u00e9phone"),T("In your pocket","Dans votre poche")],[T("Computer","Ordinateur"),T("At your desk","\u00c0 votre bureau")]].map(function(d,i){return '<button class="ld-side'+(i?"":" on")+'" onclick="ldTab9(\'ld-side\',\'ld-screen\','+i+')"><small>'+d[0]+'</small><b>'+d[1]+'</b></button>'}).join("")+
  '</div><div><div class="ld-screen ld-phone on">'+panes[1]+'</div><div class="ld-screen ld-desk">'+panes[0]+'</div></div></div></section>'+
 '<section class="ld-end"><h2>'+T("See what BAMS can do for your next exam","Voyez ce que BAMS apporte \u00e0 votre prochain examen")+'</h2>'+go(T("Get started","Commencer"),"ld-btn ld-big")+'</section></main>'+
 '<footer class="ld-w ld-foot"><span>'+T("BAMS is a study aid, not medical advice","BAMS est une aide \u00e0 la r\u00e9vision, pas un avis m\u00e9dical")+'</span><a href="terms.html" target="_blank" rel="noopener">'+T("Terms and privacy","Conditions et confidentialit\u00e9")+'</a></footer></div>'+
 '<div class="ld ld-m" id="ldm" onclick="if(event.target===this)ldOpen9(false)"><div class="ld-card" id="ldc" role="dialog" aria-modal="true" aria-label="Sign in"></div></div>'}
function ldTab9(tab,pane,i){var g=$("gate");[tab,pane].forEach(function(c){g.querySelectorAll("."+c).forEach(function(e,k){e.classList.toggle("on",k===i)})})}
function ldTo9(id){var e=$(id);if(e)e.scrollIntoView({behavior:"smooth"});return false}
/* each block rises into place the first time it is scrolled to */
function ldReveal9(){var g=$("gate"),els=g.querySelectorAll(".ld-rev");
 if(!window.IntersectionObserver){els.forEach(function(e){e.classList.add("in")});return}
 var io=new IntersectionObserver(function(l){l.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{root:g,threshold:.12});
 els.forEach(function(e){io.observe(e)})}
/* the background dots drift in a slow, shallow swell; still if the device asks for less motion */
function ldWave9(){cancelAnimationFrame(LD9.raf);var g=$("gate"),c=g&&g.querySelector(".ld-wave");if(!c)return;
 var x=c.getContext("2d"),still=matchMedia("(prefers-reduced-motion:reduce)").matches;
 (function draw(t){if(!c.isConnected||g.classList.contains("gone"))return;
  var w=c.clientWidth,h=c.clientHeight,d=Math.min(devicePixelRatio||1,2),s=28;
  if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=Math.round(w*d);c.height=Math.round(h*d)}
  x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,h);x.fillStyle="#4f8a70";var T=still?0:(t||0)/1000;
  for(var j=0;j*s<=h+s;j++)for(var i=0;i*s<=w+s;i++){var p=i*.32+j*.22-T*.7,v=Math.sin(p);
   x.globalAlpha=.3+.14*v;x.beginPath();x.arc(i*s+Math.cos(p)*3,j*s+v*6,1.7,0,6.2832);x.fill()}
  if(!still||!t)LD9.raf=requestAnimationFrame(draw)})(0)}
/* types each subject in turn and lights up its chip */
function ldType9(){clearTimeout(LD9.timer);var w=0,n=0,del=false;
 (function step(){var g=$("gate"),t=g&&g.querySelector(".ld-tw");if(!t||g.classList.contains("gone"))return;
  var words=TW.map(function(x){return S.set.lang==="fr"&&FRD[x[0]]||x[0]}),word=words[w];
  n+=del?-1:1;t.textContent=word.slice(0,n);var wait=del?45:95;
  if(n>=word.length){del=true;wait=1400}else if(del&&n<=0){del=false;w=(w+1)%words.length;wait=250}
  LD9.timer=setTimeout(step,wait)})()}
function ldLang9(l){setLang(l);var g=$("gate");g.innerHTML="";renderGate()}
function ldOpen9(on){LD9.open=on;var m=$("ldm");if(!m)return;m.classList.toggle("on",on);if(on){ldCard9();var b=m.querySelector(".btn");if(b){b.tabIndex=0;b.setAttribute("role","button");b.focus()}}}
function ldCard9(){var c=$("ldc");if(!c)return;var code=AS.L.step==="code";
 c.innerHTML='<button class="ld-x" aria-label="Close" onclick="ldOpen9(false)">\u00d7</button><h2>'+(code?"Check your email":"Sign in or sign up")+'</h2>'+loginForm()+'<p class="ld-t">By continuing you accept the <a href="terms.html" target="_blank" rel="noopener">terms and privacy policy</a>.</p>';setTimeout(mountTs7,0)}
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&LD9.open)ldOpen9(false)});
renderGate=function(){var g=$("gate");if(!g)return;if(!CLOUD.on||CLOUD.user||!AS.gate){g.classList.add("gone");LD9.open=false;return}
 g.classList.remove("gone");g.classList.add("ld9");if(AS.L.msg||AS.L.step==="code")LD9.open=true;
 if(!g.querySelector("#ldm")){g.innerHTML=ldHtml9();ldWave9();ldType9();ldReveal9()}
 var m=$("ldm");m.classList.toggle("on",LD9.open);if(LD9.open)ldCard9()};
if($("gate")&&!$("gate").classList.contains("gone"))renderGate();
