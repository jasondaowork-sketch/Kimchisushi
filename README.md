# Kimchisushi - Music Producer Website

Website quảng bá nhạc cho Kimchisushi (Dao Thien Long), music producer từ Ho Chi Minh City, Vietnam.

## Tính năng

- ✅ Thiết kế minimalist giống Snail's House
- ✅ YouTube player tự động phát (autoplay)
- ✅ Links đến các streaming platforms (Spotify, SoundCloud, YouTube)
- ✅ Biography & Contact section
- ✅ Discography với danh sách tracks
- ✅ Responsive design (đẹp trên mobile)
- ✅ **100% miễn phí hosting**

## Cách sử dụng

### 1. Thay đổi thông tin của bạn

#### a) Thêm file nhạc của bạn

**Bước 1:** Tạo thư mục `audio` trong thư mục website:
```
kimchisushi-website/
├── audio/              ← Tạo thư mục này
│   ├── doki-doki.mp3
│   ├── aurora.mp3
│   ├── sugar.mp3
│   ├── level-up.mp3
│   ├── sparkly-kitten.mp3
│   ├── our-secret.mp3
│   └── yumeii.mp3
├── index.html
├── styles.css
└── script.js
```

**Bước 2:** Copy file nhạc MP3 của bạn vào thư mục `audio/`

**QUAN TRỌNG - Cách upload file trong VS Code:**
1. Mở VS Code
2. Trong cây thư mục bên trái, chuột phải vào thư mục `kimchisushi-website`
3. Chọn "New Folder" và đặt tên là `audio`
4. Chuột phải vào thư mục `audio` vừa tạo
5. Chọn "Reveal in File Explorer" (Windows) hoặc "Reveal in Finder" (Mac)
6. Copy/paste các file MP3 của bạn vào thư mục này
7. Quay lại VS Code, các file sẽ tự động hiện ra

**Bước 3:** File nhạc đã được cấu hình sẵn trong `script.js` với tên:
- `audio/level-up.mp3` - LEVEL UP!
- `audio/sparkly-kitten.mp3` - Sparkly Kitten
- `audio/our-secret.mp3` - Our Secret
- `audio/yumeii.mp3` - Yumeii
- `audio/doki-doki.mp3` - Doki Doki
- `audio/sugar.mp3` - Sugar
- `audio/aurora.mp3` - Aurora

**Đặt tên file đúng như trên** hoặc chỉnh sửa tên trong `script.js` (dòng 9-80) để match với tên file của bạn.

**Lưu ý:**
- File nhạc nên là định dạng MP3 (tương thích tốt nhất)
- Cũng hỗ trợ WAV, OGG, M4A
- Để lấy ảnh bìa từ Spotify, mở track trên Spotify web, chuột phải vào ảnh bìa và chọn "Copy image address"
- Ảnh bìa nên là 640x640px trở lên để đẹp

#### b) Thay ảnh profile
Ảnh profile hiện đang dùng ảnh từ Spotify album "Doki Doki". Nếu muốn thay đổi:

Trong file `index.html`, tìm dòng (khoảng dòng 40):

```html
<img src="https://i.scdn.co/image/ab67616d0000b27325bb214a798f54afcb006078d" alt="Kimchisushi" class="profile-image">
```

Thay thế bằng link ảnh của bạn:
```html
<img src="URL_ANH_CUA_BAN.jpg" alt="Kimchisushi" class="profile-image">
```

**Lưu ý:** Ảnh profile sẽ được crop thành hình tròn tự động.

#### c) Cập nhật social links
Trong file `index.html`, tìm các link và thay bằng link của bạn:
- Instagram: Thêm link Instagram của bạn
- Twitter: Thêm link Twitter của bạn
- Apple Music: Thêm link Apple Music của bạn

**Xóa class `disabled` và `onclick="return false;"` khi đã có link:**
```html
<!-- TRƯỚC (disabled) -->
<a href="#" class="disabled" onclick="return false;">Instagram</a>

<!-- SAU (đã có link) -->
<a href="https://instagram.com/yourprofile" target="_blank">Instagram</a>
```

#### d) Cập nhật Biography
Mở file `index.html` và chỉnh sửa phần biography theo ý bạn.

#### e) Cập nhật Discography
Thêm/xóa/sửa releases trong phần `<div class="releases">`.

### 2. Test website trên máy của bạn

Chỉ cần mở file `index.html` bằng trình duyệt (Chrome, Firefox, Edge...).

Hoặc dùng Live Server extension trong VS Code:
1. Cài đặt extension "Live Server" trong VS Code
2. Click chuột phải vào file `index.html`
3. Chọn "Open with Live Server"

## Deploy website - HOÀN TOÀN MIỄN PHÍ

### Phương án 1: Netlify (Khuyên dùng - Dễ nhất)

1. Truy cập https://www.netlify.com
2. Đăng ký tài khoản miễn phí (dùng GitHub, Google, hay Email)
3. Kéo thả toàn bộ thư mục `kimchisushi-website` vào Netlify
4. Xong! Website sẽ có địa chỉ dạng: `yourname.netlify.app`

**Ưu điểm:**
- Cực kỳ đơn giản, không cần biết Git
- Tự động SSL (HTTPS)
- Miễn phí mãi mãi
- Deploy lại chỉ cần kéo thả

### Phương án 2: GitHub Pages

1. Tạo tài khoản GitHub tại https://github.com
2. Tạo repository mới với tên: `yourname.github.io`
3. Upload các file: `index.html`, `styles.css`, `script.js`
4. Vào Settings > Pages
5. Chọn branch `main` và Save
6. Website sẽ có địa chỉ: `yourname.github.io`

### Phương án 3: Vercel

1. Truy cập https://vercel.com
2. Đăng ký tài khoản miễn phí
3. Kéo thả thư mục hoặc connect GitHub
4. Website sẽ có địa chỉ: `yourname.vercel.app`

## Tên miền riêng (Optional - Có phí)

Nếu muốn tên miền như `kimchisushi.com`:
1. Mua tên miền (~$12/năm tại Namecheap, GoDaddy, Porkbun...)
2. Kết nối với Netlify/Vercel/GitHub Pages (họ có hướng dẫn chi tiết)

## Chi phí duy trì

### MIỄN PHÍ 100%:
- ✅ Hosting: Netlify/GitHub Pages/Vercel - **MIỄN PHÍ**
- ✅ SSL Certificate: Tự động - **MIỄN PHÍ**
- ✅ Bandwidth: Unlimited - **MIỄN PHÍ**
- ✅ Subdomain (.netlify.app, .github.io) - **MIỄN PHÍ**

### CÓ PHÍ (Nếu muốn):
- Tên miền .com: ~$12/năm (~300,000 VNĐ/năm)
- Email nghề nghiệp: $0-6/tháng (tùy chọn)

## Cấu trúc files

```
kimchisushi-website/
├── index.html          # File HTML chính
├── styles.css          # CSS styling
├── script.js           # JavaScript cho YouTube player
└── README.md           # Hướng dẫn này
```

## Hỗ trợ

Nếu gặp vấn đề:
1. Kiểm tra Console trong trình duyệt (F12)
2. Đảm bảo Video ID YouTube đúng
3. Kiểm tra tất cả links có đúng không

## Credits

- Thiết kế lấy cảm hứng từ: https://ujicosnail.com/
- Tạo bởi: Claude Code
- Cho: Kimchisushi (Dao Thien Long)

---

**Lưu ý quan trọng:**
- Nhớ thay VIDEO_ID trong `script.js`
- Nhớ thay ảnh profile trong `index.html`
- Nhớ cập nhật social links
- Nhớ cập nhật bio và discography theo ý bạn

Good luck với website! 🎵✨