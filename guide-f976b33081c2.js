export function createGuide(root,dialog){const ua=navigator.userAgent,iphone=/iPhone|iPad|iPod/i.test(ua)||/Macintosh/.test(ua)&&navigator.maxTouchPoints>1,wechat=/MicroMessenger/i.test(ua),reduced=matchMedia("(prefers-reduced-motion: reduce)"),icon=(path,n=20)=>`<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9" aria-hidden="true"><path d="${path}"/></svg>`,play=icon("M7 4.5v15l12-7.5Z",18),pause=icon("M8 5v14M16 5v14",18),replay=icon("M3 4v6h6M3.4 10a9 9 0 1 1 .9 6");root.innerHTML=`<style>:host{display:block;color:#163b2e;background:white;font:14px/1.5 system-ui,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;text-align:left;-webkit-text-size-adjust:100%;--accent:#175d46}
*{box-sizing:border-box}
section{display:grid;grid-template-rows:auto auto minmax(196px,1fr) 23px auto auto;height:min(700px,calc(100vh - 32px));height:min(700px,calc(100dvh - 32px - env(safe-area-inset-bottom) - env(safe-area-inset-top)));min-height:457px;padding:13px 16px 16px}
h2,h3,p{margin:0}
h2{font-size:18px;font-weight:730;letter-spacing:.025em}
button{display:inline-flex;align-items:center;justify-content:center;gap:6px;font:inherit;font-size:14px;font-weight:600;color:var(--accent);cursor:pointer;background:#eff5f1;appearance:none;border:0;border-radius:11px;padding:0;line-height:1.2;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
button:active{filter:brightness(.94)}
button:disabled{color:#96aba2;cursor:default}
button:focus-visible{outline:2px solid #247858;outline-offset:2px}
header,.caption>div{display:flex;align-items:center;justify-content:space-between;gap:6px}
#close{width:34px;height:34px;color:#425e53;border-radius:50%;background:#eff4f1}
nav{margin:11px 0 12px;display:grid;grid-template-columns:.95fr 1fr 1.17fr;background:#edf3ef;border-radius:11px;padding:3px;gap:3px}
nav button{font-size:13px;min-height:33px;white-space:nowrap;background:transparent;color:#50685f;border-radius:8px}
nav button[aria-pressed=true]{background:var(--accent);color:white;box-shadow:0 2px 4px #12362919}
.stage{position:relative;border-radius:15px;background:radial-gradient(#46795c1f .85px,transparent 1px) 50% 50%/14px 14px,radial-gradient(ellipse at 50% 38%,#f9fcf5 12%,#e3f1e9 96%);overflow:hidden;min-height:0}
.scene{position:absolute;top:2%;height:96%;left:0;width:100%;filter:drop-shadow(1px 5px 5px #173e2d25);user-select:none}
#finger{filter:drop-shadow(0 2px 2px #263d3130)}
.progress{display:flex;gap:5px;align-items:stretch}
.progress button{flex:1;position:relative;background:transparent}
.progress button:before,.progress i{content:"";position:absolute;top:calc(50% - 2px);left:0;width:100%;height:4px;border-radius:4px;background:#dce8e0}
.progress i{transform-origin:left center;background:var(--accent)}
.progress button[aria-current=step]:before{background:#a7cfb9}
.caption{min-height:87px;padding-top:2px}
h3{font-size:17px;line-height:1.35;font-weight:720;color:#142f26}
#count{flex:none;font-variant-numeric:tabular-nums;font-size:12px;color:#34725b;font-weight:650}
p{font-size:14px;line-height:1.55;color:#536a60;margin:5px 0 0;overflow-wrap:anywhere}
.controls{display:grid;grid-template-columns:44px 1fr 44px 44px;gap:8px;margin-top:9px}
.controls button{min-height:42px}
#toggle{background:var(--accent);color:white;letter-spacing:.04em}
#toggle svg{stroke-width:2.4px}
@media(max-width:354px),(max-height:620px){section{padding:9px 12px 12px;height:calc(100vh - 20px);height:min(665px,calc(100dvh - 20px - env(safe-area-inset-bottom) - env(safe-area-inset-top)))}nav{margin:6px 0 8px}h3{font-size:15px}p,nav button{font-size:13px}.caption{min-height:80px}.controls{grid-template-columns:39px 1fr 39px 39px;gap:6px;margin-top:4px}.controls button{min-height:39px}}
@media(min-width:535px) and (max-height:510px){section{height:min(437px,calc(100vh - 24px));height:min(437px,calc(100dvh - 24px));min-height:275px;padding:10px 13px;grid-template-columns:40% 1fr;column-gap:14px;grid-template-rows:auto auto 28px 1fr auto}.stage{grid-column:1;grid-row:1/6}nav{margin:9px 0 1px}.caption{margin:auto 0}.controls{margin-top:6px}h3{font-size:15px}p{font-size:13px}}</style>
  <section>
    <header><h2 id="guideTitle">\u6DFB\u52A0\u5230\u4E3B\u5C4F\u5E55</h2><button id="close" aria-label="\u5173\u95ED\u6F14\u793A" title="\u5173\u95ED\u6F14\u793A">${icon("m6 6 12 12M6 18 18 6",18)}</button></header>
    <nav aria-label="\u9009\u62E9\u6F14\u793A\u65B9\u5F0F"><button data-mode="android">\u5B89\u5353</button><button data-mode="ios">iPhone</button><button data-mode="wx">\u5FAE\u4FE1\u5185\u6253\u5F00</button></nav>
    <div class="stage">
      <svg class="scene" viewBox="0 0 300 432" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="edge" x2="1" y2="1"><stop stop-color="#4f655e"/><stop offset=".32" stop-color="#11231e"/><stop offset="1" stop-color="#273d36"/></linearGradient>
          <linearGradient id="wall" x2=".35" y2="1"><stop stop-color="#376a60"/><stop offset=".54" stop-color="#88bd98"/><stop offset="1" stop-color="#184b43"/></linearGradient>
          <linearGradient id="hill" x2=".2" y2="1"><stop stop-color="#cade9a"/><stop offset="1" stop-color="#578e65"/></linearGradient>
          <linearGradient id="top"><stop stop-color="#123d2f"/><stop offset="1" stop-color="#22664a"/></linearGradient>
          <clipPath id="display"><rect x="21" y="13" width="258" height="406" rx="27"/></clipPath>
          <clipPath id="tile"><rect width="48" height="48" rx="12"/></clipPath>
        </defs>
        <rect x="12" y="89" width="4" height="46" rx="2" fill="#687572"/><rect x="284" y="103" width="4" height="57" rx="2" fill="#687572"/>
        <rect x="14" y="6" width="272" height="420" rx="34" fill="url(#edge)" stroke="#536c62" stroke-width="1.3"/>
        <rect x="17" y="9" width="266" height="414" rx="31" fill="#0b1713"/>
        <g clip-path="url(#display)" id="screen"></g>
        <g id="pointer" pointer-events="none">
          <circle r="17" fill="#f4ad21" opacity=".25"/><circle r="13" fill="none" stroke="#d68408" stroke-width="2.3"/>
          <circle id="ripple" r="13" fill="none" stroke="#e59710" stroke-width="2"/>
          <g id="finger" stroke="#174c3e" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">
            <path d="M-6 41c-7-4-10-11-15-17-3-5 1-9 6-6l8 6V3a4.2 4.2 0 0 1 8 0v13c0-6 8-6 8 0v2c0-5 8-5 8 1v2c0-4 7-4 7 1v7c0 6-4 9-5 13v4H-6Z" fill="#fff" transform="translate(3 0)"/>
            <path d="M4 14v7m8-5v6m8-4v5" stroke-width="1.5"/>
          </g>
        </g>
      </svg>
    </div>
    <div class="progress" aria-label="\u6B65\u9AA4\u5BFC\u822A"></div>
    <div class="caption" aria-live="polite" aria-atomic="true">
      <div><h3></h3><span id="count"></span></div><p></p>
    </div>
    <div class="controls">
      <button id="prev" title="\u4E0A\u4E00\u6B65" aria-label="\u4E0A\u4E00\u6B65">${icon("m15 5-7 7 7 7")}</button>
      <button id="toggle"></button>
      <button id="next" title="\u4E0B\u4E00\u6B65" aria-label="\u4E0B\u4E00\u6B65">${icon("m9 5 7 7-7 7")}</button>
      <button id="restart" title="\u4ECE\u5934\u64AD\u653E" aria-label="\u4ECE\u5934\u64AD\u653E">${replay}</button>
    </div>
  </section>`;const el=s=>root.querySelector(s),screen=el("#screen"),point=el("#pointer"),finger=el("#finger"),ripple=el("#ripple"),modes=[...root.querySelectorAll("[data-mode]")],appName="\u56DB\u5B63\u6325\u7FBD",urlText="nianxiao-hh.github.io/sjhy/",ink="#19342b",muted="#5b6f66",green="#1a6049",blue="#1469d6",paper="#fff",mint="#e5f3e9",rect=(x,y,w,h,c=paper,r=0,stroke="none")=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${stroke}"/>`,circle=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`,label=(x,y,s,size=13,color=ink,weight=500,anchor="start")=>`<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${color}" text-anchor="${anchor}">${s}</text>`,center=(x,y,s,size,color,weight)=>label(x,y,s,size,color,weight,"middle"),line=(d,c=ink,w=1.7)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,tile=(x,y,n=42)=>`<g transform="translate(${x} ${y}) scale(${n/48})" clip-path="url(#tile)"><image href="./sjhy-07-192.png" width="48" height="48"/></g>`,dots=(x,y,horizontal=!1)=>[-5,0,5].map(i=>circle(x+(horizontal?i:0),y+(horizontal?0:i),1.7,ink)).join(""),share=(x,y,color=blue)=>`<g transform="translate(${x} ${y})">${line("M-4-3H-8V10H8V-3H4M0 3V-11M-4-7L0-11L4-7",color,2)}</g>`,plus=(x,y,c=green)=>`<g transform="translate(${x} ${y})">${rect(-9,-9,18,18,"none",4,c)}${line("M0-5V5M-5 0H5",c)}</g>`,darken=()=>rect(21,13,258,406,"#0a1b1666"),logoHeader=()=>rect(21,0,258,44,"url(#top)")+center(150,20,appName,15,paper,750)+center(150,34,"F O U R   S E A S O N S   B A D M I N T O N",7,"#dbece2"),status=(c=ink)=>center(54,31,"9:41",11,c,700)+rect(121,19,58,13,"#0b1713",8)+[0,1,2,3].map(i=>rect(211+3.6*i,29-2*i,2.4,2+2*i,c,1)).join("")+line("M229 25q5-5 10 0M231 27q3-3 6 0M234 30h.1",c,1.6)+rect(245,23,15,8,"none",2,c)+rect(247,25,10,4,c,1)+rect(261,25,1.5,4,c,1),page=y=>`<g transform="translate(0 ${y})">
    ${rect(21,0,258,412,"#f2f6f1")}${logoHeader()}
    ${rect(30,51,24,22,"#f6fbf7",6,"#d2e2d8")}${line("M43 55H37V69H46V64M43 59H49M46 56V62M40 66H42",green,1.25)}
    ${rect(179,50,91,24,paper,7,"#dfe9e0")}${circle(189,62,3,"#40a174")}${label(196,66,"\u8BBF\u5BA2",11,green,650)}${rect(227,53,39,18,"#edf5ef",5)}${center(247,66,"\u767B\u5F55",11,green)}
    ${rect(29,81,242,120,paper,10,"#dce7de")}${label(39,101,"\u6536\u8D39\u89C4\u5219",14,ink,700)}${rect(205,88,56,18,mint,5)}${center(233,101,"\u7A7A\u8C03\u8D39 \u2304",10,green)}
    ${label(39,127,"18:00",11,muted)}${rect(123,110,54,22,"#f5faf6",6,"#dbebe0")}${center(150,125,"21:00",12,green,700)}${label(205,127,"\u6B21\u65E505:00",11,muted)}
    ${rect(39,136,222,4,"#90bdab",2)}${rect(39,136,111,4,green,2)}${circle(150,138,6,green)}${circle(150,138,3.6,paper)}
    ${[0,1].map(i=>{const x=38+114*i;return rect(x,149,109,44,"#eff6f0",6)+label(x+7,164,i?"21:00\u2013\u6B21\u65E505:00":"18:00\u201321:00",11,green,600)+rect(x+7,169,36,19,paper,4)+center(x+25,183,i?"20":"30",12,ink,600)+label(x+50,183,"\u5143/\u65F6",11,muted)}).join("")}
    ${rect(29,209,242,174,paper,10,"#dce7de")}${label(39,231,"\u573A\u5730\u4FE1\u606F",14,ink,700)}
    ${label(39,254,"\u65E5\u671F",11,muted)}${rect(70,238,138,23,"#f6faf6",5,"#dce6dd")}${label(80,254,new Date().toLocaleDateString("zh-CN"),11,ink)}${rect(217,238,44,23,mint,6)}${center(239,254,"\u4ECA\u5929",11,green,600)}
    ${rect(39,269,222,69,paper,6,"#dce7de")}${label(47,286,"\u652F\u6301\u6587\u672C\u8F6C\u573A\u5730\u65F6\u95F4\uFF08\u6BCF\u884C\u4E00\u7247\u573A\u5730\uFF09",10.5,muted)}
    ${label(47,303,"\u793A\u4F8B\u8F93\u5165\uFF1A",11,muted)}${label(47,320,"7:50\u201311\u30002\u53F7\u573A",11,muted)}
    ${rect(39,345,48,24,green,6)}${center(63,361,"\u89E3\u6790",12,paper,600)}${rect(94,345,48,24,mint,6)}${center(118,361,"\u6E05\u7A7A",12,green,600)}
  </g>`,bar=()=>rect(101,408,98,4,"#19342bbb",2),browser=(ios,wx=!1)=>wx?rect(21,13,258,406,"#f7f7f7")+status()+line("m36 52 12 12M48 52 36 64")+center(150,62,appName,14,ink,600)+dots(255,58,!0)+page(78)+bar():ios?rect(21,13,258,406,paper)+status()+page(38)+rect(21,337,258,82,"#f6f7fafa")+rect(32,344,236,28,paper,12,"#d4ddd8")+label(41,362,"aA",13,ink,650)+center(147,362,"nianxiao-hh.github.io",12,ink,550)+line("M254 356a6 6 0 1 0 0 5m0-9v5h-5",ink,1.4)+line("m51 380-7 7 7 7m42-14 7 7-7 7",blue,2)+share(150,387)+line("M193 380l8 2 8-2v13l-8 2-8-2zM201 382v13",blue)+rect(241,378,13,13,"none",3,blue)+rect(245,382,13,13,paper,3,blue)+bar():rect(21,13,258,406,paper)+page(80)+status()+line("m31 56 7-7 7 7v9H31zM37 65v-6h3v6",ink)+rect(51,43,169,30,"#ecf1f5",15)+line("M60 55h10M60 61h10M63 53v4m4 2v4",muted,1.5)+label(77,62,"nianxiao-hh.github.io",12,ink)+rect(226,50,16,16,"none",4,ink)+center(234,62,"1",11,ink,600)+dots(260,58)+bar(),wxMenu=ios=>darken()+`<g id="sheet">${rect(21,220,258,215,"#f7f7f7",16)}${rect(132,228,36,4,"#cbd4d0",2)}${center(150,253,"\u56DB\u5B63\u6325\u7FBD",15,ink,600)}
    ${[["\u590D\u5236\u94FE\u63A5",55],["\u5728\u6D4F\u89C8\u5668\u6253\u5F00",151],["\u6536\u85CF",242]].map(([name,x],i)=>rect(x-23,274,46,46,i===1?mint:paper,13,i===1?"#419673":"#eceff0")+center(x,340,name,12,i===1?green:muted,600)).join("")}
    ${line("M54 289l3-3a6 6 0 0 1 9 9l-5 5M55 305l-3 3a6 6 0 0 1-9-9l5-5M50 302l10-10",muted,2)}
    ${circle(151,297,15,ios?"#137fe3":green)}<path d="m160 287-6 13-12 7 6-13Z" fill="white"/>${circle(151,297,2,green)}
    ${line("m242 284 4 8 9 1-7 7 2 9-8-5-8 5 2-9-7-7 9-1z",muted)}
    ${rect(21,364,258,56,paper)}${center(150,388,"\u53D6\u6D88",15)}${bar()}</g>`,menu=ios=>ios?darken()+`<g id="sheet">
    ${rect(21,136,258,300,"#eef0f3",18)}${rect(133,143,34,4,"#c3c9ce",2)}${tile(36,159,37)}${label(83,174,appName,14,ink,650)}${label(83,190,"nianxiao-hh.github.io",11,muted)}${circle(254,172,12,"#dfe4e7")}${line("m250 168 8 8m-8 0 8-8",muted)}
    ${rect(32,209,236,38,paper,10)}${label(46,233,"\u590D\u5236",14)}${rect(237,217,12,16,"none",2,ink)}${rect(241,221,12,16,paper,2,ink)}
    ${rect(32,257,236,136,paper,12)}${label(46,283,"\u6DFB\u52A0\u4E66\u7B7E",14)}${line("M239 270h12v16l-6-4-6 4Z")}
    ${rect(35,303,230,43,mint,9,"#62a186")}${label(46,330,"\u6DFB\u52A0\u5230\u4E3B\u5C4F\u5E55",15,green,700)}${plus(245,324)}
    ${label(46,374,"\u6253\u5370",14)}${rect(237,362,16,10,"none",2,ink)}${rect(240,368,10,8,paper,1,ink)}${bar()}</g>`:`<g id="sheet">${rect(70,43,202,303,"#172f2844",15)}${rect(70,39,202,302,paper,15)}
    ${line("M85 59h14m-7-7v14M122 59h14m-7-6 7 6-7 6M169 51l3 5 6 1-4 4 1 6-6-3-6 3 1-6-4-4 6-1Z")}
    ${dots(249,59)}${rect(77,78,186,1,"#e3e7e6")}
    ${["\u6253\u5F00\u65B0\u7684\u6807\u7B7E\u9875","\u5386\u53F2\u8BB0\u5F55","\u4E0B\u8F7D\u5185\u5BB9","\u5206\u4EAB\u2026","\u6DFB\u52A0\u5230\u4E3B\u5C4F\u5E55","\u8BBE\u7F6E"].map((s,i)=>{let y=104+i*42;return(i===4?rect(76,y-18,189,37,mint,8,"#54a181"):"")+label(116,y+5,s,i===4?15:14,i===4?green:ink,i===4?700:500)}).join("")}
    ${plus(95,104,ink)}${circle(95,146,9,"#eff3f3")}${line("M95 139v7l5 3M95 179v13m-6-6 6 6 6-6M87 196h16")}
    ${share(95,230,ink)}${rect(88,262,14,20,"none",3,green)}${line("M91 271h8m-4-4v8M93 279h4",green,1.4)}
    ${circle(95,314,9,"#dee6e2")}${circle(95,314,4,paper)}${circle(95,314,2,muted)}</g>`,confirmScreen=ios=>ios?darken()+`<g id="sheet">
    ${rect(21,92,258,345,"#f2f4f7",18)}${label(34,121,"\u53D6\u6D88",14,blue)}${center(150,121,"\u6DFB\u52A0\u5230\u4E3B\u5C4F\u5E55",15,ink,700)}${label(235,121,"\u6DFB\u52A0",15,blue,700)}
    ${rect(34,148,232,76,paper,11)}${tile(42,162,48)}${label(100,178,appName,16,ink,650)}${rect(99,187,154,1,"#e4eae7")}${label(100,205,"nianxiao-hh.github.io",11,muted)}
    ${rect(34,242,232,52,paper,12)}${label(46,273,"\u4F5C\u4E3A\u7F51\u9875 App \u6253\u5F00",14,ink,550)}${rect(212,256,42,24,"#27bb63",12)}${circle(242,268,10,paper)}
    ${bar()}</g>`:darken()+`<g id="sheet">${rect(35,141,230,157,paper,20)}${label(52,173,"\u5B89\u88C5\u5E94\u7528",18,ink,700)}
    ${tile(50,189,44)}${label(103,207,appName,16,ink,650)}${label(103,225,"nianxiao-hh.github.io",11,muted)}
    ${center(137,272,"\u53D6\u6D88",14,blue,600)}${rect(174,249,72,35,blue,18)}${center(210,272,"\u5B89\u88C5",15,paper,650)}</g>`,home=()=>`<g>${rect(21,13,258,406,"url(#wall)")}${status(paper)}
    ${center(150,88,"9:41",46,paper,500)}
    ${circle(216,164,41,"#ffeeb5")}<path d="M15 249Q112 139 195 190T290 173V420H0" fill="url(#hill)"/>
    <path d="M15 243Q90 272 162 213T300 211V430H0" fill="#4c9179"/>
    <path d="M15 277Q81 222 194 269T300 236V430H0" fill="#296858"/>
    <path d="M15 320Q110 352 193 297T300 275V425H0" fill="#184f48"/>
    ${rect(34,346,232,53,"#ffffff35",18)}
    ${["#38ba79","#5082e0","#f3b255","#ef7776"].map((c,i)=>rect(47+56*i,354,37,37,c,11)).join("")}
    ${line("M58 363q-2 15 16 18l2-5-6-3-2 2-5-5 2-2-3-6Z",paper,2)}
    ${circle(121,372,10,paper)}<path d="m115 379-3 6 8-4M125 365l-2 9-7 5 2-9Z" fill="#5082e0"/>
    ${rect(166,366,22,14,"none",2,paper)}${line("m166 367 11 8 11-8",paper,2)}
    ${rect(222,365,22,15,"none",3,paper)}${circle(233,372,5,paper)}${bar()}
    <g id="homeTile">${tile(126,158,48)}${center(150,224,appName,13,paper,700)}</g></g>`;function storyboard(mode){const wx=mode==="wx",ios=mode==="ios"||wx&&iphone,tool=ios?"Safari":"Chrome",steps2=[],add=(name,desc,ms,art,tap,kind)=>steps2.push({name,desc,ms,art,tap,kind}),normal=browser(ios);if(wx)add("\u6253\u5F00\u5FAE\u4FE1\u53F3\u4E0A\u89D2\u83DC\u5355","\u70B9\u51FB\u7F51\u9875\u53F3\u4E0A\u89D2\u7684\u300C\xB7\xB7\xB7\u300D\uFF0C\u627E\u5230\u6D4F\u89C8\u5668\u9009\u9879\u3002",2250,browser(ios,!0),[255,58]),add("\u9009\u62E9\u300C\u5728\u6D4F\u89C8\u5668\u6253\u5F00\u300D",`\u8F6C\u5230 ${tool} \u7EE7\u7EED\u3002\u6CA1\u6709\u8FD9\u4E2A\u9009\u9879\u65F6\uFF0C\u53EF\u590D\u5236\u94FE\u63A5\u5230 ${tool} \u6253\u5F00\u3002`,3e3,browser(ios,!0)+wxMenu(ios),[151,297],"slide");else{const addr=`<g id="entry">${rect(21,13,258,406,"#f6faf8")}${status()}${rect(30,46,239,36,paper,14,"#83ad9b")}
        ${label(41,69,"",13,ink,550).replace("<text ",'<text id="typed" ')}${circle(250,64,12,green)}${line("M244 64h12m-5-5 5 5-5 5",paper)}
        ${tile(125,156,50)}${center(150,232,appName,20,green,700)}</g>`;add(`\u7528 ${tool} \u6253\u5F00\u56DB\u5B63\u6325\u7FBD`,urlText,2550,normal+addr,[250,64],"type")}ios?add("\u8F7B\u70B9 Safari \u7684\u5171\u4EAB\u6309\u94AE","\u82E5\u5E95\u90E8\u6CA1\u6709\u5171\u4EAB\u56FE\u6807\uFF0C\u5148\u6253\u5F00\u300C\u9875\u9762\u83DC\u5355\u300D\uFF0C\u518D\u9009\u300C\u5171\u4EAB\u300D\u3002",3100,normal,[150,387]):add("\u6253\u5F00 Chrome \u83DC\u5355","\u70B9\u51FB\u6D4F\u89C8\u5668\u53F3\u4E0A\u89D2\u7684\u4E09\u4E2A\u7AD6\u70B9\u3002",2600,normal,[260,58]),add("\u9009\u62E9\u300C\u6DFB\u52A0\u5230\u4E3B\u5C4F\u5E55\u300D",ios?"\u5728\u5171\u4EAB\u83DC\u5355\u91CC\u5411\u4E0A\u6ED1\u52A8\uFF0C\u627E\u5230\u8FD9\u4E00\u9879\u3002\u82E5\u770B\u4E0D\u5230\uFF0C\u53EF\u5728\u300C\u7F16\u8F91\u64CD\u4F5C\u300D\u91CC\u6DFB\u52A0\u3002":"\u4E0D\u540C\u7248\u672C\u7684\u83DC\u5355\u540D\u79F0\u7565\u6709\u5DEE\u5F02\uFF0C\u4E5F\u53EF\u80FD\u663E\u793A\u300C\u5B89\u88C5\u5E94\u7528\u300D\u6216\u300C\u5B89\u88C5\u5E76\u521B\u5EFA\u5FEB\u6377\u65B9\u5F0F\u300D\u3002",3650,normal+menu(ios),ios?[245,324]:[238,272],ios?"slide":"drop"),add(ios?"\u8F7B\u70B9\u53F3\u4E0A\u89D2\u300C\u6DFB\u52A0\u300D":"\u786E\u8BA4\u5B89\u88C5\u300C\u56DB\u5B63\u6325\u7FBD\u300D",ios?"\u5982\u6709\u300C\u4F5C\u4E3A\u7F51\u9875 App \u6253\u5F00\u300D\u5F00\u5173\uFF0C\u8BF7\u4FDD\u6301\u5F00\u542F\uFF0C\u518D\u70B9\u300C\u6DFB\u52A0\u300D\u3002":"\u5982\u679C\u6709\u4E24\u79CD\u9009\u9879\uFF0C\u4F18\u5148\u9009\u300C\u5B89\u88C5\u300D\u3002\u82E5\u53EA\u6709\u300C\u521B\u5EFA\u5FEB\u6377\u65B9\u5F0F\u300D\uFF0C\u6309\u63D0\u793A\u6DFB\u52A0\u5373\u53EF\u3002",3750,normal+confirmScreen(ios),ios?[249,116]:[210,266],ios?"slide":"pop"),add("\u5728\u684C\u9762\u8F7B\u70B9\u300C\u56DB\u5B63\u6325\u7FBD\u300D","\u627E\u5230\u5E26\u6709\u56DB\u5B63\u5149\u73AF\u548C\u6325\u62CD\u4EBA\u7269\u7684\u56FE\u6807\u3002",2550,home(),[165,190],"home");const app=rect(21,13,258,406,paper)+status()+page(39)+bar();return add("\u4E0B\u6B21\u4ECE\u684C\u9762\u76F4\u63A5\u6253\u5F00","\u6F14\u793A\u7ED3\u675F\u3002\u8BF7\u5173\u95ED\u6F14\u793A\uFF0C\u5728\u81EA\u5DF1\u7684\u6D4F\u89C8\u5668\u83DC\u5355\u4E2D\u5B8C\u6210\u6DFB\u52A0\u3002",2150,home()+`<g id="launch">${app}</g>`,null,"open"),steps2}let steps=[],index=0,time=0,playing=!1,frame=0,last=0,active=!1,segments=[];const clamp=t=>Math.max(0,Math.min(1,t)),ease=t=>(t=clamp(t),t*t*(3-2*t)),scale=(node,x,y,size)=>node?.setAttribute("transform",`translate(${x} ${y}) scale(${size}) translate(${-x} ${-y})`);function paint(){const{kind,ms,tap}=steps[index],t=clamp(time/ms),p=reduced.matches?.63:t;if(segments[index].firstChild.style.transform=`scaleX(${t})`,kind==="type"){const n=Math.floor(urlText.length*clamp(p/.5));el("#typed").textContent=urlText.slice(0,n)+(n<urlText.length?"|":""),el("#entry").setAttribute("opacity",1-ease((p-.78)/.16))}else if(kind==="drop"||kind==="pop"||kind==="slide"){const k2=ease(p/.2),node=el("#sheet");kind==="slide"?node.setAttribute("transform",`translate(0 ${(1-k2)*280})`):scale(node,kind==="pop"?150:260,kind==="pop"?210:48,.77+.23*k2),node.setAttribute("opacity",.15+.85*k2)}else if(kind==="home"){const k2=ease(p/.28);scale(el("#homeTile"),150,182,k2+.15*Math.sin(k2*Math.PI))}else kind==="open"&&scale(el("#launch"),150,185,.14+.86*ease(p/.31));if(!tap)return;const[x,y]=tap,start=kind==="type"?.36:.12,approach=ease((p-start)/.32),push=ease((p-.54)/.08)-ease((p-.64)/.13),fade=kind==="type"?1-ease((p-.73)/.12):1-ease((p-.84)/.16);point.setAttribute("opacity",ease((p-start)/.12)*fade),point.setAttribute("transform",`translate(${x} ${y})`);const dx=(x>200?-1:1)*(1-approach)*30,angle=kind==="home"||kind==="slide"&&x===151?-60:y>360?105:x>200?29:-22;finger.setAttribute("transform",`translate(${dx} ${(1-approach)*(y>360?-35:38)}) rotate(${angle}) scale(${.97-.12*push})`);const k=clamp((p-.59)/.27);ripple.setAttribute("r",13+k*19),ripple.setAttribute("opacity",k>0?1-k:0)}function buttons(){const end=index===steps.length-1&&time>=steps[index].ms;el("#toggle").innerHTML=playing?pause+"\u6682\u505C":end?replay+"\u91CD\u64AD":play+"\u64AD\u653E",el("#prev").disabled=!index,el("#next").disabled=index===steps.length-1}function go(i,manual=!1){if(i<0||i>=steps.length)return;index=i,last=0;const step=steps[i];time=manual&&!playing?step.ms*.62:0,screen.innerHTML=step.art,point.style.display=step.tap?"":"none",el("h3").textContent=step.name,el("p").textContent=step.desc,el("#count").textContent=`${i+1} / ${steps.length}`,segments.forEach((button,j)=>{button.setAttribute("aria-current",i===j?"step":"false"),button.firstChild.style.transform=`scaleX(${j<i?1:0})`}),buttons(),paint()}function tick(stamp){if(frame=0,!(!playing||!active)){if(last&&(time+=Math.min(100,stamp-last)),last=stamp,time>=steps[index].ms){if(index===steps.length-1){time=steps[index].ms,playing=!1,buttons(),paint();return}go(index+1)}else paint();frame=requestAnimationFrame(tick)}}function run(on){cancelAnimationFrame(frame),frame=last=0,playing=on,on&&index===steps.length-1&&time>=steps[index].ms&&go(0),on&&active&&(frame=requestAnimationFrame(tick)),buttons()}function choose(mode){modes.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.mode===mode))),steps=storyboard(mode),segments=steps.map((step,i)=>{const b=document.createElement("button");return b.setAttribute("aria-label",`\u7B2C ${i+1} \u6B65\uFF0C${step.name}`),b.innerHTML="<i></i>",b.onclick=()=>go(i,!0),b}),el(".progress").replaceChildren(...segments),playing=!1,go(0),run(!reduced.matches)}return el("#prev").onclick=()=>go(index-1,!0),el("#next").onclick=()=>go(index+1,!0),el("#toggle").onclick=()=>run(!playing),el("#restart").onclick=()=>{go(0),run(!0)},el("#close").onclick=()=>dialog.close(),modes.forEach(b=>b.onclick=()=>choose(b.dataset.mode)),root.addEventListener("keydown",e=>{(e.key==="ArrowLeft"||e.key==="ArrowRight")&&(e.preventDefault(),go(index+(e.key==="ArrowRight"?1:-1),!0))}),document.addEventListener("visibilitychange",()=>{active&&playing&&document.hidden&&run(!1)}),{start(){active=!0,choose(wechat?"wx":iphone?"ios":"android"),el("#close").focus({preventScroll:!0})},stop(){active=!1,run(!1),screen.replaceChildren()}}}
