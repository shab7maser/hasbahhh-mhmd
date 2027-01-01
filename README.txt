حساب الفاقد — ملفات الرفع على GitHub Pages
==========================================

الخطوات (٤ خطوات):

١) اعمل ريبو جديد على GitHub باسم مثلاً: hasr-lost — واختار Public.
٢) ارفع الملفات اللي في الفولدر ده كلها في "روت" الريبو (Add file ← Upload files ← Commit changes).
   الملفات: index.html · manifest.webmanifest · sw.js · icon-192.png · icon-512.png · دليل حساب الفاقد.html · README.txt
٣) من الريبو: Settings ← Pages ← تحت "Build and deployment":
   Source = Deploy from a branch · Branch = main · Folder = / (root) ← Save.
٤) استنى دقيقة، وبعدين افتح اللينك ده على الموبايل من Chrome (أو Safari):
   https://USERNAME.github.io/hasr-lost/
   (بدّل USERNAME باسمك على GitHub، و hasr-lost باسم الريبو لو غيّرته)
   ولما الصفحة تفتح: من قائمة Chrome (⋮) ← "تثبيت التطبيق" أو "إضافة إلى الشاشة الرئيسية".

ملاحظات مهمة:
- الملفات لازم تفضل في روت الريبو مش جوه فولدر، عشان المسارات النسبية (./) تشتغل.
- الـ sw.js بيشتغل على ريبو الحاسبة ده بس ومش بيمس أي حاجة برّاه على نفس الدومين، ومش بيمسح غير كاشاته هو (hasr-lost-*).
- البرنامج بيشتغل أوفلاين بعد أول فتحة، لأن الـ sw.js بيحفظ الملفات على الجهاز.
- لو غيّرت الملفات بعدين: غيّر رقم النسخة في أول sw.js من hasr-lost-v4 لـ hasr-lost-v5، وإلا المتصفح هيفضل يعرض النسخة القديمة.
- البيانات بتتحفظ على جهازك بس (مش على GitHub ولا أي سيرفر). خد نسخة احتياطية من جوه البرنامج كل فترة.
- لو Chrome قال إن المانيفست مش مقروء (نادر): غيّر اسم manifest.webmanifest لـ manifest.json، وعدّل في index.html سطر <link rel="manifest" href="./manifest.webmanifest"> لنفس الاسم الجديد.
