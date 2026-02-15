# حل خطأ 403 Forbidden

## 🔍 أسباب الخطأ

خطأ 403 يعني أن Nginx لا يستطيع الوصول للملفات. الأسباب الشائعة:

1. مشكلة في صلاحيات الملفات
2. Nginx لا يعمل على المجلد الصحيح
3. التطبيق لا يعمل على Port 3000
4. مشكلة في إعدادات Nginx

## ✅ خطوات الحل

### الخطوة 1: التحقق من حالة التطبيق

عبر SSH في ServerAvatar:

```bash
# التحقق من حالة PM2
pm2 status

# إذا لم يكن يعمل، شغله
pm2 start ecosystem.config.js

# عرض السجلات
pm2 logs project-manager
```

### الخطوة 2: إصلاح صلاحيات الملفات

```bash
cd /home/username/my-app  # استبدل username

# تغيير المالك (استبدل username باسم المستخدم الخاص بك)
sudo chown -R username:username .

# إعطاء صلاحيات مناسبة
chmod -R 755 .
chmod 644 .env.local
```

### الخطوة 3: إعداد Nginx الصحيح

في ServerAvatar > Domains > Domain Settings > Reverse Proxy:

```nginx
server {
    listen 80;
    server_name 91.98.150.167;  # أو نطاقك

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### الخطوة 4: التحقق من Port 3000

```bash
# هل Port 3000 مشغول؟
sudo netstat -tulpn | grep 3000

# أو
sudo lsof -i :3000
```

إذا كان مشغولاً:
```bash
# إيقاف العملية
sudo kill -9 <PID>

# إعادة تشغيل التطبيق
pm2 restart project-manager
```

### الخطوة 5: إعادة تشغيل الخدمات

```bash
# إعادة تشغيل Nginx
sudo systemctl restart nginx

# أو في ServerAvatar
# Services > Nginx > Restart

# التحقق من إعدادات Nginx
sudo nginx -t
```

### الخطوة 6: التحقق من السجلات

```bash
# سجلات Nginx
sudo tail -f /var/log/nginx/error.log

# سجلات التطبيق
pm2 logs project-manager
```

## 🛠️ الحل السريع (One-liner)

انسخ والصق هذا في SSH:

```bash
cd /home/username/my-app && \
sudo chown -R $USER:$USER . && \
chmod -R 755 . && \
pm2 restart project-manager && \
sudo systemctl restart nginx
```

## ✅ قائمة التحقق

- [ ] التطبيق يعمل: `pm2 status`
- [ ] Port 3000 مفتوح: `sudo lsof -i :3000`
- [ ] صلاحيات الملفات صحيحة: `ls -la`
- [ ] Nginx يعمل: `sudo systemctl status nginx`
- [ ] إعدادات Nginx صحيحة: `sudo nginx -t`

## 📞 إذا استمر الخطأ

1. ارسل لي سجلات الأخطاء:
```bash
pm2 logs project-manager --lines 50
```

2. وأيضاً سجلات Nginx:
```bash
sudo tail -20 /var/log/nginx/error.log
```

## 🎯 الحل الأكثر شيوعاً

في الغالب المشكلة هي أن Nginx يحاول الوصول لملفات static بدلاً من التوجيه للـ Port 3000.

تأكد من:
1. التطبيق يعمل على Port 3000
2. Reverse Proxy في Nginx يشير إلى `http://127.0.0.1:3000`
3. لا يوجد `root` أو `try_files` في إعدادات Location
