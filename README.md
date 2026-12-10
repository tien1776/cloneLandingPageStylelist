# Mycelia Lab

English · [Tiếng Việt](#vi)

A static recreation of a Pinterest-style "Mycelia Lab" mushroom shop landing page,
extended with a working (front-end only) cart and checkout.

![Hero](assets/hero-cloche.jpg)

## Pages

| File | What it is |
| --- | --- |
| `index.html` | Landing page: hero, grow kits, lifecycle, journal, club, science stats, footer |
| `cart.html` | Cart with quantity controls, per-line totals and a full price breakdown |
| `checkout.html` | Shipping form, shipping-method choice and live order summary |
| `credits.html` | Photo credits and licences |

## Features

- **Hybrid hero** — a real mushroom photograph, a baked glass-cloche image, and a
  Three.js layer that adds the glass, rim light and drifting spores on top.
  Falls back to a plain photo when WebGL is unavailable.
- **Scroll reveal and float animations**, all disabled under `prefers-reduced-motion`.
- **Cart shared across pages** via `localStorage`, so adding kits on the landing page
  updates `cart.html` and `checkout.html` immediately.
- **Totals** computed in one place (`js/pricing.js`): subtotal, 8% tax, shipping.
- **EN / VI switch** (`js/i18n.js`): swaps text, `lang` attribute, page titles and
  `aria-label`s; remembers the choice; loads Vietnamese-capable fonts only when needed.

## Run it

No build step, no dependencies to install. Either open `index.html` directly, or serve
the folder:

```bash
python -m http.server 8000
# then visit http://localhost:8000
```

## Structure

```
index.html          landing page (hero 3D is inlined as a module)
cart.html           cart page
checkout.html       checkout page
credits.html        photo credits
css/style.css       all styling
js/pricing.js       products, images, tax + shipping rules, money formatting
js/main.js          reveal, nav, mobile menu, spore canvas, cart storage, newsletter
js/i18n.js          EN/VI dictionary and language switch
assets/             photography
```

## Cart and pricing

Cart contents live in `localStorage` as an object of product name → quantity:

```js
// mycelia_lab_cart
{ "Oyster Kit": 2, "Lion's Mane Kit": 1 }
```

Product prices are keyed by the same English names in `js/pricing.js`:

| Product | Price |
| --- | --- |
| Oyster Kit | $34.00 |
| Lion's Mane Kit | $39.00 |
| Reishi Kit | $44.00 |
| Golden Enoki Kit | $36.00 |

| Rule | Value |
| --- | --- |
| Tax | 8% of subtotal |
| Standard shipping | $5.99, free when subtotal ≥ $75 |
| Express shipping | $12.99 |

Total = subtotal + shipping + tax. Tax is charged on goods only, not on shipping.

## Browser storage

| Key | Contents |
| --- | --- |
| `mycelia_lab_cart` | `{ productName: quantity }` |
| `mycelia_lang` | `"en"` or `"vi"` |

## Tech

Plain HTML, CSS and vanilla JS — no framework, no bundler.
Three.js `0.160.0` from jsDelivr via an import map.
Fonts from Google Fonts: Instrument Sans / Instrument Serif for English,
Be Vietnam Pro / Playfair Display for Vietnamese.

## Limitations

- Checkout is a demo: nothing is sent anywhere and no order is stored. Submitting the
  form clears the cart and shows a confirmation.
- Prices, tax and shipping are hard-coded constants, not a real commerce backend.
- No test suite; changes are verified manually in a browser.

## Credits

Product and journal photography comes from Wikimedia Commons under CC BY 4.0 and
CC BY-SA 3.0 — see `credits.html` for each file, author and licence.
The layout is a practice clone inspired by a Pinterest pin; it is not affiliated with
any real shop.

---

<a id="vi"></a>

# Mycelia Lab (Tiếng Việt)

[English](#mycelia-lab) · Tiếng Việt

Bản dựng lại tĩnh của landing page bán nấm "Mycelia Lab" theo phong cách Pinterest,
mở rộng thêm giỏ hàng và trang thanh toán (chỉ chạy phía trình duyệt).

![Hero](assets/hero-cloche.jpg)

## Các trang

| File | Nội dung |
| --- | --- |
| `index.html` | Trang chủ: hero, bộ kit trồng, vòng đời nấm, nhật ký, câu lạc bộ, số liệu khoa học, footer |
| `cart.html` | Giỏ hàng với nút tăng/giảm, thành tiền từng dòng và bảng tổng kết đầy đủ |
| `checkout.html` | Form giao hàng, chọn phương thức vận chuyển và tóm tắt đơn cập nhật ngay |
| `credits.html` | Nguồn ảnh và giấy phép |

## Tính năng

- **Hero kết hợp** — ảnh nấm thật, ảnh chuông thuỷ tinh đã "nướng" sẵn, và một lớp
  Three.js vẽ thêm thuỷ tinh, viền sáng và bào tử bay. Máy không có WebGL thì tự lùi
  về ảnh tĩnh.
- **Hiệu ứng xuất hiện khi cuộn và bay lơ lửng**, tắt hết khi bật `prefers-reduced-motion`.
- **Giỏ hàng dùng chung giữa các trang** qua `localStorage`: thêm kit ở trang chủ là
  `cart.html` và `checkout.html` cập nhật ngay.
- **Tiền được tính một chỗ duy nhất** (`js/pricing.js`): tạm tính, thuế 8%, phí ship.
- **Chuyển EN / VI** (`js/i18n.js`): đổi chữ, thuộc tính `lang`, tiêu đề tab và
  `aria-label`; nhớ lựa chọn; chỉ tải font tiếng Việt khi thật sự cần.

## Cách chạy

Không cần build, không cần cài gì. Mở thẳng `index.html`, hoặc chạy server tĩnh:

```bash
python -m http.server 8000
# sau đó mở http://localhost:8000
```

## Cấu trúc

```
index.html          trang chủ (phần 3D của hero nằm inline trong module)
cart.html           trang giỏ hàng
checkout.html       trang thanh toán
credits.html        nguồn ảnh
css/style.css       toàn bộ style
js/pricing.js       sản phẩm, ảnh, quy tắc thuế + ship, định dạng tiền
js/main.js          reveal, điều hướng, menu mobile, canvas bào tử, giỏ hàng, newsletter
js/i18n.js          từ điển EN/VI và nút chuyển ngôn ngữ
assets/             ảnh
```

## Giỏ hàng và cách tính tiền

Giỏ hàng lưu trong `localStorage` dưới dạng object tên sản phẩm → số lượng:

```js
// mycelia_lab_cart
{ "Oyster Kit": 2, "Lion's Mane Kit": 1 }
```

Giá sản phẩm dùng đúng tên tiếng Anh đó làm khoá trong `js/pricing.js`:

| Sản phẩm | Giá |
| --- | --- |
| Oyster Kit | $34.00 |
| Lion's Mane Kit | $39.00 |
| Reishi Kit | $44.00 |
| Golden Enoki Kit | $36.00 |

| Quy tắc | Giá trị |
| --- | --- |
| Thuế | 8% × tạm tính |
| Ship Standard | $5.99, miễn phí khi tạm tính ≥ $75 |
| Ship Express | $12.99 |

Tổng cộng = tạm tính + phí ship + thuế. Thuế chỉ tính trên tiền hàng, không tính trên phí ship.

## Dữ liệu trong trình duyệt

| Key | Nội dung |
| --- | --- |
| `mycelia_lab_cart` | `{ tênSảnPhẩm: sốLượng }` |
| `mycelia_lang` | `"en"` hoặc `"vi"` |

## Công nghệ

HTML, CSS và JS thuần — không framework, không bundler.
Three.js `0.160.0` tải từ jsDelivr qua import map.
Font từ Google Fonts: Instrument Sans / Instrument Serif cho tiếng Anh,
Be Vietnam Pro / Playfair Display cho tiếng Việt.

## Giới hạn

- Thanh toán chỉ là demo: không gửi dữ liệu đi đâu, không lưu đơn. Gửi form sẽ xoá giỏ
  hàng và hiện thông báo xác nhận.
- Giá, thuế và phí ship là hằng số viết cứng, không phải backend thương mại điện tử.
- Chưa có test tự động; thay đổi được kiểm tra thủ công trên trình duyệt.

## Ghi công

Ảnh sản phẩm và ảnh nhật ký lấy từ Wikimedia Commons theo CC BY 4.0 và CC BY-SA 3.0 —
xem `credits.html` để biết từng file, tác giả và giấy phép.
Bố cục là bài tập clone lấy cảm hứng từ một pin trên Pinterest; không liên quan tới
bất kỳ cửa hàng thật nào.
