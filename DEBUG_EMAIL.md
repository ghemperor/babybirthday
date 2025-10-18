# 🔍 DEBUG EMAIL - Tại sao không nhận được email?

## ⚠️ VẤN ĐỀ QUAN TRỌNG:

Tôi thấy trong code bạn đang dùng:
```javascript
emailjs.send('service_7vratk9', 'service_7vratk9', templateParams)
```

**❌ SAI**: Template ID không thể giống Service ID!

**✅ ĐÚNG**: Phải là:
```javascript
emailjs.send('service_7vratk9', 'template_abc123', templateParams)
```

---

## 🔧 CÁCH SỬA:

### Bước 1: Lấy đúng Template ID

1. Vào EmailJS Dashboard
2. Click **"Email Templates"** (menu trái)
3. Click vào template bạn đã tạo
4. Click **"Settings"** tab
5. Copy **Template ID** (VD: `template_abc123`)

**Template ID thường bắt đầu bằng `template_`**

### Bước 2: Sửa code

Mở `script.js`, tìm dòng (~706):
```javascript
emailjs.send('service_7vratk9', 'template_YOUR_TEMPLATE_ID', templateParams)
```

Thay `template_YOUR_TEMPLATE_ID` bằng Template ID thật của bạn.

---

## 🧪 CÁCH KIỂM TRA:

### 1. Mở Console (F12)

Khi quay xong 2 lượt, bạn sẽ thấy:

**Nếu thành công:**
```
✅ EmailJS initialized successfully
📧 Starting email send process...
📧 Email params: {to_email: "tridizai@gmail.com", ...}
✅ Email sent successfully! {status: 200, text: "OK"}
```

**Nếu lỗi:**
```
❌ Email failed: {status: 400, text: "Template not found"}
```

### 2. Các lỗi thường gặp:

#### Lỗi: "Template not found"
**Nguyên nhân**: Template ID sai
**Cách sửa**: Kiểm tra lại Template ID trong EmailJS Dashboard

#### Lỗi: "Service not found"
**Nguyên nhân**: Service ID sai
**Cách sửa**: Kiểm tra lại Service ID trong Email Services

#### Lỗi: "Public key is required"
**Nguyên nhân**: Public Key chưa được init
**Cách sửa**: Kiểm tra dòng `emailjs.init("...")`

#### Lỗi: "Unauthorized"
**Nguyên nhân**: Public Key sai
**Cách sửa**: Lấy lại Public Key từ Account → API Keys

---

## 📋 CHECKLIST:

- [ ] Public Key đã điền đúng (dòng ~678)
- [ ] Service ID đã điền đúng (dòng ~706)
- [ ] Template ID đã điền đúng (dòng ~706) - **KHÁC** Service ID
- [ ] Template đã tạo trong EmailJS Dashboard
- [ ] Template có các biến: `{{to_email}}`, `{{dish_1}}`, `{{dish_2}}`, `{{timestamp}}`
- [ ] Gmail Service đã kết nối với tridizai@gmail.com
- [ ] Đã refresh trang sau khi sửa code (Ctrl + F5)

---

## 🎯 TEST NHANH:

### Test 1: Kiểm tra EmailJS đã load chưa

Mở Console (F12), gõ:
```javascript
typeof emailjs
```

**Kết quả mong đợi**: `"object"`
**Nếu**: `"undefined"` → EmailJS chưa load, kiểm tra thẻ script trong HTML

### Test 2: Kiểm tra init

Gõ trong Console:
```javascript
emailjs
```

**Kết quả mong đợi**: Hiển thị object với các method như `send`, `init`

### Test 3: Test gửi email thủ công

Gõ trong Console (sau khi quay xong 2 lượt):
```javascript
emailjs.send('service_7vratk9', 'template_YOUR_TEMPLATE_ID', {
    to_email: 'tridizai@gmail.com',
    to_name: 'Test',
    dish_1: 'Test món 1',
    dish_2: 'Test món 2',
    timestamp: new Date().toLocaleString('vi-VN'),
    message: 'Test message'
}).then(
    response => console.log('✅ Success:', response),
    error => console.error('❌ Error:', error)
);
```

**Thay `template_YOUR_TEMPLATE_ID`** bằng Template ID thật!

---

## 📧 KIỂM TRA EMAIL:

1. **Đợi 1-2 phút** (email có thể chậm)
2. Kiểm tra **Inbox** của tridizai@gmail.com
3. Kiểm tra **Spam/Junk folder**
4. Kiểm tra **All Mail**

---

## 🆘 VẪN KHÔNG ĐƯỢC?

### Phương án dự phòng:

Tôi đã thêm fallback: Nếu email fail, kết quả sẽ tự động copy vào clipboard.

Bạn có thể:
1. Paste vào notepad
2. Hoặc cô ấy chụp màn hình gửi cho bạn
3. Hoặc dùng Google Forms (xem SETUP_EMAIL.md)

---

## 💡 GỢI Ý:

Nếu bạn gửi cho tôi:
1. Screenshot Console (F12) khi quay xong
2. Service ID và Template ID bạn đang dùng

Tôi có thể giúp debug chính xác hơn!
