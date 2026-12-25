
/* ===== Étape 5 : interface arabe (RTL) pour l'espace client ===== */
(function(){
const AR={'Forme de l’armoire et cahier des charges':'شكل الخزانة ودفتر الشروط','Retirer':'إزالة','Forme initiale de l’armoire':'الشكل الأولي للخزانة','Achat des composants électriques':'شراء المكونات الكهربائية','Distribution générale':'التوزيع العام','Que souhaitez-vous ?':'ماذا تريد؟','Votre panier':'سلة مشترياتك','Envoyer la commande':'إرسال الطلب','Rechercher une pièce':'ابحث عن قطعة','Accueil':'الرئيسية','Devis':'عرض السعر','Armoire':'خزانة','Accueil':'الرئيسية','Armoire':'خزانة','Devis':'عرض السعر',
'Armoires électriques':'الخزائن الكهربائية','Trouvez votre armoire':'اعثر على خزانتك','Tension électrique':'التوتر الكهربائي','Courant d’emploi (A)':'تيار الاستعمال (A)','Courant (A)':'التيار (A)',
'Votre prix':'سعرك','Prix HT':'السعر خارج الرسوم','Total HT':'المجموع خارج الرسوم','Total TTC':'المجموع بالرسوم','Prix unit. HT':'سعر الوحدة خارج الرسوم',
'Copier le résumé':'نسخ الملخص','Vos informations':'معلوماتك','Nom complet':'الاسم الكامل','E-mail (facultatif)':'البريد الإلكتروني (اختياري)','Téléphone':'الهاتف',
'Envoyer la demande':'إرسال الطلب','Télécharger le devis (facture proforma, PDF)':'تحميل عرض السعر (فاتورة شكلية PDF)','Recommandations techniques':'توصيات تقنية',
'Marque des composants':'علامة المكوّنات','Mes demandes précédentes':'طلباتي السابقة','Confirmer la suppression':'تأكيد الحذف','Oui, supprimer':'نعم، احذف',
'Armoire personnalisée':'خزانة مخصصة','Circuit de commande':'دائرة التحكم','Tension de commande':'توتر التحكم','Courant de commande (A)':'تيار التحكم (A)',
'Tension assignée':'التوتر المقنَّن','Courant assigné':'التيار المقنَّن','Incompatibilités :':'عدم التوافق :','Aucune pièce sélectionnée.':'لم تُختر أي قطعة.',
'Aucune pièce disponible pour ces paramètres dans cette catégorie.':'لا توجد قطعة متاحة بهذه المعطيات في هذه الفئة.',
'Actuellement disponible dans cette catégorie :':'المتوفر حالياً في هذه الفئة :',
'En attente':'قيد الانتظار','Acceptée':'مقبول','Refusée':'مرفوض','Archivée':'مؤرشف','Non transmise':'لم يُرسل',
'Distribution principale':'التوزيع الرئيسي','Commande industrielle':'التحكم الصناعي','Démarrage direct':'تشغيل مباشر',
'Aucun disjoncteur ou protection sélectionné.':'لم يُختر أي قاطع أو حماية.','Aucun coffret sélectionné.':'لم يُختر أي صندوق.','Aucun câble sélectionné.':'لم يُختر أي كابل.',
'Ajoutez au moins une pièce à votre armoire personnalisée.':'أضف قطعة واحدة على الأقل إلى خزانتك المخصصة.',
'Corrigez les incompatibilités avant d’envoyer ou de télécharger la facture.':'صحّح حالات عدم التوافق قبل الإرسال أو تحميل الفاتورة.',
'Prix indicatif, sous réserve d’étude technique.':'سعر إرشادي، رهن بالدراسة التقنية.',
'Résumé copié.':'تم نسخ الملخص.','Demande enregistrée et transmise.':'تم تسجيل الطلب وإرساله.','Envoi annulé.':'أُلغي الإرسال.','Demande supprimée.':'تم حذف الطلب.',
'Adresse e-mail invalide.':'عنوان بريد إلكتروني غير صالح.',
'Veuillez saisir votre nom complet et un numéro de téléphone valide.':'يرجى إدخال اسمك الكامل ورقم هاتف صالح.',
'Quantité non disponible : contactez-nous pour de plus grandes quantités.':'الكمية غير متوفرة: اتصل بنا للكميات الأكبر.',
'Vérification anti-robot impossible. Rechargez la page et réessayez.':'تعذّر التحقق من أنك لست روبوتاً. أعد تحميل الصفحة وحاول مجدداً.',
'Vérification anti-robot refusée. Réessayez.':'رُفض التحقق من أنك لست روبوتاً. حاول مجدداً.',
'Trop de tentatives depuis votre connexion. Réessayez dans quelques minutes.':'محاولات كثيرة من اتصالك. حاول بعد بضع دقائق.',
'Impossible de sécuriser l’envoi. Vérifiez votre connexion et réessayez.':'تعذّر تأمين الإرسال. تحقق من اتصالك وحاول مجدداً.',
'Vous avez envoyé trop de demandes à la suite. Réessayez dans quelques minutes.':'أرسلت طلبات كثيرة متتالية. حاول بعد بضع دقائق.',
'Trop de demandes en ce moment. Réessayez dans quelques minutes.':'طلبات كثيرة حالياً. حاول بعد بضع دقائق.',
'Session expirée. Rechargez la page et réessayez.':'انتهت الجلسة. أعد تحميل الصفحة وحاول مجدداً.',
'Service momentanément indisponible (configuration du site incomplète).':'الخدمة غير متاحة مؤقتاً (إعداد الموقع غير مكتمل).',
'Aucun numéro WhatsApp configuré.':'لا يوجد رقم واتساب مُعدّ.','Aucune adresse e-mail de contact n’est configurée.':'لا يوجد بريد إلكتروني للتواصل مُعدّ.',
'Lien copié, ouvrez-le dans votre navigateur.':'تم نسخ الرابط، افتحه في متصفحك.',
'Message copié : collez-le dans votre application e-mail.':'تم نسخ الرسالة: الصقها في تطبيق البريد.',
'Suppression impossible pour le moment (connexion). Réessayez.':'تعذّر الحذف حالياً (الاتصال). حاول مجدداً.',
'Autorisez les fenêtres pop-up pour imprimer la facture.':'اسمح بالنوافذ المنبثقة لطباعة الفاتورة.',
'Impossible de lire l’historique (droits insuffisants).':'تعذّرت قراءة السجل (صلاحيات غير كافية).',
'Base de données indisponible.':'قاعدة البيانات غير متاحة.','Industrial Electrical Solutions':'حلول كهربائية صناعية',
'Le verrouillage mécanique et électrique évite le court-circuit entre phases à l’inversion.':'القفل الميكانيكي والكهربائي يمنع قصر الدائرة بين الأطوار عند عكس الاتجاه.',
'Prévoir une temporisation de 0,5 à 1 s avant l’inversion du sens.':'يُنصح بتأخير من 0,5 إلى 1 ثانية قبل عكس الاتجاه.',
'Inverser deux phases seulement pour changer le sens de rotation.':'اعكس طورين فقط لتغيير اتجاه الدوران.',
'Câble de commande 0,75 mm² (m)':'كابل تحكم 0,75 mm² (م)','OK':'موافق','Marque pour cette catégorie':'علامة هذه الفئة','Votre sélection':'اختيارك','Marque par défaut (modifiable pour chaque catégorie de pièces plus bas)':'العلامة الافتراضية (يمكن تغييرها لكل فئة من القطع أدناه)','Choisissez la catégorie, la tension et le courant, puis appuyez sur « OK » pour voir la disponibilité, la compatibilité et le prix.':'اختر الفئة والتوتر والتيار، ثم اضغط «موافق» لعرض التوفر والتوافق والسعر.'
};
const PH={'Nom complet':'الاسم الكامل','Téléphone':'الهاتف','E-mail (facultatif)':'البريد الإلكتروني (اختياري)'};
const PRE=[['Par défaut (','الافتراضية ('],['Armoire ','خزانة '],['Moteur ','محرك '],['Facture n°','فاتورة رقم '],['Demande de devis','طلب عرض سعر'],['Votre demande','طلبك']];
let lang='fr';try{lang=localStorage.getItem('sdtc_lang')||'fr';}catch(_){}
const adm=()=>location.hash==='#admin';
function tr(s){const t=s.trim();if(!t)return s;let r=AR[t];if(!r)for(const[p,a]of PRE)if(t.startsWith(p)){r=a+t.slice(p.length);break;}return r?s.replace(t,r):s;}
const orig=new WeakMap();
function walk(root){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const p=n.parentNode&&n.parentNode.nodeName;if(p==='SCRIPT'||p==='STYLE')continue;const o=orig.has(n)?orig.get(n):n.nodeValue;const v=tr(o);if(v!==o){if(!orig.has(n))orig.set(n,o);if(n.nodeValue!==v)n.nodeValue=v;}}
 root.querySelectorAll&&root.querySelectorAll('input[placeholder],textarea[placeholder]').forEach(e=>{const k=e.getAttribute('data-fr')||e.placeholder;if(PH[k]){e.setAttribute('data-fr',k);e.placeholder=PH[k];}});}
const obs=new MutationObserver(()=>{if(lang!=='ar')return;obs.disconnect();apply();hook();});
function hook(){['app','toast'].forEach(i=>{const e=document.getElementById(i);if(e)obs.observe(e,{childList:true,subtree:true,characterData:true});});}
function apply(){const on=lang==='ar',d=document.documentElement;d.lang=on?'ar':'fr';d.dir=on?'rtl':'ltr';
 const b=document.getElementById('langbtn');if(b){b.style.display='';b.textContent=on?'Français':'العربية';}
 if(on)['app','toast'].forEach(i=>{const e=document.getElementById(i);if(e)walk(e);});}
function setLang(l){lang=l;try{localStorage.setItem('sdtc_lang',l);}catch(_){}
 if(l==='fr'){obs.disconnect();document.documentElement.lang='fr';document.documentElement.dir='ltr';if(typeof render==='function')render();apply();}
 else{apply();hook();}}
const b=document.createElement('button');b.id='langbtn';b.type='button';b.addEventListener('click',()=>setLang(lang==='ar'?'fr':'ar'));document.body.appendChild(b);
window.addEventListener('hashchange',()=>{setLang(lang);});
apply();hook();
})();
