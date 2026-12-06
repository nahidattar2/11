/* التقويم الفردي — الدرس 4-1 المنصفات في المثلث (سؤال بسيط + سؤال متوسط) */
function L(s){return '<span class="ltr">'+s+'</span>'}
function OV(s){return '<span style="text-decoration:overline">'+s+'</span>'}
var FQ={lesson:"الدرس 4-1 · المنصفات في المثلث",tab:"تقويم فردي 4-1",
qs:[
{lvl:"بسيط",q:'النقطة '+L('D')+' تقع على منصف الزاوية '+L('∠ABC')+'، وبُعدها عن الضلع '+L(OV('BA'))+' يساوي '+L('7 cm')+'. ما بُعدها عن الضلع '+L(OV('BC'))+'؟',
 f:'<svg viewBox="0 0 360 200" class="fig"><line x1="40" y1="170" x2="330" y2="170" stroke="#5b2fb0" stroke-width="3"/><line x1="40" y1="170" x2="250" y2="20" stroke="#5b2fb0" stroke-width="3"/><line x1="40" y1="170" x2="330" y2="77.1" stroke="#d98a12" stroke-width="2" stroke-dasharray="7 5"/><circle cx="230" cy="109.1" r="5" fill="#c0392b"/><line x1="230" y1="109.1" x2="230" y2="170" stroke="#c0392b" stroke-width="2.4"/><polyline points="230,158 242,158 242,170" fill="none" stroke="#c0392b" stroke-width="1.8"/><line x1="230" y1="109.1" x2="194.6" y2="59.6" stroke="#c0392b" stroke-width="2.4"/><polyline points="184.8,66.5 191.8,76.3 201.6,69.3" fill="none" stroke="#c0392b" stroke-width="1.8"/><g font-weight="700" font-size="17" fill="#241b3a"><text x="22" y="188">B</text><text x="318" y="190">C</text><text x="252" y="18">A</text><text x="238" y="104">D</text></g><text x="219" y="80" fill="#c0392b" font-weight="700" font-size="15">7 cm</text><text x="236" y="146" fill="#c0392b" font-weight="700" font-size="15">?</text></svg>',
 o:[L('7 cm'),L('14 cm'),L('3.5 cm'),'لا يمكن تحديده'],a:0,
 h:'أي نقطة على منصف الزاوية تبعد المسافة نفسها عن ضلعيها.',
 s:'D على منصف '+L('∠ABC')+' ⇐ بُعدها عن '+L(OV('BC'))+' = بُعدها عن '+L(OV('BA'))+' = '+L('7 cm')},
{lvl:"متوسط",q:'المستقيم '+L('ℓ')+' عمود منصف للقطعة '+L(OV('AB'))+' ويقطعها في '+L('M')+'. إذا كان '+L('AM = 2x + 3')+' و '+L('MB = 4x − 5')+'، فما طول '+L(OV('AB'))+'؟',
 f:'<svg viewBox="0 0 360 170" class="fig"><line x1="40" y1="110" x2="320" y2="110" stroke="#5b2fb0" stroke-width="3"/><line x1="180" y1="15" x2="180" y2="160" stroke="#c0392b" stroke-width="2.4" stroke-dasharray="7 5"/><polyline points="194,110 194,96 180,96" fill="none" stroke="#c0392b" stroke-width="2"/><circle cx="40" cy="110" r="4" fill="#241b3a"/><circle cx="320" cy="110" r="4" fill="#241b3a"/><g font-weight="700" font-size="17" fill="#241b3a"><text x="28" y="134">A</text><text x="316" y="134">B</text><text x="186" y="134">M</text><text x="188" y="28" fill="#c0392b">ℓ</text></g><g font-weight="700" font-size="15" fill="#1f8a9c" text-anchor="middle"><text x="110" y="98">2x + 3</text><text x="250" y="98">4x − 5</text></g></svg>',
 o:['22','11','4','8'],a:0,
 h:'العمود المنصف يمرّ بمنتصف القطعة، أي '+L('AM = MB')+'، ثم '+L('AB = 2AM')+'.',
 s:L('AM = MB')+' ⇐ '+L('2x + 3 = 4x − 5')+' ⇐ '+L('x = 4')+' ⇐ '+L('AM = 11')+' ⇐ '+L('AB = 2 × 11 = 22')}
]};
