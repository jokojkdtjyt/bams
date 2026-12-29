import re,sys
src=open('base_index.html').read()
js=open('v7.js').read()+'\n'+open('v8.js').read()+'\n'+open('v9.js').read()
css='''

/* ---------- v9 access ---------- */
#hd .hs{display:none!important}
.pill8.w{background:#fff4dc;color:#a36a00}
.hxs{height:30px;border-radius:15px;border:var(--hair) solid var(--line2);background:var(--white);color:var(--med);font:inherit;font-size:13px;padding:0 8px;max-width:130px;cursor:pointer}
.hxc.unl{background:var(--p500);color:#fff;cursor:pointer;gap:5px}.hxc.unl svg{stroke:#fff}
@media (max-width:755px){.hxs{max-width:84px;font-size:12px;padding:0 4px}}
#ov9{position:fixed;inset:0;z-index:450;background:rgba(10,20,30,.5);display:flex;align-items:center;justify-content:center;padding:16px;overflow-y:auto;animation:ov9in .25s}
@keyframes ov9in{from{opacity:0}to{opacity:1}}
.ov9c{background:var(--white);border-radius:20px;max-width:440px;width:100%;padding:24px 22px 18px;box-shadow:0 14px 44px rgba(0,0,0,.28);max-height:92vh;overflow-y:auto;color:var(--text)}
.ov9c{padding:0 0 18px}.ov9c>*:not(.pw9h){margin-left:22px;margin-right:22px}.ov9c>.pw9h{margin:0 0 16px}.ov9c>.pw9s{margin-top:0}
.pw9h{background:linear-gradient(135deg,var(--p500),#12513b);color:#fff;padding:24px 22px 20px;border-radius:20px 20px 0 0;text-align:left}.pw9h h2{color:#fff;font-size:24px;margin:0}.pw9h p{color:rgba(255,255,255,.82);font-size:15px;margin:3px 0 0}.pw9h .ov9i{background:rgba(255,255,255,.18);color:#fff;margin-bottom:14px}
.pw9l{list-style:none;padding:0;margin:0 22px 14px}.pw9l li{display:flex;gap:10px;align-items:flex-start;font-size:15px;line-height:1.35;padding:5px 0;color:var(--med)}.pw9l i{flex:none;width:22px;height:22px;border-radius:50%;background:var(--okbg);color:var(--ok);display:flex;align-items:center;justify-content:center;margin-top:-1px}
.pw9n.soon{background:var(--p100)}.pw9n.soon b{color:var(--p550)}
.pw9st div{display:flex;gap:10px;align-items:center;margin:14px 0 6px;font-size:15px;font-weight:bold}.pw9st i{flex:none;width:24px;height:24px;border-radius:50%;background:var(--p500);color:#fff;font-style:normal;font-size:13px;display:flex;align-items:center;justify-content:center}
.pw9nt{font-size:14px;color:var(--sub);margin:6px 2px}
.pw9p{background:var(--p100);border:0;flex-direction:column;align-items:flex-start;gap:2px}.pw9p b{font-size:30px}
.pw9r{background:var(--bg)}
.pw9tile{border:var(--hair) solid var(--line2);border-radius:14px;padding:12px 14px 6px;margin-bottom:10px;cursor:pointer;transition:border-color .15s,box-shadow .15s}.pw9tile.on{border-color:var(--p500);box-shadow:0 0 0 2px var(--p100)}
.pw9tt{display:flex;justify-content:space-between;align-items:center;gap:8px}.pw9tt b{font-size:17px}.pw9ts{font-size:13px;color:var(--sub);margin:2px 0 6px}
.pw9pill{font-size:12px;font-weight:bold;padding:3px 10px;border-radius:999px;background:var(--p100);color:var(--sub)}.pw9pill.ok{background:var(--okbg);color:var(--ok)}.pw9pill.w{background:#fff4dc;color:#a36a00}.pw9pill.pr{background:var(--p500);color:#fff}
.pw9tile .pw9l{margin:0 0 6px}.pw9tile .pw9l li{font-size:14px;padding:3px 0}.pw9tile .pw9l i{width:18px;height:18px}

.la-h{margin:6px 0 4px}.la-h::after{content:"";display:block;clear:both}
.la-h h3{font-size:1.08em;margin:22px 0 8px;color:var(--p550)}.la-h h4{margin:16px 0 6px}.la-h p{margin:8px 0}.la-h ul,.la-h ol{padding-left:22px;margin:8px 0}.la-h li{margin:5px 0}
.la-h .small{color:var(--sub);font-size:.9em}.la-h .tag9{display:inline-block;padding:2px 9px;border-radius:999px;font-size:.78em;font-weight:700;background:var(--p100);color:var(--p550)}
.la-h .cb{padding:13px 16px;border-left:4px solid #6b9de8;background:#eaf2ff;border-radius:10px;margin:14px 0}.la-h .cb.t{background:#e8f6f3;border-color:#3eaa91}.la-h .cb.a{background:#fff4df;border-color:#e4a63a}.la-h .cb.r{background:#fff0f0;border-color:#d97575}.la-h .cb.p{background:#f3edff;border-color:#9b7bd3}
.la-h .cb ul{margin:6px 0 0}.la-h .cb>:first-child{margin-top:0}.la-h .cb>:last-child{margin-bottom:0}
.la-h table{width:100%;border-collapse:collapse;margin:12px 0;font-size:.94em;display:block;overflow-x:auto}.la-h th,.la-h td{border:1px solid var(--line2);padding:9px 12px;text-align:left;vertical-align:top}.la-h th{background:var(--p100);color:var(--text)}
.la-h .fig{margin:12px 0}.la-h .fig img,.la-h img{max-width:100%;border-radius:10px}.la-h .fig.r{float:right;width:min(40%,330px);margin:4px 0 12px 20px}.la-h figcaption{font-size:.85em;color:var(--sub);margin-top:4px}
@media (max-width:650px){.la-h .fig.r{float:none;width:100%;margin:12px 0}}
.la-map iframe{width:100%;height:min(70vh,600px);border:1px solid var(--line2);border-radius:12px;background:#fff}
.la-lock{border:1.5px dashed var(--line2);border-radius:14px;padding:20px;text-align:center;background:var(--p100);margin:8px 0}.la-lock b{display:block;font-size:1.1em}.la-lock p{color:var(--sub);margin:6px 0 8px}.la-lock ul{list-style:none;padding:0;margin:0 0 14px}.la-lock li{padding:3px 0;color:var(--med)}.la-lock li::before{content:"\\1F512";font-size:.8em;margin-right:8px}
.la-wrap h2:has(.ed9b){display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.ed9b{margin-left:auto;display:inline-flex;gap:6px;flex-wrap:wrap;font-size:13px;font-weight:500;opacity:.45;transition:opacity .15s}
h2:hover .ed9b,.ed9b:focus-within{opacity:1}
.ed9b i,.ed9bar i{font-style:normal;padding:5px 12px;border-radius:999px;background:var(--pri);color:var(--p500);cursor:pointer;white-space:nowrap}
.ed9b i:hover,.ed9bar i:hover{filter:brightness(.95);box-shadow:0 1px 4px rgba(20,40,80,.15)}
.ed9b i.bad{background:#fdecea;color:#c0392b}
.la-info h4{display:flex;align-items:center;justify-content:space-between}
.ed9bar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:10px 0 4px;padding:10px 14px;border-radius:14px;background:var(--bg);font-size:14px}
.ed9bar span{color:var(--sub);margin-right:auto}
.ed9{margin:12px 0 22px;padding:16px;border-radius:16px;background:var(--white);box-shadow:0 1px 2px rgba(20,40,80,.06),0 10px 28px rgba(20,40,80,.12)}
.ed9ti{width:100%;box-sizing:border-box;font:inherit;font-size:22px;font-weight:700;padding:10px 12px;border-radius:12px;border:1.5px solid var(--line);background:var(--bg);margin-bottom:10px}
.ed9tb{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;position:sticky;top:0;background:var(--white);padding:4px 0;z-index:2}
.ed9k{padding:6px 12px;border-radius:10px;background:var(--bg);font-size:14px;cursor:pointer;user-select:none}.ed9k:hover{background:var(--pri);color:var(--p500)}
.ed9c{min-height:140px;padding:14px;border-radius:12px;background:var(--bg);outline:none;border:1.5px solid transparent}.ed9c:focus{border-color:var(--p500);background:var(--white)}
.ed9a{display:flex;gap:10px;margin-top:12px}
.ed9ta{width:100%;box-sizing:border-box;font:inherit;padding:12px;border-radius:12px;border:1.5px solid var(--line);background:var(--bg)}
.loc9{margin:4px 0 14px;padding:14px 16px;border-radius:14px;background:var(--pri)}
.loc9p{font-size:15px;margin-bottom:8px}.loc9p b{color:var(--p500)}
.loc9g{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.loc9g label{margin:0;font-size:13px}
@media (max-width:755px){.loc9g{grid-template-columns:1fr}}
.la-h .fl9{display:flex;flex-direction:column;align-items:center;gap:8px;margin:16px 0}
.la-h .nd9{width:min(100%,560px);padding:12px 16px;text-align:center;border-radius:12px;background:var(--pri);font-weight:600;box-sizing:border-box}
.la-h .nd9.pg9{background:#e6f6ee}.la-h .nd9.gy9{background:var(--bg)}
.la-h .fa9{color:var(--sub);font-size:22px;line-height:1}
.la-h .cs9{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:14px 0;width:100%}
.la-h .pn9{padding:14px 16px;border-radius:14px;background:var(--bg);box-sizing:border-box}.la-h .pn9.pb9{background:var(--pri)}.la-h .pn9.pg9{background:#e6f6ee}
.la-h .bg9{display:inline-block;border-radius:999px;padding:3px 11px;font-size:.8em;font-weight:700;margin:4px 6px 4px 0;background:var(--bg);color:var(--sub)}.la-h .bs9{background:#dcfce7;color:#166534}.la-h .bi9{background:#dbeafe;color:#1d4ed8}.la-h .bd9{background:#fee2e2;color:#b91c1c}
@media (max-width:700px){.la-h .cs9{grid-template-columns:1fr}}
input[type=file]:not([hidden]){display:block;width:100%;box-sizing:border-box;padding:12px;border:1.5px dashed var(--line);border-radius:14px;background:var(--bg);color:var(--sub);font:inherit;font-size:15px;cursor:pointer;transition:border-color .15s,background .15s}
input[type=file]:not([hidden]):hover{border-color:var(--p500);background:var(--pri)}
input[type=file]::file-selector-button{margin-right:14px;padding:9px 20px;border:0;border-radius:999px;background:var(--p500);color:#fff;font:inherit;font-size:15px;font-weight:600;cursor:pointer;transition:filter .15s}
input[type=file]::file-selector-button:hover{filter:brightness(1.08)}
#admin .adb{max-width:980px;padding:22px 18px 60px}
#admin .adc{border-radius:20px;box-shadow:0 1px 2px rgba(20,40,80,.06),0 8px 24px rgba(20,40,80,.07);padding:22px 24px;margin-bottom:18px}
#admin .adc h3{font-size:22px;margin-bottom:14px}
#admin .adt{padding:12px 18px;gap:8px;border-bottom:0;box-shadow:0 1px 0 rgba(20,40,80,.06)}
#admin .adt .pill{padding:9px 18px;border-radius:50px;font-size:16px}
#admin .adt .pill:not(.on):hover{background:var(--bg)}
#admin .sr7{background:var(--bg);border:0;border-radius:16px;padding:14px 16px;margin-bottom:10px;transition:box-shadow .2s,transform .2s,background .2s}
#admin .sr7:hover{background:#fff;box-shadow:0 2px 4px rgba(20,40,80,.06),0 10px 24px rgba(20,40,80,.09);transform:translateY(-1px)}
#admin .sr7 .tt b{font-size:18px;font-weight:600}
#admin .sr7 .acts{gap:4px}
#admin .sr7 .acts .btn.sec.sm{border:0;background:transparent;color:var(--sub);padding:8px 12px;border-radius:50px;font-size:14.5px}
#admin .sr7 .acts .btn.sec.sm:hover{background:rgba(39,119,190,.1);color:var(--p500)}
#admin .sr7 .acts .btn.sec.sm[onclick*="s7edit"]{background:rgba(39,119,190,.1);color:var(--p500);font-weight:600}
#admin .sr7 .acts .btn.sec.sm[style*="--bad"]{background:transparent !important;color:#b9525f !important;border:0 !important;opacity:.8;font-size:13.5px}
#admin .sr7 .acts .btn.sec.sm[style*="--bad"]:hover{background:#fdecee !important;opacity:1}
#admin .sr7 .chip,#admin .sr7 .wb{font-size:12.5px;padding:3px 10px;border-radius:50px}
#admin .btn.sec.sm{border-radius:50px}
#admin .btn.pri.sm{border-radius:50px;padding:10px 18px}
#admin .adg select,#admin .adg input,#admin .oin{background:var(--bg);border:1px solid transparent;border-radius:12px;padding:11px 14px;transition:border-color .15s,background .15s}
#admin .adg select:focus,#admin .adg input:focus,#admin .oin:focus{background:#fff;border-color:var(--p500)}
#admin .adh{height:56px;padding:0 14px}#admin .adh h2{font-size:22px;font-weight:600}
@media (max-width:560px){#admin .adc{padding:16px}#admin .sr7 .acts .btn.sec.sm{padding:7px 10px}}
#pt9{position:fixed;inset:0;z-index:170;background:var(--bg);display:flex;flex-direction:column;padding-top:env(safe-area-inset-top,0px)}#pt9.gone{display:none}
.trm9{font-size:15.5px;line-height:1.55;color:var(--ink)}.trm9 h4{font-size:16px;margin:14px 0 4px}.trm9 p{color:var(--sub)}.lnk9{color:var(--p500);cursor:pointer;font-weight:600}\n.exp9{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;background:#fff7e0;color:#7a5a00;border-radius:16px;padding:12px 16px;margin:12px 20px 0;box-shadow:0 1px 2px rgba(20,40,80,.05)}.exp9 span{font-size:15.5px}\n.pn9{display:flex;align-items:center;gap:14px;flex-wrap:wrap;background:#eaf3ff;border-radius:18px;padding:14px 18px;margin:12px 20px 0;box-shadow:0 1px 2px rgba(20,40,80,.05)}.pn9i{width:42px;height:42px;border-radius:50%;background:#fff;color:var(--p500);display:flex;align-items:center;justify-content:center;flex:none}.pn9i svg{width:22px;height:22px}.pn9t{flex:1;min-width:200px;display:flex;flex-direction:column;gap:2px}.pn9t b{font-size:17px;color:var(--ink)}.pn9t span{font-size:15px;color:var(--sub)}\n.m14-r.m9-on{background:var(--pri)}.m9-empty{display:flex;align-items:center;justify-content:center;min-height:300px}.m9-hint{display:flex;flex-direction:column;align-items:center;text-align:center;gap:8px;padding:20px;color:var(--sub)}.m9-hint svg{width:38px;height:38px;color:var(--p500);opacity:.55;stroke:currentColor;fill:none}.m9-hint b{font-size:22px;color:var(--ink)}.m9-hint span{font-size:17px;max-width:280px;line-height:1.4}@keyframes m9sl{from{opacity:0;transform:translateX(48px)}to{opacity:1;transform:none}}.m9-in{animation:m9sl .38s cubic-bezier(.2,.8,.2,1)}\n.m14-cols.m9-solo{grid-template-columns:1fr}.m9-sub{margin:0 12px 10px;color:var(--sub);font-size:17px}\n.pw9pm{display:flex;gap:8px;align-items:center;margin:10px 0 4px}.pw9pm input{flex:1;min-width:0;background:var(--pri);border:0;border-radius:12px;padding:11px 14px;font:inherit;font-size:16px}.pw9pm i{font-style:normal;color:var(--p550);font-weight:bold;cursor:pointer;padding:6px 8px}.pw9old{color:var(--sub);font-weight:normal;font-size:.8em}.pw9off{font-style:normal;font-size:.7em;background:#e4f6e8;color:#1c7a34;border-radius:8px;padding:2px 7px}.lv9d{display:inline-block;width:9px;height:9px;border-radius:50%;background:#c9ced6;margin-right:8px}.lv9d.on{background:#25b14a;box-shadow:0 0 0 4px rgba(37,177,74,.18)}.pn9a{background:#fff4e0}\n#admin .adg9{display:flex;gap:10px;padding:14px 16px 2px;max-width:1000px;width:100%;box-sizing:border-box;margin:0 auto}#admin .adg9 .cg{position:relative;flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;gap:5px;padding:11px 4px 10px;border-radius:18px;background:var(--pri);color:var(--sub);font-size:15px;cursor:pointer;transition:background .15s,color .15s}#admin .adg9 .cg svg{width:24px;height:24px;fill:none;stroke:currentColor}#admin .adg9 .cg:hover{background:#e3edf8}#admin .adg9 .cg.on{background:var(--p500);color:#fff;font-weight:bold}#admin .adg9 .cg i{position:absolute;top:6px;right:10px;min-width:20px;height:20px;border-radius:10px;background:#e5484d;color:#fff;font-style:normal;font-size:13px;font-weight:bold;display:flex;align-items:center;justify-content:center;padding:0 5px}@media(max-width:520px){#admin .adg9{gap:6px;padding:10px 10px 0}#admin .adg9 .cg{font-size:12px;padding:9px 2px 8px}}\n#pub9{position:fixed;inset:0;z-index:470;background:var(--bg);overflow:auto}.pb9h{display:flex;justify-content:space-between;align-items:center;padding:14px 20px;background:var(--p500);color:#fff;position:sticky;top:0;z-index:2}.pb9h b{font-size:24px}.pb9a{background:#fff;color:var(--p500);border-radius:50px;padding:8px 18px;font-weight:bold;cursor:pointer;font-size:16px}.pb9c{max-width:720px;margin:0 auto;padding:22px 16px 70px}.pb9k{background:#fff;border-radius:22px;padding:22px;box-shadow:0 1px 3px rgba(20,40,80,.06);margin-bottom:16px}.pb9k h2{margin:0 0 6px;font-size:26px}.pb9k h3{margin:0 0 8px;font-size:22px}.pb9t{display:inline-block;font-size:14px;color:var(--p500);background:#eaf3ff;border-radius:50px;padding:4px 12px;margin-bottom:12px}.pb9s{font-size:22px;font-weight:bold;line-height:1.4;margin-bottom:16px}.pb9i{max-width:100%;border-radius:14px;margin-bottom:14px}.pb9o{display:flex;gap:12px;align-items:flex-start;padding:14px 16px;border-radius:16px;background:var(--pri);margin-bottom:10px;cursor:pointer;font-size:18px;line-height:1.35}.pb9o b{width:28px;height:28px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;flex:none;font-size:15px}.pb9o.sel{outline:2px solid var(--p500);background:#eaf3ff}.pb9o.ok{background:#dff5e5}.pb9o.no{background:#fde4e4}.pb9r{font-size:20px;font-weight:bold;margin:14px 0 8px}.pb9r.ok{color:#1c7a34}.pb9r.no{color:#c23b3b}.pb9e{background:var(--pri);border-radius:16px;padding:14px 16px;margin-bottom:10px;font-size:17px;line-height:1.5}.pb9e h4{margin:0 0 6px;font-size:17px}.pb9e p{margin:0 0 6px}.pb9lock{position:relative;margin-top:6px}.pb9bl{filter:blur(6px);user-select:none;pointer-events:none}.pb9ov,.pb9ov2{font-weight:bold;color:var(--p500);text-align:center}.pb9ov{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:19px}.pb9ov2{margin-top:12px}.pb9cta{background:var(--p500);color:#fff}.pb9cta h3{color:#fff}.pb9cta p{opacity:.92;font-size:17px;line-height:1.45}.pb9b{background:var(--p500);color:#fff;text-align:center;border-radius:50px;padding:14px 20px;font-weight:bold;font-size:18px;cursor:pointer}.pb9cta .pb9b{background:#fff;color:var(--p500);margin-top:12px}.pb9b.dis{opacity:.4;pointer-events:none}.pb9l{text-align:center;margin-top:14px;text-decoration:underline;cursor:pointer;font-size:16px}.pb9q{display:flex;justify-content:space-between;align-items:center;cursor:pointer}.pb9q b{display:block;font-size:20px}.pb9q i{font-style:normal;background:var(--p500);color:#fff;border-radius:50px;padding:8px 18px;font-weight:bold}.pb9pg{height:8px;background:var(--pri);border-radius:6px;margin-bottom:16px;overflow:hidden}.pb9pg i{display:block;height:100%;background:var(--p500);border-radius:6px;transition:width .3s}.pb9sc{text-align:center}.pb9n{font-size:76px;font-weight:bold;color:var(--p500);line-height:1}.pb9n small{font-size:32px;color:var(--sub)}.pb9ls{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:6px}.pb9ls span{background:#fff4e0;border-radius:50px;padding:6px 14px;font-size:16px}.pb9m{padding:12px 0;border-top:1px solid var(--line);font-size:17px;line-height:1.45}.pb9tk{background:#fff;border-radius:12px;padding:10px 12px}\n.sr7.pick{cursor:pointer}.sr7.pick.on{outline:2px solid var(--p500)}.hq9{display:flex;gap:12px;align-items:flex-start;padding:12px 14px;border-radius:16px;background:var(--pri);margin-bottom:8px;cursor:pointer;font-size:16px;line-height:1.35}.hq9.on{background:#eaf3ff;outline:2px solid var(--p500)}.hq9 .ck{width:24px;height:24px;border-radius:8px;background:#fff;border:2px solid #c9ced6;flex:none;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:bold}.hq9.on .ck{background:var(--p500);border-color:var(--p500)}.hq9 small{color:var(--sub);font-size:14px}.bar9{height:6px;border-radius:4px;background:#fff;margin:6px 0 4px;overflow:hidden}.bar9 i{display:block;height:100%;background:#e5484d;border-radius:4px}.pk9bar{position:sticky;bottom:12px;display:flex;gap:10px;align-items:center;flex-wrap:wrap;background:#fff;border-radius:20px;padding:12px 16px;box-shadow:0 6px 24px rgba(20,40,80,.18);margin-top:14px}.pk9bar>div:first-child{flex:1;min-width:160px}.pk9bar b{display:block;font-size:17px}.pk9bar small{color:var(--sub);font-size:14px}.pk9bar input{flex:1;min-width:150px;background:var(--pri);border:0;border-radius:12px;padding:11px 14px;font:inherit;font-size:16px}.pill8.bad{background:#fde4e4;color:#b02a2a}\n.pt9h{margin:6px 4px 18px}.pt9h h1{font-size:30px;font-weight:600}.pt9h p{color:var(--sub);font-size:17px;margin-top:4px}
.pt9g{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:14px;margin-bottom:18px}
.pt9s{background:var(--white);border-radius:20px;padding:20px 22px;box-shadow:0 1px 2px rgba(20,40,80,.06),0 8px 24px rgba(20,40,80,.07);display:flex;flex-direction:column;gap:4px}
.pt9s span{font-size:13px;letter-spacing:.07em;text-transform:uppercase;color:var(--p500);font-weight:600}.pt9g.g3{grid-template-columns:repeat(3,1fr)}@media (max-width:700px){.pt9g.g3{grid-template-columns:repeat(2,1fr)}}.pt9s span{line-height:1.3}.pt9s b{font-size:34px;font-weight:600;line-height:1.15}.pt9s small{font-size:14px;color:var(--sub)}
.pt9s.hero{background:linear-gradient(135deg,#1d7a57,#2fa878);color:#fff}.pt9s.hero span,.pt9s.hero small{color:rgba(255,255,255,.85)}
.pt9l{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.pt9l code{flex:1;min-width:200px;background:var(--bg);border-radius:12px;padding:12px 14px;font-size:14.5px;overflow:auto;white-space:nowrap}
.pt9c{display:flex;align-items:center;gap:12px;background:var(--bg);border-radius:16px;padding:14px 16px;margin-bottom:10px}.pt9c .tt{flex:1;min-width:0}.pt9c .tt b{display:block;font-size:16.5px;font-weight:600}.pt9c .tt span{color:var(--sub);font-size:14px}
.pt9c{flex-wrap:wrap}.pt9u{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.pt9u input[type=file]{max-width:230px}.pt9a{font-weight:600;font-size:17px;text-align:right;white-space:nowrap}.pt9a small{display:block;font-weight:400;font-size:12.5px;color:var(--sub)}
.s9{margin:4px 0 14px}.cg9{display:grid;grid-template-columns:repeat(auto-fill,minmax(400px,1fr));gap:16px;align-items:start}
.cd9{background:var(--white);border-radius:16px;padding:16px 18px;box-shadow:0 1px 2px rgba(20,40,80,.06),0 8px 22px rgba(20,40,80,.07)}
.ch9{display:flex;align-items:baseline;gap:10px;margin-bottom:6px}.ch9 b{font-size:19px}.ch9 small{color:var(--sub);font-size:13.5px}
.ln9{padding:12px 0;border-top:1px solid var(--line)}.ln9:first-of-type{border-top:0}
.lt9{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;font-size:14px;color:var(--sub);font-weight:600}.sv9{font-style:normal;font-size:12px;color:var(--ok);background:var(--okbg);border-radius:20px;padding:2px 9px;font-weight:500}
.lr9{display:flex;flex-wrap:wrap;gap:8px}.lr9 select,.lr9 input,.lw9 input{padding:9px 10px;border:1px solid #cfd6e0 !important;border-radius:10px !important;background:#fff !important;font:inherit;font-size:15px;height:40px;box-sizing:border-box}.pp9{display:flex;gap:8px;flex-wrap:nowrap}.pp9 input{width:96px}.lr9 select{min-width:0}
.lw9{display:flex;gap:8px;margin-top:8px}.lw9 label{display:flex;flex-direction:column;font-size:12.5px;color:var(--sub);gap:3px;flex:1}
.lb9{display:flex;align-items:center;gap:14px;margin-top:10px}.la9{font-size:13.5px;color:var(--p500);cursor:pointer}
.ar9{display:grid;grid-template-columns:minmax(150px,1.2fr) 1fr 1fr;gap:14px;align-items:center;padding:12px 4px;border-top:1px solid var(--line)}
.ar9.yr{border-top:0;background:var(--bg);border-radius:12px;padding:12px 14px;margin-bottom:4px}
.ar9.un{margin-top:6px}.ar9.un .an9 b{font-size:18px}
.ar9.md{padding-left:26px}.ar9.md .an9 b{font-weight:500}
.ar9h{margin:14px 4px 2px;font-size:14px;color:var(--sub);text-transform:uppercase;letter-spacing:.06em}
.an9{display:flex;flex-direction:column;gap:2px;min-width:0}.an9 b{font-size:17px}.an9 small{color:var(--sub);font-size:13px}
.ac9{display:grid;grid-template-columns:1fr auto;grid-template-areas:'l e' 'p p';align-items:center;gap:6px 10px}.ac9 .al9{grid-area:l;font-size:14px;color:var(--sub)}.ac9 .pill8{grid-area:p;justify-self:start}
.ae9{grid-area:e;color:var(--p500);font-size:15px;cursor:pointer}.ae9:hover{text-decoration:underline}
.pill8.mut{background:var(--bg);color:var(--sub)}
.fb9{margin:6px 0 10px 26px;box-shadow:0 1px 2px rgba(20,40,80,.06),0 6px 18px rgba(20,40,80,.07);background:var(--white);border-radius:14px;padding:16px}
.pw9sel{display:flex;flex-direction:column;gap:6px;font-size:14px;color:var(--sub);margin-bottom:12px}
.pw9sel select{font:inherit;font-size:16px;color:var(--text);padding:10px 12px;border-radius:12px;border:1px solid var(--line);background:var(--white)}
@media (max-width:755px){.ar9{grid-template-columns:1fr}.ar9.md{padding-left:14px}.fb9{margin-left:0}}
.ln-mod{background:none;box-shadow:none;padding:6px 0 4px;margin-top:26px}
.ln-mh{margin:0 4px 14px}
.ln-t{background:var(--white);border-radius:16px;padding:18px 20px;box-shadow:0 1px 2px rgba(20,40,80,.06),0 8px 22px rgba(20,40,80,.07);transition:transform .18s,box-shadow .18s}
.ln-t{position:relative}.lk9{position:absolute;top:16px;right:16px;color:var(--sub);opacity:.6;display:flex}.lk9 svg{width:18px;height:18px}.ln-t.lkd b{padding-right:26px}.ln-t:hover{background:var(--white);transform:translateY(-3px);box-shadow:0 2px 4px rgba(20,40,80,.08),0 14px 30px rgba(20,40,80,.13)}
.ln-t .ck{background:var(--white)}
.la-mapc{display:flex;align-items:center;gap:16px;padding:18px 20px;border-radius:16px;background:var(--white);box-shadow:0 1px 2px rgba(20,40,80,.06),0 8px 22px rgba(20,40,80,.09);text-decoration:none;color:var(--text);transition:transform .18s,box-shadow .18s}
.la-mapc:hover{transform:translateY(-2px);box-shadow:0 2px 4px rgba(20,40,80,.08),0 14px 30px rgba(20,40,80,.14)}
.la-mapc .mi{width:48px;height:48px;border-radius:14px;background:var(--pri);color:var(--p500);display:flex;align-items:center;justify-content:center;flex:none}
.la-mapc .mi svg{width:26px;height:26px}
.la-mapc .mt{flex:1;text-align:left;align-items:flex-start;display:flex;flex-direction:column;gap:2px}.la-mapc .mt b{font-size:18px}.la-mapc .mt small{color:var(--sub);font-size:15px}
.la-mapc .mg{padding:9px 20px;border-radius:999px;background:var(--p500);color:#fff;font-size:16px}
.la-done{background:none;padding:0;margin-top:22px;border:0;border-radius:0}
.la-done span{display:none}
.la-done{justify-content:flex-end}
.ln-btn+.la-done{margin-top:-46px}
.la-pn{display:flex;justify-content:space-between;gap:16px;margin-top:22px;padding-top:22px;border-top:1px solid var(--line)}
.la-pn div{background:none;padding:0;border-radius:0;max-width:46%}
.la-pn div:hover{background:none}
.la-pn div:hover b{color:var(--p500)}
.la-pn .nx{grid-column:auto;text-align:right;margin-left:auto}
.la-pn small{font-size:14px}
.la-pn b{font-size:17px;font-weight:600}
@media (max-width:755px){.la-pn{display:flex}.la-pn .nx{grid-column:auto}}
.la-lock .ll-i{width:44px;height:44px;border-radius:13px;background:var(--white);color:var(--p550);display:flex;align-items:center;justify-content:center;margin:0 auto 10px}
.bx9{border:var(--hair) solid var(--line2);border-radius:12px;padding:6px 14px 12px;margin-top:10px}

.ov9c.wide{max-width:780px}.ov9c.wide .pw9h{display:flex;gap:14px;align-items:center;padding:18px 24px}.ov9c.wide .pw9h .ov9i{margin:0;flex:none}.ov9c.wide .pw9h h2{font-size:22px}
.pw9g{display:grid;grid-template-columns:1fr 1fr;gap:6px 26px;margin:0 24px!important}.pw9g .pw9s,.pw9g .pw9l{margin-left:0;margin-right:0}.pw9g .btn,.pw9g .pw9f,.pw9g .pw9p,.pw9g .pw9r{width:100%;box-sizing:border-box;margin-left:0;margin-right:0}.pw9g .pw9l li{padding:4px 0}.pw9g .pw9x{margin-left:0;margin-right:0}
@media (max-width:760px){.pw9g{grid-template-columns:1fr}}
.ov9c,.ov9c.wide{scrollbar-width:none}.ov9c::-webkit-scrollbar{display:none}
.ov9c{scrollbar-width:thin;scrollbar-color:transparent transparent}.ov9c:hover{scrollbar-color:rgba(120,140,160,.45) transparent}
.ov9c::-webkit-scrollbar{width:6px}.ov9c::-webkit-scrollbar-track{background:transparent;margin:14px 0}.ov9c::-webkit-scrollbar-thumb{background:transparent;border-radius:6px}.ov9c:hover::-webkit-scrollbar-thumb{background:rgba(120,140,160,.45)}
#ov9{scrollbar-width:none}#ov9::-webkit-scrollbar{display:none}
.ov9c>*:first-child:not(.pw9h){margin-top:24px}
.ov9c>.btn,.ov9c>.pw9f,.ov9c>select,.ov9c>.pw9r,.ov9c>.pw9p{width:calc(100% - 44px);box-sizing:border-box}
.ov9c h2{font-size:22px;margin:0 0 6px}.ov9c .sub{color:var(--sub);font-size:15px;line-height:1.4;margin-bottom:12px}
.ov9i{width:50px;height:50px;border-radius:15px;background:var(--p100);color:var(--p550);display:flex;align-items:center;justify-content:center;margin-bottom:12px}
.ov9l{display:block;font-size:14px;color:var(--sub);margin:12px 0 5px}
.pw9s{display:flex;gap:8px;margin:0 22px 14px}.pw9s div{flex:1;background:var(--p100);border-radius:12px;padding:10px 6px;text-align:center}.pw9s b{display:block;font-size:17px;color:var(--p550)}.pw9s span{font-size:12px;color:var(--sub)}
.pw9p{display:flex;justify-content:space-between;align-items:baseline;padding:12px 14px;border-radius:12px;border:var(--hair) solid var(--line2);margin-bottom:8px}.pw9p span{color:var(--sub);font-size:14px}.pw9p b{font-size:24px;color:var(--p550)}
.pw9r{padding:10px 14px;border-radius:12px;border:var(--hair) solid var(--line2)}.pw9r>span{display:block;color:var(--sub);font-size:13px;margin-bottom:3px}.pw9r div{display:flex;justify-content:space-between;align-items:center;gap:10px}.pw9r code{font-size:17px;letter-spacing:.04em;word-break:break-all;font-family:ui-monospace,Menlo,Consolas,monospace}.pw9r i{font-style:normal;color:var(--p550);font-weight:bold;cursor:pointer;font-size:14px}
.pw9f{width:100%;font:inherit;font-size:14px;color:var(--sub)}
.pw9n{border-radius:12px;padding:12px 14px;margin-bottom:10px;background:var(--p100)}.pw9n b{display:block;font-size:16px}.pw9n span{display:block;font-size:14px;color:var(--sub);margin-top:2px}.pw9n.ok{background:var(--okbg)}.pw9n.ok b{color:var(--ok)}.pw9n.bad{background:var(--badbg)}.pw9n.bad b{color:var(--bad)}
.pw9x{display:flex;justify-content:space-between;margin-top:14px;font-size:14px}.pw9x span{color:var(--sub);cursor:pointer;padding:6px 2px}
.ov9c .btn.dis,.btn.dis{opacity:.5;pointer-events:none}
/* ---------- v8 sources / pdf panel ---------- */
#pdfp{transition:transform .38s cubic-bezier(.3,.7,.2,1);--pw:min(560px,45vw);position:fixed;top:calc(48px + env(safe-area-inset-top,0px));right:0;bottom:0;width:var(--pw);background:var(--bg);border-left:var(--hair) solid var(--line2);z-index:60;display:flex;flex-direction:column;box-shadow:-6px 0 24px rgba(0,0,0,.08)}#pdfp.gone{display:flex;transform:translateX(105%);visibility:hidden;pointer-events:none;transition:transform .38s cubic-bezier(.3,.7,.2,1),visibility 0s .38s}
#main{transition:right .38s cubic-bezier(.3,.7,.2,1)}.stem{white-space:pre-line}
@media (min-width:756px){#left{transition:width .38s cubic-bezier(.3,.7,.2,1),opacity .25s,transform .4s,left .35s,right .35s}#mid{transition:left .38s cubic-bezier(.3,.7,.2,1),right .35s,transform .4s,opacity .35s}body.pdf-open.v-block #left,body.pdf-open #left{width:0;opacity:0;border-right:0;overflow:hidden;pointer-events:none}body.pdf-open #mid{left:0}}
body.pdf-open #main{right:min(560px,45vw)}
.ph8{display:flex;align-items:center;gap:8px;padding:8px 10px;background:var(--white);border-bottom:var(--hair) solid var(--line);flex-wrap:wrap}
.t8{flex:1;min-width:140px}.t8 b{display:block;font-size:16px;line-height:1.2}.t8 span{color:var(--sub);font-size:13px}
.c8{display:flex;align-items:center;gap:4px}.pb8{min-width:34px;height:34px;border-radius:9px;border:var(--hair) solid var(--line2);display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:20px;color:var(--sub);background:var(--white);user-select:none}.pb8:hover{background:var(--p100)}.pb8.x8{color:var(--text)}
.pn8{font-size:13px;color:var(--sub);min-width:52px;text-align:center}
#pb8{flex:1;overflow:auto;padding:10px;background:#e9ecef;-webkit-overflow-scrolling:touch}
.pg8{position:relative;background:#fff;margin:0 auto 10px;box-shadow:0 1px 4px rgba(0,0,0,.18)}
.hl8{position:absolute;background:rgba(255,214,0,.48);mix-blend-mode:multiply;border-radius:2px;pointer-events:none}
.ms8{padding:30px 16px;text-align:center;color:var(--sub)}.er8{color:var(--bad)}
.note8{background:#fff7d6;color:#6b5800;font-size:13px;padding:8px 12px;border-bottom:var(--hair) solid #eadf9f}
.src8 .s8l{display:flex;flex-direction:column;gap:8px}
.s8c{display:flex;flex-wrap:wrap;align-items:center;gap:4px 8px;padding:10px 12px;border:var(--hair) solid var(--line2);border-radius:12px;cursor:pointer;background:var(--white)}.s8c:hover{background:var(--p100)}
.s8c b{font-size:15px}.s8a{font-size:12px;background:var(--okbg);color:var(--ok);padding:2px 8px;border-radius:20px}.s8p,.s8r{font-size:13px;color:var(--sub)}.s8o{margin-left:auto;color:var(--p550);font-size:14px}
.sr7.l8{flex-wrap:wrap;row-gap:10px}.sr7.l8 .tt{flex:1 1 100%}.sr7.l8 .acts{flex-wrap:wrap;gap:8px;align-items:center}
.nd8t,#nd8{font-family:inherit}
#nd8{position:fixed;left:calc(44px + 24px);bottom:24px;max-width:380px;background:var(--white);border:var(--hair) solid var(--line2);border-left:4px solid var(--p500);border-radius:14px;box-shadow:0 8px 30px rgba(0,0,0,.14);padding:14px 16px;z-index:90;transform:translateY(20px);opacity:0;transition:transform .3s ease,opacity .3s ease}#nd8.on{transform:none;opacity:1}
.nd8t b{display:block;font-size:16px;margin-bottom:3px}.nd8t span{color:var(--sub);font-size:14px;line-height:1.35}.nd8b{display:flex;gap:10px;align-items:center;margin-top:12px}
.nd8p{background:var(--p550);color:#fff;padding:8px 14px;border-radius:20px;font-size:14px;cursor:pointer;font-weight:bold}.nd8s{color:var(--sub);font-size:14px;cursor:pointer;padding:8px 6px}
@media (max-width:755px){#nd8{left:12px;right:12px;bottom:12px;max-width:none}}
.pill8{font-size:12.5px;padding:3px 9px;border-radius:20px;background:#eef0f3;color:var(--sub);white-space:nowrap}.pill8.ok{background:var(--okbg);color:var(--ok)}
.s8i{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
.s8b{display:inline-flex;align-items:center;font-size:13.5px;line-height:1.2;padding:7px 12px;border-radius:20px;background:var(--p100);color:var(--p550);cursor:pointer;border:var(--hair) solid var(--p500);font-weight:bold}.s8b:hover{background:var(--p500);color:#fff}.s8b.rv{background:#fff7d6;color:#6b5800;border-color:#eadf9f}.s8a2{font-size:12px;color:var(--sub);align-self:center}
@media (max-width:755px){#pdfp{top:0;left:0;width:auto;z-index:130;border:0;padding-top:env(safe-area-inset-top,0px)}body.pdf-open #main{right:0}}

/* ---------- v7 studio ---------- */
.sr7{display:flex;align-items:center;gap:10px;padding:12px 2px;border-bottom:var(--hair) solid var(--line)}.sr7:last-child{border:0}
.sr7 .tt{flex:1;min-width:0;cursor:pointer}.sr7 .tt b{display:block;font-size:17px}.sr7 .tt span{color:var(--sub);font-size:14px}
.sr7 .acts{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end;align-items:center}
.ib7{width:36px;height:36px;border-radius:10px;border:var(--hair) solid var(--line2);background:var(--white);display:flex;align-items:center;justify-content:center;cursor:pointer;color:var(--sub);font-size:17px}.ib7:hover{background:var(--p100)}
.crumb7{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:12px;color:var(--sub);font-size:15px}.crumb7 a{color:var(--p550);cursor:pointer}
.ed7 label{display:block;font-size:14px;color:var(--sub);margin:14px 0 4px}
.ed7 input,.ed7 select,.ed7 textarea{width:100%;border:var(--hair) solid var(--line2);background:var(--bg);color:var(--text);border-radius:10px;padding:10px 12px;font:16px var(--font);outline:0}
.ed7 .orow input{flex:1}.ed7 textarea{resize:vertical}
.ic7{display:flex;gap:8px;flex-wrap:wrap}.ip7{width:44px;height:44px;border-radius:12px;border:var(--hair) solid var(--line2);display:flex;align-items:center;justify-content:center;cursor:pointer;color:var(--sub);background:var(--white)}
.ip7 svg{width:22px;height:22px}.ip7.on{border-color:var(--p500);color:var(--p500);background:var(--p100)}
.adg label:has(select[onchange*="dest.fac"]){display:none}
#gate{position:fixed;inset:0;z-index:400;background:var(--bg);display:flex;align-items:center;justify-content:center;padding:20px;overflow:auto}#gate.gone{display:none}
.gate-c{background:var(--white);border-radius:18px;box-shadow:0 8px 30px rgba(0,0,0,.12);padding:28px;width:100%;max-width:400px}.gate-c h1{font-size:26px;margin:6px 0 6px}
.gate-logo{font-size:28px;font-weight:bold;color:var(--p500);letter-spacing:.5px}

/* ---------- theme: study-plan look (green on soft white, Inter) ---------- */
:root{--c:#1d7a57;--c2:#e7f4ee;--p100:#e7f4ee;--p500:#1d7a57;--p550:#16654a;--text:#15202b;--med:#2a3947;--sub:#5f6e7c;--sub2:#7b8894;--bg:#f8fafb;--pri:#eef2f4;--line:#e3e8ec;--bar:#e6ebef;--rail:#8794a0;--font:"Inter","PT Sans",system-ui,-apple-system,"Segoe UI",Helvetica,Arial,sans-serif}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--c:#3fbf8a;--p500:#2f9d71;--p550:#5fd0a2;--p100:#13271f;--bg:#14181b;--white:#1c2226;--pri:#262e33;--line:#2f383e;--bar:#2f383e}}
:root[data-theme="dark"]{--c:#3fbf8a;--p500:#2f9d71;--p550:#5fd0a2;--p100:#13271f;--bg:#14181b;--white:#1c2226;--pri:#262e33;--line:#2f383e;--bar:#2f383e}
body{font-family:var(--font);color:var(--text)}
h1,h2,h3,.gate-c h1{font-weight:800;letter-spacing:-.02em}
.pw9h{background:linear-gradient(135deg,#1d7a57,#12513b)}
.adi9{max-width:960px;margin:0 auto;padding:10px 18px 0;color:var(--sub);font-size:14px}
.cp9{display:flex;gap:12px;align-items:flex-start;justify-content:space-between;background:var(--p100);border:var(--hair) solid var(--line);border-left:4px solid var(--p500);border-radius:14px;padding:12px 14px;margin:0 0 12px}.cp9 b{display:block;font-size:16px;color:var(--p550)}.cp9 span{display:block;font-size:14px;color:var(--med);margin-top:2px}.cp9 i{font-style:normal;font-size:22px;line-height:1;color:var(--sub);cursor:pointer;padding:0 4px}
mark.hl9{background:#ffe58a;color:inherit;border-radius:3px;padding:0 1px;cursor:pointer}@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) mark.hl9{background:rgba(255,214,102,.34)}}:root[data-theme="dark"] mark.hl9{background:rgba(255,214,102,.34)}mark.hl9.pulse9{outline:3px solid var(--p500)}
.hlbar9{position:fixed;z-index:480;display:none;gap:2px;background:var(--text);color:var(--bg);border-radius:12px;padding:5px;box-shadow:0 8px 24px rgba(0,0,0,.25)}.hlbar9 span{padding:8px 12px;border-radius:8px;font-weight:600;font-size:14px;cursor:pointer;white-space:nowrap}.hlbar9 span:hover{background:rgba(255,255,255,.14)}
.hll9{max-height:55vh;overflow:auto}.hli9{padding:10px 12px;border-radius:12px;background:var(--pri);margin-bottom:8px;cursor:pointer}.hli9 b{display:block;font-weight:600;font-size:15px}.hli9 span{display:block;color:var(--sub);font-size:14px;margin-top:4px}
@media (max-width:560px){.sr7{flex-wrap:wrap}.sr7 .acts{width:100%;justify-content:flex-start}}
'''
cfg='<script type="application/json" id="cfg">{"supabaseUrl":"https://eyrsbpoohooaxnylnizu.supabase.co","supabaseKey":"sb_publishable_77k6m8kE5kPDz7nNql0-bA_bzeZC6Ty"}</script>'
src=src.replace('#2777be','#1d7a57').replace('rgba(39,119,190','rgba(29,122,87').replace('#236cad','#16654a').replace('#2f8bd8','#2fa878').replace('#1b5a96','#12513b').replace('rgba(27,90,150','rgba(18,81,59').replace('#eaf3ff','#e7f4ee').replace('#5db2ff','#58d6a0').replace('#8a6bff','#7fd8c0').replace('#27d6a2','#2fa878').replace('#7dd3fc','#9ee6c8').replace('#1f6fb5','#1d7a57').replace('#3f93da','#2fa878').replace('#ebf4fd','#e7f4ee').replace('family=PT+Sans:','family=Inter:wght@400;500;600;700;800&family=PT+Sans:')
src=re.sub(r'<script type="application/json" id="cfg">.*?</script>',cfg,src,count=1)
assert src.count('</style>\n</head>')==1
src=src.replace('</style>\n</head>',css+'</style>\n</head>')
assert src.count('<div id="admin" class="gone"></div>')==1
src=src.replace('<div id="admin" class="gone"></div>','<div id="admin" class="gone"></div><div id="gate" class="gone"></div>')
tail='start();\n</script>\n</body>'
assert src.rstrip().endswith('start();\n</script>\n</body>\n</html>')
i=src.rindex('start();\n</script>')
src=src[:i]+js+'\n'+src[i:]
# the built-in example questions and lessons must not ship in the public page
src,n1=re.subn(r'\nvar Q=\[\n.*?\n\];\n',lambda m:'\nvar Q=[[],[],[],[]];\n',src,count=1,flags=re.S)
src,n2=re.subn(r'(?m)^add\(\d,\d,.*\n','',src)
src,n3=re.subn(r'\nvar LES=\{\n.*?\n\};\n',lambda m:'\nvar LES={};\n',src,count=1,flags=re.S)
assert (n1,n2,n3)==(1,22,1),(n1,n2,n3)
a="function dailyCard(){var p=dailyPair(),d=Q[p[0]][p[1]],"
assert src.count(a)==2
src=src.replace(a,"function dailyCard(){var p=dailyPair(),d=p&&Q[p[0]]&&Q[p[0]][p[1]];if(!d)return '';var ")
src=src.replace('[dailyPair()]','[dailyPair()].filter(Boolean)')
open('BAMS_v8.html','w').write(src)
print(len(src))
