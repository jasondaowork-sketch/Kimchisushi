# Hướng dẫn thêm file audio vào website

## Cách 1: Sử dụng File Explorer (Đơn giản nhất)

1. Mở thư mục `kimchisushi-website` trong File Explorer (Windows) hoặc Finder (Mac)
2. Tạo thư mục mới tên `audio` nếu chưa có
3. Copy tất cả file MP3 của bạn vào thư mục `audio`
4. Đặt tên file như sau:
   - `level-up.mp3` - LEVEL UP!
   - `sparkly-kitten.mp3` - Sparkly Kitten
   - `our-secret.mp3` - Our Secret
   - `yumeii.mp3` - Yumeii
   - `doki-doki.mp3` - Doki Doki
   - `sugar.mp3` - Sugar
   - `aurora.mp3` - Aurora

## Cách 2: Từ VS Code

1. Mở VS Code
2. Bên trái, chuột phải vào thư mục `kimchisushi-website`
3. Chọn **"New Folder"** và đặt tên `audio`
4. Chuột phải vào thư mục `audio` vừa tạo
5. Chọn **"Reveal in File Explorer"** (Windows) hoặc **"Reveal in Finder"** (Mac)
6. Copy/paste các file MP3 của bạn vào đây
7. Quay lại VS Code - file sẽ tự động hiện

## Đã hoàn thành

Khi click vào tên bài hát ở trang web, player sẽ hiện ở bên phải và tự động play nhạc!

## Lưu ý

- File nhạc phải là MP3, WAV, OGG, hoặc M4A
- Đặt tên file chính xác như hướng dẫn ở trên
- Nếu đặt tên khác, cần sửa trong file `script.js` (dòng 9-80)
- Player sẽ scroll theo trang, không cố định như trước
