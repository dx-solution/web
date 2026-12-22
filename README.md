# Website DX Solutions

Web tĩnh (HTML, CSS, JavaScript), chạy trên GitHub Pages. Không cần cài đặt hay build.

## Các file

| File | Nội dung |
| --- | --- |
| `index.html` | Toàn bộ nội dung trang web |
| `404.html` | Trang báo lỗi khi link sai |
| `assets/style.css` | Màu sắc và bố cục |
| `assets/main.js` | Hiệu ứng |
| `assets/img/` | Hình ảnh và logo |
| `.nojekyll` | File trống, báo GitHub đăng nguyên trạng các file |

## Đưa web lên GitHub

1. Giải nén file zip.
2. Mở repository, bấm **Add file > Upload files**.
3. Kéo các file và thư mục `assets` vào. `index.html` phải nằm ngoài cùng, không nằm trong thư mục con.
4. Bấm **Commit changes**, đợi một đến hai phút rồi mở lại web.

File `CNAME` trong repository giữ tên miền của web, không được xoá.

## Sửa nội dung

Mở `index.html` trên GitHub, bấm biểu tượng bút chì, sửa chữ rồi bấm **Commit changes**.

Muốn đổi màu, sửa các dòng trong `:root` ở đầu file `assets/style.css`. Sau khi sửa `style.css` hoặc `main.js`, tăng số `?v=3` trong `index.html` để trình duyệt tải bản mới.

Muốn đổi ảnh, tải ảnh mới lên `assets/img/` với đúng tên file cũ.

## Xem thử trên máy

Mở `index.html` bằng trình duyệt.
