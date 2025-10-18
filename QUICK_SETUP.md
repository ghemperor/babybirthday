# ⚡ HƯỚNG DẪN NHANH - 5 PHÚT

## Bước 1: Đăng ký EmailJS
1. Vào: https://www.emailjs.com/
2. Click **"Sign Up"** → Đăng ký bằng Google
3. Xác nhận email

## Bước 2: Lấy Public Key
1. Click **Account** (góc phải)
2. Kéo xuống **"API Keys"**
3. Copy **Public Key** (dạng: `abcd1234efgh5678`)

## Bước 3: Tạo Gmail Service
1. Click **"Email Services"** (menu trái)
2. Click **"Add New Service"** → Chọn **Gmail**
3. Đăng nhập Gmail: `tridizai@gmail.com`
4. Copy **Service ID** (dạng: `service_abc123`)

## Bước 4: Tạo Template
1. Click **"Email Templates"** (menu trái)
2. Click **"Create New Template"**
3. Điền:
   - **Subject**: `Kết quả vòng quay món ăn 🍜`
   - **Content**: 
   ```
   Em bé chọn được:
   1. {{dish_1}}
   2. {{dish_2}}
   Thời gian: {{timestamp}}
   ```
   - **To Email**: `{{to_email}}`
4. Save và copy **Template ID** (dạng: `template_xyz789`)

## Bước 5: Cập nhật Code
Mở `script.js`, tìm và sửa 3 chỗ:

### Chỗ 1 (dòng ~330):
```javascript
emailjs.init("YOUR_PUBLIC_KEY");
```
→ Thay `YOUR_PUBLIC_KEY` bằng Public Key của bạn

### Chỗ 2 (dòng ~360):
```javascript
emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams)
```
→ Thay `YOUR_SERVICE_ID` và `YOUR_TEMPLATE_ID`

### Chỗ 3 (dòng ~355):
Xóa `/*` và `*/` bao quanh đoạn code emailjs.send

## ✅ Xong!
Refresh trang và test thử!

---

## 📍 Tóm tắt vị trí:

| Cần lấy | Vị trí |
|---------|--------|
| Public Key | Account → API Keys |
| Service ID | Email Services → [Service] |
| Template ID | Email Templates → [Template] |

## 🎯 Kết quả:
Khi cô ấy quay xong → Email tự động gửi về `tridizai@gmail.com`
