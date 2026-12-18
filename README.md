[README.md](https://github.com/user-attachments/files/36546988/README.md)
# Website Ô tô Bảo Thắng

Website giới thiệu và bán xe cho showroom ô tô con và xe tải đã qua sử dụng tại Dĩ An, TP. Hồ Chí Minh. Khách hàng có thể lọc xe theo nhu cầu, lưu xe yêu thích và liên hệ showroom nhanh qua điện thoại hoặc Zalo.

**Demo:** https://website-oto-baothang.leanhtu-leesin.workers.dev

![Giao diện trang chủ](docs/screenshot-home.png)

<!-- Thay docs/screenshot-home.png bằng ảnh chụp thật của website, ví dụ chụp trang chủ và danh sách xe. -->

## Tính năng

- **Bộ lọc xe:** theo loại xe (ô tô con / xe tải), hãng xe, hộp số, nhiên liệu và mức giá tối đa.
- **Sắp xếp:** xe mới về, giá thấp đến cao, giá cao đến thấp, số km ít nhất.
- **Lọc nhanh theo hãng:** bấm vào tên hãng để xem các xe của hãng đó.
- **Lưu xe yêu thích:** có bộ đếm số xe đã lưu trên thanh điều hướng.
- **Liên hệ nhanh:** nút gọi hotline, nhắn Zalo, gửi email và chỉ đường Google Maps tới showroom.
- **Các mục giới thiệu:** thông tin doanh nghiệp, quy trình mua xe 4 bước.
- **SEO cơ bản:** thẻ meta, Open Graph, canonical; hiển thị phù hợp trên điện thoại.

## Công nghệ sử dụng

- HTML, CSS, JavaScript thuần (không dùng framework)
- Triển khai trên Cloudflare Workers

## Chạy dự án trên máy

```bash
git clone https://github.com/ahtuniga/Website_Oto_BaoThang.git
cd Website_Oto_BaoThang
```

Mở file `index.html` bằng trình duyệt, hoặc chạy một server tĩnh nếu trang cần tải dữ liệu xe:

```bash
npx serve .
```

Sau đó truy cập địa chỉ hiển thị trong terminal (thường là http://localhost:3000).

## Cấu trúc thư mục

```
Website_Oto_BaoThang/
├── index.html        # Trang chủ
├── assets/
│   └── images/       # Logo, banner và ảnh xe
└── ...               # Bổ sung các file CSS, JS, dữ liệu xe của bạn
```

<!-- Chỉnh lại cho khớp với cấu trúc thật trong repo của bạn. -->

## Triển khai

Website được triển khai trên Cloudflare Workers. Mỗi khi đẩy mã mới lên nhánh chính, bạn có thể triển khai lại bằng Wrangler:

```bash
npx wrangler deploy
```

<!-- Nếu bạn triển khai theo cách khác (kết nối GitHub trong Cloudflare, tải thủ công...), hãy sửa lại đoạn này. -->

## Điều tôi học được

- Xây dựng bộ lọc và sắp xếp dữ liệu phía trình duyệt bằng JavaScript.
- Thiết kế giao diện responsive cho cả máy tính và điện thoại.
- Tối ưu SEO cơ bản và triển khai website lên Cloudflare.

## Tác giả

**Lê Anh Tú** — Sinh viên Công nghệ thông tin (chuyên ngành AI), Đại học Văn Lang

- GitHub: [@ahtuniga](https://github.com/ahtuniga)
- Email: leanhtucnttk27@gmail.com
