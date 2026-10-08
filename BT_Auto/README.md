# Bảo Thắng Auto - website tĩnh

## Cần thay trước khi chạy thật
- `js/main.js` → `CONTACT` (hotline, Zalo)
- `cars.json` → danh sách xe (thêm/sửa/xoá xe ở đây, không cần động vào code)
- `js/enhance.js` → `CONTACT.tiktok` (link TikTok thật)
- Địa chỉ showroom ở footer của `index.html` và `detail.html`
- Domain `baothangauto.vn` trong `index.html`, `sitemap.xml`, `robots.txt`
- Ảnh xe: đặt vào `assets/images/` đúng tên trong `images` của từng xe (khuyên dùng .jpg/.webp ngang 1200px, dưới 200 KB)

## Cách khách liên hệ
Nút Zalo ở trang chi tiết tự sao chép tin nhắn kèm tên xe và link rồi mở Zalo; form báo giá cũng gửi theo cách này. TikTok có nút riêng và nút nổi.

## Triển khai
Upload cả thư mục lên GitHub Pages, Netlify hoặc Cloudflare Pages (kéo thả là chạy). `404.html` dùng đường dẫn gốc `/`.
Khi thêm xe mới, nhớ thêm dòng vào `sitemap.xml`.


## Lưu ý
`cars.json` được nạp bằng fetch nên cần chạy qua máy chủ (GitHub Pages/Netlify/Cloudflare Pages, hoặc `python -m http.server` khi thử trên máy). Mở trực tiếp file `index.html` bằng đường dẫn `file://` sẽ không hiện xe.
