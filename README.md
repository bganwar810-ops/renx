# Sarl Novo Transit - نظام العبور الجمركي

## 🚀 المميزات الجديدة

### 🔒 نظام الحماية المتقدم 2026

- **تشفير كلمات المرور**: استخدام SHA-256 مع Salt
- **حماية من XSS**: تنظيف وتعقيم جميع المدخلات
- **Rate Limiting**: منع الهجمات القائمة على القوة الغاشمة
- **CSRF Protection**: حماية من هجمات CSRF
- **Input Validation**: التحقق من صحة جميع المدخلات
- **Secure Session Management**: إدارة جلسات آمنة
- **Content Security Policy**: رؤوس أمان متقدمة

### 👨‍💻 نظام حسابات المطورين

- **تسجيل حساب مطور**: إنشاء حساب مطور بسهولة
- **API Keys Management**: إدارة مفاتيح API
- **Developer Dashboard**: لوحة تحكم للمطورين
- **API Documentation**: وثائق API مدمجة

### 🌐 استضافة Netlify

- **netlify.toml**: إعدادات Netlify محسّنة
- **_redirects**: توجيهات SPA
- **Security Headers**: رؤوس أمان مدمجة
- **Caching**: تحسين الأداء

## 📁 هيكل المشروع

```
.
├── index.html          # الصفحة الرئيسية
├── script.js           # JavaScript الرئيسي
├── security.js         # نظام الحماية
├── styles.css          # الأنماط
├── netlify.toml        # إعدادات Netlify
├── _redirects          # توجيهات Netlify
└── README.md           # هذا الملف
```

## 🔐 ميزات الأمان

### 1. تشفير كلمات المرور
- استخدام Web Crypto API مع SHA-256
- Salt عشوائي لكل مستخدم
- لا يتم تخزين كلمات المرور كنص عادي

### 2. حماية من XSS
- تنظيف جميع المدخلات
- Escape HTML characters
- Content Security Policy

### 3. Rate Limiting
- 5 محاولات كل 15 دقيقة
- منع هجمات Brute Force
- إعادة تعيين تلقائية

### 4. Input Validation
- التحقق من صحة البريد الإلكتروني
- التحقق من صحة أرقام الهواتف
- فحص قوة كلمة المرور

## 👨‍💻 نظام المطورين

### إنشاء حساب مطور

1. انتقل إلى قسم "حساب المطور"
2. املأ النموذج:
   - اسم الشركة/المشروع
   - البريد الإلكتروني
   - الموقع الإلكتروني (اختياري)
   - وصف المشروع
3. وافق على شروط الاستخدام
4. سيتم إنشاء مفتاح API تلقائياً

### إدارة API Keys

- عرض جميع المفاتيح
- إنشاء مفاتيح جديدة
- نسخ المفاتيح
- حذف المفاتيح

### وثائق API

```
GET /api/orders
POST /api/orders
```

## 🚀 النشر على Netlify

### الطريقة 1: عبر GitHub

1. ارفع المشروع إلى GitHub
2. اذهب إلى [Netlify](https://netlify.com)
3. اضغط "New site from Git"
4. اختر المستودع
5. Netlify سيكتشف الإعدادات تلقائياً

### الطريقة 2: عبر Netlify CLI

```bash
# تثبيت Netlify CLI
npm install -g netlify-cli

# تسجيل الدخول
netlify login

# نشر المشروع
netlify deploy --prod
```

### الطريقة 3: Drag & Drop

1. اذهب إلى [Netlify Drop](https://app.netlify.com/drop)
2. اسحب مجلد المشروع
3. انتظر النشر

## ⚙️ الإعدادات

### Security Headers

يتم تطبيق الرؤوس التالية تلقائياً:

- `X-Frame-Options: DENY`
- `X-Content-Type-Options: nosniff`
- `X-XSS-Protection: 1; mode=block`
- `Strict-Transport-Security`
- `Content-Security-Policy`

### Caching

- HTML: 1 ساعة
- CSS/JS: 1 سنة
- الصور: حسب Netlify

## 🔧 التطوير المحلي

1. افتح `index.html` في المتصفح
2. أو استخدم خادم محلي:

```bash
# Python
python -m http.server 8000

# Node.js
npx serve
```

## 📝 ملاحظات مهمة

### الأمان

- هذا المشروع يستخدم localStorage للتخزين المحلي
- في الإنتاج الحقيقي، استخدم خادم backend
- كلمات المرور مشفرة محلياً فقط
- API Keys محلية ولا تعمل مع خادم حقيقي

### Netlify Functions

لإضافة وظائف حقيقية، يمكنك استخدام Netlify Functions:

```javascript
// netlify/functions/api.js
exports.handler = async (event, context) => {
  // API logic here
}
```

## 🆘 الدعم

للمساعدة أو الاستفسارات:
- البريد: info@novotransit.dz
- الموقع: [Sarl Novo Transit](#)

## 📄 الترخيص

© 2024-2026 Sarl Novo Transit. جميع الحقوق محفوظة.

---

**تم التطوير باستخدام أحدث معايير الأمان لعام 2026**

