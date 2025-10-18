# Hướng Dẫn Setup Email Tự Động - CHI TIẾT

## 📧 HƯỚNG DẪN TỪNG BƯỚC LẤY PUBLIC_KEY

### Bước 1: Đăng ký EmailJS (2 phút)

1. Truy cập: **https://www.emailjs.com/**
2. Click nút **"Sign Up"** (góc trên bên phải)
3. Chọn **"Sign up with Google"** hoặc nhập email
4. Xác nhận email (check hộp thư)
5. Đăng nhập vào Dashboard

---

### Bước 2: Lấy PUBLIC KEY (30 giây)

1. Sau khi đăng nhập, bạn sẽ thấy Dashboard
2. Click vào **"Account"** (góc trên bên phải, icon người dùng)
3. Chọn **"General"** tab (hoặc đã mở sẵn)
4. Kéo xuống phần **"API Keys"**
5. Bạn sẽ thấy **"Public Key"** - đây là chuỗi ký tự dạng: `abcd1234efgh5678`
6. Click **"Copy"** để copy Public Key

**📍 Vị trí chính xác:**
```
Dashboard → Account (góc phải) → General → API Keys → Public Key
```

**Ví dụ Public Key:**
```
abcd1234efgh5678
```

---

### Bước 3: Tạo Email Service (1 phút)

1. Quay lại Dashboard
2. Click **"Email Services"** (menu bên trái)
3. Click **"Add New Service"**
4. Chọn **"Gmail"** (hoặc email provider bạn dùng)
5. Click **"Connect Account"**
6. Đăng nhập Gmail: **tridizai@gmail.com**
7. Cho phép EmailJS truy cập
8. Đặt tên service (ví dụ: "Gmail Service")
9. Click **"Create Service"**
10. **Copy Service ID** (dạng: `service_abc123`)

**📍 Service ID ở đâu:**
```
Email Services → [Tên service bạn vừa tạo] → Service ID
```

---

### Bước 4: Tạo Email Template (2 phút)

1. Click **"Email Templates"** (menu bên trái)
2. Click **"Create New Template"**
3. Điền thông tin:

**Template Name:** `spin_wheel_result`

**Subject:** 
```
Kết quả vòng quay món ăn 🍜
```

**Content (Body):**
```
Chào anh!

Em bé vừa quay xong vòng quay món ăn và chọn được 2 món:

1. {{dish_1}}
2. {{dish_2}}

Thời gian: {{timestamp}}

---
Ghi chú: {{message}}

💕 Nhớ nấu cho em nha!
```

**From Name:** `Vòng Quay Món Ăn`
**From Email:** (để mặc định)
**To Email:** `{{to_email}}`

4. Click **"Save"**
5. **Copy Template ID** (dạng: `template_xyz789`)

**📍 Template ID ở đâu:**
```
Email Templates → [Template bạn vừa tạo] → Settings → Template ID
```

---

### Bước 5: Cập nhật Code (1 phút)

Mở file **`script.js`**, tìm và thay đổi:

**1. Thay PUBLIC_KEY (dòng ~330):**
```javascript
// TÌM DÒNG NÀY:
emailjs.init("YOUR_PUBLIC_KEY");

// THAY BẰNG:
emailjs.init("abcd1234efgh5678"); // Thay bằng Public Key của bạn
```

**2. Thay SERVICE_ID và TEMPLATE_ID (dòng ~360):**
```javascript
// TÌM DÒNG NÀY:
emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams)

// THAY BẰNG:
emailjs.send('service_abc123', 'template_xyz789', templateParams)
// Thay service_abc123 bằng Service ID của bạn
// Thay template_xyz789 bằng Template ID của bạn
```

**3. Bỏ comment (dòng ~355-365):**
```javascript
// TÌM ĐOẠN CODE NÀY (có /* và */):
/*
emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams)
    .then(function(response) {
        console.log('Email sent successfully!', response);
        updateEmailStatus('✅ Đã gửi kết quả về email của anh!', 'success');
    }, function(error) {
        console.log('Email failed...', error);
        sendViaWebhook(templateParams);
    });
*/

// XÓA /* Ở TRÊN VÀ */ Ở DƯỚI, GIỮ LẠI CODE BÊN TRONG
```

---

## 📝 TÓM TẮT - 3 THÔNG TIN CẦN LẤY:

| Thông tin | Lấy ở đâu | Ví dụ |
|-----------|-----------|-------|
| **Public Key** | Account → General → API Keys | `abcd1234efgh5678` |
| **Service ID** | Email Services → [Service] → Service ID | `service_abc123` |
| **Template ID** | Email Templates → [Template] → Template ID | `template_xyz789` |

---

## 🎯 SAU KHI SETUP XONG:

1. **Lưu file script.js**
2. **Refresh trang web** (Ctrl + F5)
3. **Test**: Quay 2 lượt
4. **Kiểm tra email**: tridizai@gmail.com

---

## ⚠️ LƯU Ý:

- EmailJS miễn phí: **200 emails/tháng**
- Nếu vượt quá, cần nâng cấp hoặc đợi tháng sau
- Email có thể mất 1-2 phút để đến
- Kiểm tra cả **Spam folder** nếu không thấy email

---

## 🆘 NẾU GẶP LỖI:

**Lỗi: "Public Key is required"**
→ Chưa thay YOUR_PUBLIC_KEY

**Lỗi: "Service not found"**
→ Service ID sai hoặc chưa tạo service

**Lỗi: "Template not found"**
→ Template ID sai hoặc chưa tạo template

**Không nhận được email:**
→ Kiểm tra Spam folder
→ Kiểm tra quota (200 emails/tháng)
→ Xem Console log (F12) để debug

### Cách 2: Sử dụng Google Forms (Đơn giản hơn)

1. **Tạo Google Form**:
   - Truy cập: https://forms.google.com/
   - Tạo form mới với các field:
     - Món 1
     - Món 2
     - Thời gian

2. **Lấy Form URL**:
   - Click "Send" → Link
   - Copy link

3. **Setup auto-submit**:
   - Cập nhật code để submit form tự động
   - Bạn sẽ nhận email notification từ Google Forms

### Cách 3: Webhook (Nâng cao)

Nếu bạn có server riêng, có thể setup webhook endpoint để nhận POST request với kết quả.

## Lưu ý:
- Hiện tại code đã sẵn sàng, chỉ cần setup EmailJS là hoạt động ngay
- Không cần setup cũng vẫn có thể xem kết quả qua clipboard
- Email sẽ được gửi tự động sau khi quay xong 2 lượt

## Test:
1. Mở trang web
2. Quay 2 lần
3. Kiểm tra email tridizai@gmail.com
4. Hoặc paste từ clipboard để xem kết quả
