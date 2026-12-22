# Website DX Solutions

Web tĩnh (HTML và CSS), chạy trên GitHub Pages. Không cần cài đặt hay build.

## Các file

| File | Nội dung |
| --- | --- |
| `index.html` | Trang chủ |
| `motor.html` | Thiết kế motor |
| `automotive.html` | Phần mềm và kiểm thử ô tô |
| `cad-cae.html` | Thiết kế CAD và phân tích CAE |
| `it.html` | IT, cloud và AI |
| `404.html` | Trang báo lỗi khi link sai |
| `assets/style.css` | Màu sắc và bố cục |
| `assets/img/` | Hình ảnh và logo |

## Sửa nội dung

Mở file `.html` trên GitHub, bấm biểu tượng bút chì, sửa chữ rồi bấm **Commit changes**. Web tự cập nhật sau khoảng một phút.

Đầu trang và phần liên hệ được lặp lại trong từng file `.html`. Khi đổi địa chỉ hoặc email, hãy sửa ở tất cả các file.

Muốn đổi màu, sửa các dòng trong `:root` ở đầu file `assets/style.css`.

## Xem thử trên máy

Tải về rồi mở `index.html` bằng trình duyệt.

## Đưa web lên GitHub

1. Mở repository trên GitHub, bấm **Add file > Upload files** (repository trống thì bấm **uploading an existing file**).
2. Kéo toàn bộ file và thư mục `assets` vào trang đó. `index.html` phải nằm ngay ngoài cùng, không nằm trong thư mục con.
3. Bấm **Commit changes**.
4. Vào **Settings > Pages**. Ở **Source**, chọn **Deploy from a branch**, chọn nhánh `main` và thư mục `/ (root)`, rồi bấm **Save**.
5. Đợi một đến hai phút rồi tải lại trang Settings > Pages để lấy địa chỉ web.

GitHub Free chỉ chạy Pages cho repository công khai (Public).
