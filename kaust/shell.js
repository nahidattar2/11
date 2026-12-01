/* الترويسة والتذييل المشتركان */
(function(){var back=location.pathname.match(/index\.html$|\/kaust\/?$/)?'':'<a class="back" href="index.html">🏠 الرئيسية: رحلة الموهوبات</a>';
var H='<header class="mast"><div class="mrow"><span class="lg"><img src="logo-school-white.png?v=4" alt="وزارة التعليم – أكاديمية طويق"></span>'+
'<div class="mt"><b>مدرسة الموهوبات التقنية الثانوية · مكة المكرمة</b><span>إعداد معلمة الرياضيات: <em>ناهد علي عطار</em></span></div>'+
'<span class="lg k"><img src="logo-kaust.png?v=4" alt="KAUST"></span></div><div class="stripe"><i></i><i></i><i></i><i></i></div>'+(back?'<div class="mback noprint">'+back+'</div>':'')+'</header>';
var F='<footer class="foot"><div class="sig"><div><small>معلمة الرياضيات</small><b>ناهد علي عطار</b></div><div><small>منسقة الموهوبات</small><b>سحر الحارثي</b></div><div><small>مديرة المدرسة</small><b>هناء بسيوني</b></div></div>'+
'<p>صفحة تدريبية من مدرسة الموهوبات التقنية الثانوية لإعداد الطالبات لمسابقة كاوست للرياضيات، وليست صادرة عن جامعة الملك عبدالله للعلوم والتقنية.</p></footer>';
var h=document.getElementById("hdr"),f=document.getElementById("ftr");if(h)h.outerHTML=H;if(f)f.outerHTML=F})();
