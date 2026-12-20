// تحضير الطالبات: يحدد الفصل المفترض تحضيره الآن حسب جدول المعلمة (توقيت الرياض)
(function(){
const SCHOOL="595AFE1664CC4F37B86523844C567064", SUBJ="27575";
const ROOM={"101":"228135","102":"228139","103":"228143"};
const NAME={"101":"أولى ١","102":"أولى ٢","103":"أولى ٣"};
// بداية ونهاية كل حصة بالدقائق (التوقيت الشتوي)
const P={1:[450,495],2:[495,540],3:[540,585],4:[605,650],5:[650,695],6:[695,740],7:[740,785]};
// جدول المعلمة الفعلي: اليوم (0=الأحد) ← [الحصة، الفصل]
const WEEK={0:[[2,"103"],[4,"102"],[5,"101"]],1:[[1,"103"],[3,"101"],[4,"102"],[6,"102"]],2:[[2,"102"],[4,"103"],[5,"101"]],3:[[2,"101"],[3,"103"],[6,"102"]],4:[[1,"101"],[2,"103"],[4,"102"]]};
// رقم الحصة في منصة مدرستي لكل فصل في كل يوم (كما في جدولها الأسبوعي على المنصة)
const MAD={0:{"102":1,"103":2,"101":6},1:{"103":2,"101":3,"102":6},2:{"102":2,"103":4,"101":5},3:{"101":2,"103":5,"102":7},4:{"103":2,"102":4,"101":5}};
const AR=n=>String(n).replace(/\d/g,d=>"٠١٢٣٤٥٦٧٨٩"[d]);
const ORD=["","الأولى","الثانية","الثالثة","الرابعة","الخامسة","السادسة","السابعة"];
const DAYS=["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"];
function riyadh(){const n=new Date(Date.now()+3*3600e3);return{y:n.getUTCFullYear(),m:n.getUTCMonth(),d:n.getUTCDate(),wd:n.getUTCDay(),min:n.getUTCHours()*60+n.getUTCMinutes()}}
function ticks(t){return (BigInt(Date.UTC(t.y,t.m,t.d))*10000n+621355968000000000n).toString()}
function pick(t){const L=WEEK[t.wd];if(!L)return null;
  let cur=L.find(([p])=>t.min>=P[p][0]-10&&t.min<P[p][1]);if(cur)return{p:cur[0],c:cur[1],now:true};
  const past=L.filter(([p])=>P[p][1]<=t.min);if(past.length){const x=past[past.length-1];return{p:x[0],c:x[1],now:false}}
  return{p:L[0][0],c:L[0][1],now:false,next:true}}
function madUrl(t,c){const lec=(MAD[t.wd]||{})[c];if(!lec)return null;
  return`https://schools.madrasati.sa/SchoolSchedule/Schedule/ManageLecture?SchoolId=${SCHOOL}&lectureId=${lec}&dateTicks=${ticks(t)}&subjectId=${SUBJ}&classroomId=${ROOM[c]}`}
const TUW="https://sc.tuwaiq.edu.sa/teacher/attendance";
window.TAHDEER={run(target){
  const t=riyadh(),s=pick(t),$=id=>document.getElementById(id);
  const go=c=>target==="madrasati"?madUrl(t,c):TUW;
  if(!s){$("st").textContent="لا توجد حصص اليوم ("+DAYS[t.wd]+")";$("sub").textContent="";
    $("alt").innerHTML=`<a class="b" href="${target==="madrasati"?"https://schools.madrasati.sa/SchoolSchedule/Schedule/TeacherSchedule?SchoolId="+SCHOOL:TUW}">فتح المنصة</a>`;return}
  $("st").textContent=NAME[s.c];
  $("sub").textContent=(s.now?"الحصة ":s.next?"أول حصة اليوم: ":"آخر حصة مضت: الحصة ")+ORD[s.p]+" · "+DAYS[t.wd];
  if(target!=="madrasati"){document.querySelector(".wait").textContent="جارٍ فتح الحضور والغياب في طويق — اختاري فيه حصة "+NAME[s.c]+" ("+ORD[s.p]+") من شريط حصص اليوم";$("alt").innerHTML=`<a class="b on" href="${TUW}">فتح الحضور والغياب</a>`}
  else $("alt").innerHTML=WEEK[t.wd].filter(([p,c],i,a)=>a.findIndex(x=>x[1]===c)===i).map(([p,c])=>`<a class="b${c===s.c&&p===s.p?" on":""}" href="${go(c)}">${NAME[c]}<small>الحصة ${ORD[p]}</small></a>`).join("");
  const u=go(s.c);if(new URLSearchParams(location.search).get("stay")!=="1")setTimeout(()=>location.replace(u),700);
}};
})();
