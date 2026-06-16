# 🚗 سوق السيارات السوري للسيارات وقطع الغيار (Syrian Auto Market)

منصة رقمية متكاملة لبيع وتصفح السيارات المستعملة والجديدة، بالإضافة إلى قطع الغيار الأصلية في السوق السورية (دمشق، حلب، حمص، اللاذقية وغيرهم). تم تصميم هذه المنصة لتوفير أقصى درجات الاستقرار والثقة في البيانات من خلال هيكلية قوية مقاومة لمشاكل خوادم الاستضافة اللامركزية مثل Vercel.

---

## 🌟 الميزات الأساسية للمشروع

### 1. الكتل الثابتة للبيانات والصور (Static Integrity)
مبني على مفهوم **الكتل الثابتة المغلقة** لمنع تضارب الصور والبيانات:
- ربط دقيق 100% بين المركبة/القطعة ووصفها التقني ومسار صورتها المحلي.
- تخزين الصور والوسائط كأصول ثابتة في مجلد `public/images/` مما يحميها تماماً من الاختفاء أو الحذف النهائي عند الرفع على Vercel أو العمل في بيئات Serverless/Docker.

### 2. واجهة مستخدم احترافية بالكامل (Tailwind CSS & Lucide Icons)
- نظام بحث متطور وفلاتر متقدمة حسب (المدينة، السعر، النظافة، والنوع).
- تفاصيل تظهر بلمسة عصرية مع حاسبة ذكية مدمجة لتحويل الأسعار بشكل مباشر وفوري بين الدولار الأمريكي (USD) والليرة السورية (SYP) بحسب السعر المتداول محلياً (1 USD = 14,000 SYP).
- لوحات تحكم متقدمة لإدارة وعرض المنتجات للوكلاء والمشرفين (Admins & Sellers).

### 3. خبير الذكاء الاصطناعي "عمران" (AI Advisor Tool)
- دردشة ذكية تفاعلية مدمجة مدعومة بالكامل بـ Gemini API (عبر خادم آمن Server-Side لضمان إخفاء المفاتيح السرية).
- في حالة عدم توفر مفتاح ترخيص الذكاء الاصطناعي، توجد آلية تراجع ذكية (Offline Fallback Level) تمكن الزوار من الحصول على استجابات فورية ومعلومات دقيقة عن السوق السورية وإجراءات الفراغ من قاعدة بيانات محلية مدمجة دون توقف الخدمة.

---

## 📁 هيكلية مجلدات المشروع (Design System Structure)

```bash
├── public/
│   └── images/                       # مجلد الصور الثابتة (أصول الموقع الأساسية)
│       ├── air_filter_nano.jpg       # فلتر هواء أصلي - منقي نانو
│       ├── brake_pads_premium.jpg    # فحمات فرامل - بريميوم جولد
│       ├── hydraulic_absorbers.jpg   # مساعدات هيدروليكية - غاز زيتي
│       ├── hyundai_verna.jpg         # Hyundai Accent Verna
│       ├── kia_picanto.jpg           # Kia Picanto
│       ├── mitsubishi_lancer_puma.jpg # Mitsubishi Lancer Puma (بومة)
│       ├── hyundai_elantra_md.jpg    # Hyundai Elantra MD
│       ├── nissan_sunny_classic.jpg  # Nissan Sunny Classic
│       ├── kia_rio_hatchback.jpg     # Kia Rio Hatchback
│       ├── kia_sorento.jpg           # Kia Sorento
│       ├── chevrolet_optra.jpg       # Chevrolet Optra
│       └── suzuki_swift.jpg          # Suzuki Swift
├── src/
│   ├── data.json                     # قاعدة البيانات المحلية الثابتة المانعة للتضارب (12 منتج أصلي)
│   ├── App.tsx                       # الكود المصدري لواجهة الموقع التفاعلية (React)
│   ├── main.tsx                      # نقطة الدخول الأساسية لمشاهدة الـ SPA
│   ├── types.ts                      # تعريف الكينونات البرمجية والأنواع (TypeScript Schema Types)
│   └── index.css                     # التنسيقات وتجهيز خطوط الـ Web Fonts و Tailwind CSS
├── server.ts                         # خادم Express الآمن والداعم لـ Vite Middleware و Gemini API
├── vite.config.ts                    # إعدادات أداة بناء Vite
├── tailwind.config.js                # إعدادات مفسر ومكتبة Tailwind CSS
├── tsconfig.json                     # إعدادات المترجم الصارم للغة TypeScript
└── package.json                      # مدير الحزم والاعتماديات ونصوص التشغيل والبناء والإنتاج
```

---

## 🔗 دليل مطابقة البيانات والصور حرفياً في `data.json`

تلتزم المنصة بدليل الربط المغلق التالي لتجنب تضارب الصور:

| اسم المنتج أو السيارة برمجياً | المسار الحرفي للصورة داخل المجلد |
| :--- | :--- |
| **Brake Pads - Premium Gold**<br>(فحمات فرامل - بريميوم جولد) | `/images/brake_pads_premium.jpg` |
| **Original Paper Air Filter**<br>(فلتر هواء أصلي - منقي نانو) | `/images/air_filter_nano.jpg` |
| **Gas Suspension Shock Absorbers**<br>(مساعدات هيدروليكية - غاز زيتي) | `/images/hydraulic_absorbers.jpg` |
| **Hyundai Accent Verna** | `/images/hyundai_verna.jpg` |
| **Kia Picanto** | `/images/kia_picanto.jpg` |
| **Mitsubishi Lancer Puma (بومة)** | `/images/mitsubishi_lancer_puma.jpg` |
| **Hyundai Elantra MD** | `/images/hyundai_elantra_md.jpg` |
| **Nissan Sunny Classic** | `/images/nissan_sunny_classic.jpg` |
| **Kia Rio Hatchback** | `/images/kia_rio_hatchback.jpg` |
| **Kia Sorento** | `/images/kia_sorento.jpg` |
| **Chevrolet Optra** | `/images/chevrolet_optra.jpg` |
| **Suzuki Swift** | `/images/suzuki_swift.jpg` |

---

## 🚀 كيفية الرفع والتشغيل على منصة Vercel للتفوق ودمج الميزات

لرفع المشروع بنجاح وضمان حماية بياناتك وصورك وملفاتك الثابتة بشكل مستقر:

### 1. إعداد هيكلية الاستجابة للصور
مسارات الصور تبدأ بـ `/images/` (على سبيل المثال: `/images/hyundai_verna.jpg`). في نظام Vercel، يتم تلقائياً نقل محتويات مجلد `/public` لتصبح في جذر الوصول العام للموقع، وبالتالي تظل الروابط تعمل بكفاءة 100% دون أي فرصة لحدوث روابط مكسورة (Broken Links).

### 2. آلية تخزين البيانات الهجينة (Hybrid Storage Strategy)
- **في بيئة التطوير المحلية:** يقوم الخادم بحفظ أي سيارات أو قطع مضافة حديثاً عبر مستخدمي المنصة بشكل مباشر داخل ملف `src/data.json` لتتمكن من الاحتفاظ بالبيانات الثابتة على جهازك بأمان.
- **في بيئة Vercel السحابية (Serverless):** بما أن المجلدات السحابية تكون للقراءة فقط (`Read-Only Filesystem`)، فقد تم تصميم التطبيق ليتعرف تلقائياً على فشل كتابة الملفات على القرص الصلب، ويفعل فوراً خط دفاع بديل ومحصن عبر `localStorage` للمتصفح. هذا يضمن إمكانية تجربة إضافة السيارات والتحكم وحذفها بسلاسة تامة دون حدوث كراش في المعماريّة.

### 3. إعداد متغيرات البيئة على Vercel
الخادم يتعامل بذكاء مع مفاتيح الـ API. عند رفع المشروع، تأكد من إضافة المتغير البيئي الآمن التالي في إعدادات لوحة التحكم الخاصة بـ Vercel (`Environment Variables`):

```env
GEMINI_API_KEY=your_actual_gemini_api_key_here
```

*ملاحظة: لا تقم أبداً بوضع لاحقة `VITE_` أمام هذا المتغير لضمان عدم تسريبه لمتصفحات الزوار وحفظ طبقة الأمان بنسبة 100%.*

---

## 🖥️ التشغيل والتطوير المحلي

لتشغيل المشروع محلياً وبنائه:

1. قم بتنزيل وتثبيت الحزم الأساسية:
   ```bash
   npm install
   ```

2. شغل سيرفر التطوير التفاعلي الكامل (Full-Stack Mode):
   ```bash
   npm run dev
   ```

3. للمحاكاة واختبار عملية البناء للإنتاج الفعلي قبل الرفع لـ Vercel:
   ```bash
   npm run build
   ```

4. تشغيل نسخة الإنتاج المحلية بعد البناء:
   ```bash
   npm run start
   ```

---

سوق السيارات السوري - صُنع ليدوم بثبات وأناقة فائقة طوال دورتي الحياة البرمجية والتسويقية.
