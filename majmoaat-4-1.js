/* بيانات تمارين المجموعات — الدرس 4-1 المنصفات في المثلث */
var GQ={
 lesson:"الدرس 4-1 · المنصفات في المثلث",
 tab:"مجموعات 4-1",
 groups:["البنفسجية","الوردية","السماوية","الخضراء"],
 icons:["🟣","🌸","🩵","🟢"],
 colors:["#7b3fc4","#e0559a","#1fa8d6","#1f9a55"],
 qs:[
 {lvl:"متوسط",pts:1,
  q:'النقطة '+L('P')+' تقع على العمود المنصف للقطعة '+L(OV('AB'))+'. إذا كان '+L('PA = 3x + 5')+' و '+L('PB = 5x − 7')+'، فما طول '+L(OV('PA'))+'؟',
  f:'<svg viewBox="0 0 360 200" class="fig"><line x1="60" y1="165" x2="300" y2="165" stroke="#5b2fb0" stroke-width="3"/><line x1="180" y1="18" x2="180" y2="190" stroke="#c0392b" stroke-width="2.4" stroke-dasharray="7 5"/><polyline points="194,165 194,151 180,151" fill="none" stroke="#c0392b" stroke-width="2"/><line x1="120" y1="157" x2="120" y2="173" stroke="#c0392b" stroke-width="2.4"/><line x1="240" y1="157" x2="240" y2="173" stroke="#c0392b" stroke-width="2.4"/><line x1="180" y1="48" x2="60" y2="165" stroke="#1f8a9c" stroke-width="2.6"/><line x1="180" y1="48" x2="300" y2="165" stroke="#1f8a9c" stroke-width="2.6"/><circle cx="180" cy="48" r="5" fill="#c0392b"/><g font-weight="700" font-size="17" fill="#241b3a"><text x="48" y="186">A</text><text x="304" y="186">B</text><text x="188" y="188">M</text><text x="190" y="44">P</text></g><g font-weight="700" font-size="15" fill="#1f8a9c"><text x="62" y="98">3x + 5</text><text x="250" y="98">5x − 7</text></g></svg>',
  o:['23','6','35','46'],a:0,
  h:'أي نقطة على العمود المنصف لقطعة مستقيمة تبعد المسافة نفسها عن طرفيها.',
  s:L('PA = PB')+' ⇐ '+L('3x + 5 = 5x − 7')+' ⇐ '+L('12 = 2x')+' ⇐ '+L('x = 6')+' ⇐ '+L('PA = 3(6) + 5 = 23')},
 {lvl:"عالٍ",pts:2,
  q:'النقطة '+L('I')+' مركز الدائرة الداخلية للمثلث '+L('ABC')+' (نقطة تقاطع منصفات زواياه). '+L('ID ⊥ AB')+' و '+L('IE ⊥ BC')+'، حيث '+L('ID = 2x + 1')+' و '+L('IE = 5x − 8')+'. إذا كان '+L('BI = 25')+'، فما طول '+L(OV('BD'))+'؟',
  f:'<svg viewBox="0 0 360 230" class="fig"><polygon points="40,200 320,200 120,30" fill="none" stroke="#5b2fb0" stroke-width="3"/><g stroke="#d98a12" stroke-width="1.6" stroke-dasharray="5 4"><line x1="320" y1="200" x2="143" y2="135"/><line x1="120" y1="30" x2="143" y2="135"/></g><line x1="143" y1="135" x2="143" y2="200" stroke="#c0392b" stroke-width="2.4"/><polyline points="143,189 154,189 154,200" fill="none" stroke="#c0392b" stroke-width="1.8"/><line x1="143" y1="135" x2="84" y2="107" stroke="#c0392b" stroke-width="2.4"/><polyline points="79.7,116.0 88.8,120.3 93.0,111.3" fill="none" stroke="#c0392b" stroke-width="1.8"/><line x1="40" y1="200" x2="143" y2="135" stroke="#1f8a9c" stroke-width="2.6"/><circle cx="143" cy="135" r="5" fill="#c0392b"/><circle cx="84" cy="107" r="3.5" fill="#241b3a"/><circle cx="143" cy="200" r="3.5" fill="#241b3a"/><g font-weight="700" font-size="17" fill="#241b3a"><text x="22" y="216">B</text><text x="326" y="216">C</text><text x="112" y="22">A</text><text x="152" y="128">I</text><text x="137" y="222">E</text><text x="62" y="104">D</text></g><g font-weight="700" font-size="14"><text x="150" y="176" fill="#c0392b">5x − 8</text><text x="131" y="113" fill="#c0392b" text-anchor="end" font-size="13">2x + 1</text><text x="80" y="185" fill="#1f8a9c">25</text></g></svg>',
  o:['24','7','18',L('√674')],a:0,
  h:'مركز الدائرة الداخلية يبعد المسافة نفسها عن أضلاع المثلث، ثم استعملي نظرية فيثاغورس في المثلث القائم '+L('BDI')+'.',
  s:L('ID = IE')+' ⇐ '+L('2x + 1 = 5x − 8')+' ⇐ '+L('x = 3')+' ⇐ '+L('ID = 7')+'. في '+L('△BDI')+' القائم في '+L('D')+': '+L('BD = √(25² − 7²) = √(625 − 49) = √576 = 24')}
 ]
};
function L(s){return '<span class="ltr">'+s+'</span>'}
function OV(s){return '<span style="text-decoration:overline">'+s+'</span>'}
/* من يملك كل لون: يُقرأ بترتيب الصفوف في الجدول، فأول جهاز يختار اللون يفوز به */
function GOWN(rows){var o={},cut=Date.now()-12*3600e3;rows.forEach(function(x){var tv=x["الوقت"],t=typeof tv==="number"?tv:(Date.parse(tv)||+tv||0);if(t<cut)return;var k=x["النوع"],g=String(x["المجموعة"]||""),d=String(x["الجهاز"]||"");
 if(k==="تفريغ")o={};else if(k==="اختيار"&&g&&!o[g])o[g]=d;else if(k==="إلغاء"&&o[g]===d)delete o[g]});return o}
