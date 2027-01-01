/* 배차앱 문 : 번호를 확인하고 승인된 기기에만 서버가 앱 화면을 줌. 이 파일에는 업체, 기사, 차량 내용이 없음 */
(function(){
var URL0="https://ptdexamarnvsqzbbdtws.supabase.co/functions/v1/app?forceFunctionRegion=ap-northeast-2",KEY="sb_publishable_5kedHJ0hBSh5wzoyKx0mDQ_T2dcXwKT",C="dp-app",m=document.getElementById("m"),busy=0,T=0,ins=null;
function get(k){try{return localStorage.getItem(k)||"";}catch(e){return"";}}function set(k,v){try{v?localStorage.setItem(k,v):localStorage.removeItem(k);}catch(e){}}
function $(i){return document.getElementById(i);}function esc(s){return String(s).replace(/[&<>"]/g,function(c){return"&#"+c.charCodeAt(0)+";";});}
/* 크롬으로 넘길 때 사진 표는 ?p= 로 옴 */
var sp=/[?&]p=([0-9a-f]{32})(?:&|$)/.exec(location.search);if(sp)history.replaceState(null,"",location.pathname+"#p="+sp[1]);
var dev=get("dp_dev"),code=(/[#&]s=([0-9a-f]{16,64})/.exec(location.hash)||[])[1]||"";
if(!dev){dev=[].map.call(crypto.getRandomValues(new Uint8Array(32)),function(b){return("0"+b.toString(16)).slice(-2);}).join("");set("dp_dev",dev);}
var app=matchMedia("(display-mode: standalone)").matches||navigator.standalone===true,U=navigator.userAgent,IOS=/iPhone|iPad/.test(U)||/Macintosh/.test(U)&&navigator.maxTouchPoints>1;
function label(){var x=/Android[^;]*;\s*([^;)]+?)(?:\s+Build|\))/.exec(U);return x&&x[1]!=="K"?x[1].slice(0,40):/Android/.test(U)?(/Mobile/.test(U)?"안드로이드 폰":"안드로이드 태블릿"):IOS?(/iPhone/.test(U)?"아이폰":"아이패드"):/Windows/.test(U)?"윈도우 PC":/Macintosh/.test(U)?"맥 PC":"기기";}
function post(f,a){var ac=new AbortController(),t=setTimeout(function(){ac.abort();},30000);
 return fetch(URL0,{method:"POST",headers:{"content-type":"application/json",apikey:KEY},body:JSON.stringify({f:f,a:a||[],t:get("dp_tk"),dev:dev}),signal:ac.signal}).then(function(r){return r.json();}).catch(function(){var e=Error("서버에 연결하지 못했습니다. 인터넷을 확인하고 다시 해 주세요.");e.net=1;throw e;}).then(function(j){clearTimeout(t);if(j.e||!("r" in j)){var e=Error(j.e||"서버가 답하지 못했습니다. 잠시 뒤에 다시 해 주세요.");e.code=j.c;throw e;}return j.r;},function(e){clearTimeout(t);throw e;});}
/* 받아 둔 앱 화면 */
function kept(){return window.caches?caches.open(C).then(function(c){return c.match("app");}).then(function(r){return r?r.json():null;}).catch(function(){return null;}):Promise.resolve(null);}
function keep(z){return window.caches?caches.open(C).then(function(c){return c.put("app",new Response(JSON.stringify(z)));}).catch(function(){}):Promise.resolve();}
function show(z){var b=Uint8Array.from(atob(z.body),function(c){return c.charCodeAt(0);});return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream("gzip"))).text().then(function(h){clearTimeout(T);if(code)history.replaceState(null,"",location.pathname);document.open();document.write(h.replace(/<head>/i,function(){return"<head>"+hd(z.v);}));document.close();});}
/* 앱 화면에도 설치 정보와 더보기의 설치 버튼을 넣음. 없으면 들어간 뒤 크롬이 "설치할 수 없습니다"라고 함 */
function more(url,key,ver,wait,long){var w=window;function put(){var p=document.getElementById("moP"),b=document.getElementById("dpI");if(!w.dpIns){if(b)b.remove();return;}if(!p||b)return;b=document.createElement("button");b.id="dpI";b.className="pill";b.textContent="이 기기에 설치";b.onclick=function(){var x=w.dpIns;w.dpIns=null;if(x)x.prompt();put();};p.insertBefore(b,p.firstChild);}
 w.addEventListener("beforeinstallprompt",function(e){e.preventDefault();w.dpIns=e;put();});w.addEventListener("appinstalled",function(){w.dpIns=null;put();});document.addEventListener("DOMContentLoaded",function(){setTimeout(put,0);});
 /* 켜 둔 앱도 새 판을 받음 : 다시 볼 때와 30분마다 확인. 오래 덮어 뒀고 고치던 것이 없으면 바로 바꾸고, 아니면 위에 단추를 보임 */
 var last=Date.now(),hid=0,bz=0,V=ver;function G(k){try{return localStorage.getItem(k)||"";}catch(e){return"";}}
 function edit(){var a=document.activeElement;return!!(w.S&&w.S.dirty)||!!(a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName))||!!document.querySelector("dialog[open]");}
 function bar(){if(document.getElementById("dpU"))return;var b=document.createElement("div");b.id="dpU";b.style.cssText="display:flex;gap:10px;align-items:center;justify-content:center;background:#E9F5EC;color:#175E38;padding:6px 12px;font-size:14px;font-weight:600";b.innerHTML="<span>새 버전이 있습니다</span><button style=\"min-height:40px;padding:0 14px;border:0;border-radius:8px;background:#1F7A4A;color:#fff;font:inherit\">지금 바꾸기</button>";b.lastChild.onclick=function(){location.reload();};document.body.insertBefore(b,document.body.firstChild);}
 function look(long){if(bz||!w.caches||!G("dp_tk"))return;bz=1;last=Date.now();caches.open("dp-app").then(function(c){return c.match("app").then(function(r){return r?r.json():null;}).then(function(k){if(!k)return;
  return fetch(url,{method:"POST",headers:{"content-type":"application/json",apikey:key},body:JSON.stringify({f:"screen",a:[k.v],t:G("dp_tk"),dev:G("dp_dev")})}).then(function(r){return r.json();}).then(function(j){var z=j&&j.r;if(!z)return;return(z.body?c.put("app",new Response(JSON.stringify(z))):Promise.resolve()).then(function(){if(z.v===V)return;long&&!edit()?location.reload():bar();});});});}).catch(function(){}).then(function(){bz=0;});}
 document.addEventListener("visibilitychange",function(){if(document.hidden){hid=Date.now();return;}if(Date.now()-last>wait)look(hid&&Date.now()-hid>long);});setInterval(function(){if(!document.hidden)look(false);},18e5);}
var HD="<link rel=\"manifest\" href=\"manifest.json\"><link rel=\"icon\" href=\"icon-192-d4e08919.png\"><link rel=\"apple-touch-icon\" href=\"icon-192-d4e08919.png\">";
function hd(v){return HD+"<script>("+more+")("+[URL0,KEY,v,6e4,6e5].map(function(x){return JSON.stringify(x);}).join(",")+")<\/script>";}
function open(){say("앱을 여는 중입니다…");return kept().then(function(k){return post("screen",[k?k.v:""]).then(function(r){if(!r.body)return show(k);return keep(r).then(function(){return show(r);});},function(e){if(e.net&&k)return show(k);throw e;});}).catch(function(e){if(e.code==="pending")return pend();if(e.code==="out"){set("dp_tk","");return login();}fail(e);});}
function say(t){m.innerHTML="<p class=\"n\">"+esc(t)+"</p>";}
function fail(e){m.innerHTML="<h1 class=\"s\">열지 못했습니다</h1><p class=\"n\">"+esc(e.net||e.code||/[가-힣]/.test(e.message)?e.message:"브라우저가 오래되어 열 수 없습니다. 크롬을 최신으로 업데이트해 주세요.")+"</p><button id=\"b\">다시 열기</button>";$("b").onclick=open;}
function form(h,f){m.innerHTML="<form id=\"f\">"+h+"<p id=\"e\" role=\"alert\"></p></form>";inst();$("f").onsubmit=function(ev){ev.preventDefault();if(busy)return;var p;try{p=f();}catch(x){$("e").textContent=x.message;return;}busy=1;$("b").disabled=true;p.then(function(r){busy=0;set("dp_tk",r.token);r.pending?pend():open();},function(e){busy=0;$("b").disabled=false;$("e").textContent=e.message;if($("n"))$("n").value="";if($("n2"))$("n2").value="";});};}
var P=" type=\"password\" inputmode=\"numeric\" autocomplete=\"off\" maxlength=\"8\">";
function login(){form("<h1>오늘배차</h1>"+(/^#p=/.test(location.hash)?"<p class=\"n\">완료 사진을 보려면 번호를 넣어 주세요.</p>":"")+"<label for=\"n\">내 번호</label><input id=\"n\""+P+"<button id=\"b\">들어가기</button>",function(){return post("login",[{no:$("n").value,label:label()}]);});
 post("status").then(function(s){if(!s.setup)return;if(code)first();else if($("e"))$("e").textContent="아직 준비 중입니다. 마스터가 처음 설정을 마치면 쓸 수 있습니다.";},function(e){if($("e"))$("e").textContent=e.message;});}
function first(){form("<h1 class=\"s\">처음 설정</h1><p class=\"n\">지금 정하는 사람이 마스터가 됩니다. 마스터는 한 명이고, 이 화면은 다시 나오지 않습니다.</p><label for=\"nm\">이름</label><input id=\"nm\" maxlength=\"20\" autocomplete=\"off\"><label for=\"n\">마스터 번호 (숫자 6~8자리)</label><input id=\"n\""+P+"<label for=\"n2\">한 번 더</label><input id=\"n2\""+P+"<button id=\"b\">마스터로 시작하기</button>",function(){if($("n").value!==$("n2").value)throw Error("두 번호가 다릅니다.");return post("setup",[{name:$("nm").value.trim(),no:$("n").value,label:label(),code:code}]);});}
function pend(){m.innerHTML="<h1 class=\"s\">승인을 기다리고 있습니다</h1><p class=\"n\">처음 쓰는 기기입니다. 마스터가 번호 관리에서 승인하면 바로 열립니다.</p><button id=\"b\" class=\"g\">다른 번호로 들어가기</button>";inst();$("b").onclick=function(){clearTimeout(T);set("dp_tk","");login();};
 (function again(){clearTimeout(T);T=setTimeout(function(){if(document.hidden)return again();post("me").then(function(r){r.pending?again():open();},function(e){if(e.code==="out"){set("dp_tk","");login();}else again();});},6000);})();}
/* 설치 */
/* 안드로이드에서 카톡, 슬랙, 삼성 인터넷으로 열렸으면 크롬으로 넘김. 여기서 로그인하면 이 안에서만 쓰는 기기가 하나 더 생기므로 로그인 앞에 보임 */
var OUT=/Android/.test(U)&&!app&&(/SamsungBrowser|KAKAOTALK|NAVER|Slack|Instagram|FBAN|FBAV|EdgA|OPR\/|Whale|Firefox|; wv\)/i.test(U)||!/Chrome\//.test(U));
function gate(){var ph=/^#p=/.test(location.hash),u=location.host+location.pathname+(ph?"?p="+location.hash.slice(3):"");m.innerHTML="<h1>오늘배차</h1><p class=\"n\">"+(ph?"완료 사진은 크롬에서 열립니다.":"아래 버튼을 누르면 크롬이 열립니다. 거기서 <b>이 기기에 설치하기</b>를 누르세요.")+"</p><a id=\"gc\" href=\"\">크롬으로 열기</a><button type=\"button\" class=\"g\" id=\"gk\">주소 복사</button><button type=\"button\" class=\"g\" id=\"gs\">설치하지 않고 여기서 쓰기</button><p id=\"e\" role=\"status\"></p>";
 $("gc").href="intent://"+u+"#Intent;scheme="+location.protocol.slice(0,-1)+";package=com.android.chrome;end";
 $("gk").onclick=function(){var ok=function(){$("e").textContent="주소를 복사했습니다. 크롬 주소창에 붙여 넣으세요.";},no=function(){$("e").textContent=location.href;};try{navigator.clipboard.writeText(location.href).then(ok,no);}catch(x){no();}};$("gs").onclick=function(){OUT=false;login();};}
function inst(){if(app)return;var d=$("i")||document.createElement("div");d.id="i";d.innerHTML=ins?"<button type=\"button\" class=\"g\" id=\"ib\">이 기기에 설치하기</button>":"<p>"+(/KAKAOTALK|NAVER|Slack|; wv\)/i.test(U)?"지금은 다른 앱 안에서 열렸습니다. 주소를 크롬으로 열면 설치할 수 있습니다.":IOS?"설치하려면 사파리의 공유 버튼을 누르고 ‘홈 화면에 추가’를 고르세요.":/Android/.test(U)?"설치하려면 크롬 오른쪽 위 점 3개를 누르고 ‘홈 화면에 추가’를 고르세요.":"설치하려면 크롬이나 엣지 주소창 오른쪽 끝의 설치 아이콘을 누르세요.")+" 설치하지 않고 이대로 써도 됩니다.</p>";m.appendChild(d);
 if(ins)$("ib").onclick=function(){var x=ins;ins=null;x.prompt();x.userChoice.then(inst,inst);};}
addEventListener("beforeinstallprompt",function(e){e.preventDefault();window.dpIns=ins=e;if($("i"))inst();});
addEventListener("appinstalled",function(){app=true;if($("i"))$("i").remove();});
if(navigator.serviceWorker)navigator.serviceWorker.register("sw.js").catch(function(){});
get("dp_tk")?open():OUT&&!code?gate():login();
})();
