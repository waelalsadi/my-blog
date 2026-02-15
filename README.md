# مدير المشاريع الذكي

نظام إدارة مشاريع متكامل مع ذكاء اصطناعي لمساعدتك في كتابة المحتوى التسويقي وإدارة مشاريعك.

## ✨ المميزات

### 🤖 ذكاء اصطناعي متكامل
- تكامل مع OpenRouter (GPT-4, Claude, وغيرها)
- مساعد ذكي للمحادثة يعرف تفاصيل مشروعك
- توليد محتوى تسويقي تلقائي
- اقتراح أقسام الموقع بالذكاء الاصطناعي

### 📋 إدارة المشاريع
- إنشاء ومتابعة مشاريع متعددة
- تتبع حالة المشروع (نشط/مكتمل/مؤرشف)
- تخزين بيانات العميل والمشروع

### 📝 محرر غني (Rich Text Editor)
- محرر نصوص متقدم مشابه لـ Notion
- تنسيق النصوص، العناوين، القوائم
- دعم RTL للغة العربية

### 📁 إدارة الملفات
- رفع ملفات متنوعة (صور، PDF، Word)
- إضافة نصوص وملاحظات
- تخزين على Cloudinary

### 💬 محادثات ذكية
- شاتbot يعرف كل تفاصيل مشروعك
- يحلل الملفات والبيانات
- يساعد في كتابة المحتوى

### 🏗️ بنية What/Who/Why/How
- إطار تحليل تسويقي شامل
- تحديد العميل المثالي
- تحليل المشكلة والحل
- استراتيجية التسويق

## 🚀 التقنيات المستخدمة

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **UI Components**: shadcn/ui
- **Database**: MySQL + Prisma ORM
- **Authentication**: NextAuth.js
- **AI**: OpenRouter API
- **File Storage**: Cloudinary
- **Drag & Drop**: @dnd-kit

## 📦 التثبيت

### 1. استنساخ المشروع
```bash
git clone https://github.com/username/project-manager.git
cd project-manager
```

### 2. تثبيت الاعتماديات
```bash
npm install
```

### 3. إعداد متغيرات البيئة
أنشئ ملف `.env.local`:

```env
# Cloudinary Credentials
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Database
DATABASE_URL="mysql://username:password@host:port/database"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key"

# OpenRouter (للذكاء الاصطناعي)
# احصل على مفتاح من: https://openrouter.ai/keys
```

### 4. إعداد قاعدة البيانات
```bash
npx prisma generate
npx prisma db push
```

### 5. تشغيل التطبيق
```bash
npm run dev
```

افتح [http://localhost:3000](http://localhost:3000)

## 📝 الاستخدام

### إنشاء حساب جديد
1. اذهب إلى `/register`
2. أدخل اسمك والبريد وكلمة المرور
3. اضغط "إنشاء الحساب"

### إنشاء مشروع
1. سجل الدخول
2. اضغط "مشروع جديد"
3. أدخل بيانات المشروع والعميل

### استخدام الذكاء الاصطناعي
1. اذهب إلى إعدادات الذكاء الاصطناعي (⚙️)
2. أدخل مفتاح OpenRouter
3. اختبر الاتصال
4. استخدم في أي قسم

### إضافة أقسام للموقع
1. افتح مشروع
2. اذهب لتبويب "الأقسام"
3. استخدم "توليد أقسام بالذكاء الاصطناعي"
4. اختر الأقسام المناسبة

## 🔧 النشر

### بناء للإنتاج
```bash
npm run build
npm start
```

### متطلبات الخادم
- Node.js 18+
- MySQL 8+
- متغيرات البيئة مهيأة

## 🤝 المساهمة

نرحب بالمساهمات! الرجاء:
1. عمل Fork للمشروع
2. إنشاء فرع للميزة الجديدة
3. إرسال Pull Request

## 📄 الترخيص

هذا المشروع مرخص بموجب [MIT License](LICENSE)

## 👨‍💻 المطور

تم تطوير هذا المشروع بـ ❤️ لمساعدة المسوّقين ومديري المشاريع.

---

<div align="center">
  <p>صنع باستخدام Next.js + AI</p>
</div>
