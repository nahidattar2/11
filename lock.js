/* قفل الاختبار برمز يومي يظهر على البورد في الصف فقط */
(function(){
function day(){try{return new Date().toLocaleDateString("en-CA",{timeZone:"Asia/Riyadh"})}catch(e){var d=new Date(Date.now()+3*36e5);return d.toISOString().slice(0,10)}}
function quizFile(){var f=location.pathname.split("/").pop()||"index.html";f=f.replace("-board.html",".html");if(f==="board.html")f="index.html";return f}
function code(){var s="nahid-math-1448|"+quizFile()+"|"+day(),h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0}return String(1000+h%9000)}
var isBoard=/board\.html$/.test(location.pathname);
function ar(n){return String(n).replace(/\d/g,function(d){return "٠١٢٣٤٥٦٧٨٩"[d]})}
function norm(v){return String(v||"").replace(/[٠-٩]/g,function(d){return d.charCodeAt(0)-1632}).replace(/[۰-۹]/g,function(d){return d.charCodeAt(0)-1776}).replace(/\D/g,"")}
function boardUI(){var lv=document.getElementById("lv");if(lv)lv.style.display="none";var hd=document.querySelector("header");if(!hd)return;var c=document.createElement("div");
c.style.cssText="display:flex;align-items:center;justify-content:center;gap:18px;flex-wrap:wrap;margin:0 auto 14px;background:linear-gradient(135deg,#f78fd0 0%,#e8509f 50%,#c2287a 100%);border:0;border-radius:18px;padding:8px 20px;color:#fff;font-weight:800;cursor:pointer;user-select:none;box-shadow:0 6px 16px rgba(209,48,127,.28),inset 0 1px 0 rgba(255,255,255,.35)";
c.title="اضغطي لإخفاء الرمز أو إظهاره";var on=true;function r(){c.innerHTML='<span style="font-size:18px">🔑 رمز دخول الاختبار</span><b style="font-size:40px;line-height:1.2;letter-spacing:8px;direction:ltr;font-family:Tahoma,Arial,sans-serif;color:#fff;background:rgba(255,255,255,.2);border:1px solid rgba(255,255,255,.45);border-radius:12px;padding:0 14px;text-shadow:0 1px 2px rgba(120,10,70,.3)">'+(on?code():"••••")+'</b>'}r();c.onclick=function(){on=!on;r()};hd.parentNode.insertBefore(c,hd.nextSibling)}
function quizUI(){var go=document.getElementById("go");if(!go)return;if(FREE){showBanner();return}var K="lock-ok-"+quizFile()+"-"+day();
var ok=function(){try{return sessionStorage.getItem(K)==="1"}catch(e){return false}};
var w=document.createElement("div");w.innerHTML='<label for="lkc" style="display:block;margin-top:10px">🔑 رمز الاختبار <small style="font-weight:400">(يظهر على السبورة في الصف)</small></label><input id="lkc" inputmode="numeric" autocomplete="off" maxlength="6" placeholder="اكتبي الرمز المكوّن من ٤ أرقام" style="text-align:center;letter-spacing:4px;direction:ltr">';
if(!ok())go.parentNode.insertBefore(w,go);
window.addEventListener("click",function(e){var t=e.target&&e.target.closest?e.target.closest("#go"):null;if(!t||ok())return;var v=norm((document.getElementById("lkc")||{}).value);
if(v===code()){try{sessionStorage.setItem(K,"1")}catch(x){}return}
e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();var m=document.getElementById("msg");var t2=v?"الرمز غير صحيح — اكتبي الرمز الظاهر على السبورة.":"اكتبي رمز الاختبار الظاهر على السبورة أولًا.";if(m)m.textContent=t2;else alert(t2);var i=document.getElementById("lkc");if(i)i.focus()},true)}

/* وضع التدريب للاختبارات السابقة من مساحة الرياضيات: بلا رمز، لا تُرسل الدرجة، ويمكن الإعادة */
var FREE=!isBoard&&/[?&]free=1(&|$)/.test(location.search);
if(FREE){
 var of=window.fetch;window.fetch=function(u,o){try{if(String(u).indexOf("script.google.com")>=0&&o&&String(o.method).toUpperCase()==="POST")return Promise.resolve(new Response("{}"))}catch(e){}return of.apply(this,arguments)};
 try{var SK=(typeof KEY==="string")?KEY:null;if(SK){var st=JSON.parse(localStorage.getItem(SK)||"null");if(st&&st.st==="done"){localStorage.removeItem(SK);location.reload()}}}catch(e){}
 var showBanner=function(){if(document.getElementById("freeBn"))return;var d=document.createElement("div");d.id="freeBn";d.style.cssText="position:sticky;top:0;z-index:9999;background:linear-gradient(135deg,#7b4fe0,#c2185b);color:#fff;text-align:center;font:800 15px Cairo,Tahoma,sans-serif;padding:8px 12px";d.textContent="🟣 وضع التدريب: الاختبار مفتوح بلا رمز، ولا تُرسل درجتك للمعلمة، ويمكنكِ إعادته";document.body.insertBefore(d,document.body.firstChild)};
 var fixTxt=function(){var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n;while(n=w.nextNode()){var v=n.nodeValue;if(v.indexOf("تم إرسال درجتك")>=0)n.nodeValue="🟣 وضع التدريب: لم تُرسل الدرجة للمعلمة";else if(v.indexOf("ولا يمكن إعادته")>=0)n.nodeValue=v.replace("ولا يمكن إعادته","ويمكنكِ إعادته من مساحة الرياضيات")}};
 try{new MutationObserver(function(){fixTxt()}).observe(document.documentElement,{subtree:true,childList:true,characterData:true})}catch(e){}
 window.addEventListener("click",function(e){var t=e.target&&e.target.closest?e.target.closest("#go"):null;if(t){try{sessionStorage.setItem("lock-ok-"+quizFile()+"-"+day(),"1")}catch(x){}}},true);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){isBoard?boardUI():quizUI()});else isBoard?boardUI():quizUI();
window.QUIZ_CODE=code;
})();
