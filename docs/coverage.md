# Ma trận bao phủ FoodRush

Các đường dẫn nguồn tính từ thư mục FoodRush. Các đường dẫn test tính từ thư mục dự án Playwright. “UI” là thực hiện hoặc xác minh trên Edge, “API” là gửi yêu cầu tới PHP thực trên dữ liệu mẫu. Mỗi hàng ghi mức kiểm tra thực tế của chức năng.

| Chức năng | Mã nguồn FoodRush | Tệp test và kiểm chứng |
|---|---|---|
| Onboarding | `onboarding.html`, `auth.php` | `tests/auth/onboarding.spec.js` · UI qua các slide và kiểm tra HTTP của trang đích |
| Đăng nhập/đăng xuất | `auth.php`, `logout.php`, `api/auth-action.php` | `tests/auth/login.spec.js` · UI ba vai trò, điều hướng và chặn truy cập sau đăng xuất |
| Đăng ký | `api/auth-action.php` | `tests/auth/registration.spec.js` · API thành công, email trùng, mật khẩu ngắn, đăng nhập sai |
| Phân quyền | `api/admin-action.php`, `api/merchant-action.php`, `api/merchant-menu-action.php`, `api/address-action.php` | `tests/auth/permissions.spec.js` · API từ chối khi thiếu phiên hoặc sai vai trò |
| Xem nhà hàng/món | `index.php`, `customer/restaurant.php` | `tests/catalog/restaurants.spec.js` · UI đọc nhà hàng và món mẫu |
| Tìm kiếm, danh mục, bộ lọc | `api/search-action.php` | `tests/catalog/search.spec.js` · API Pizza, kết quả rỗng, top_rated, under_30, free_delivery, deals |
| Giỏ hàng | `customer/cart.php`, `api/cart-action.php` | `tests/customer/cart.spec.js` · API thêm, đổi, xóa, làm trống và giới hạn một nhà hàng; trang giỏ được mở trong checkout |
| Checkout COD | `customer/checkout.php`, `api/cart-action.php` | `tests/customer/checkout.spec.js` · UI xác nhận đơn, kiểm tra giỏ rỗng và đơn theo dõi; API từ chối dữ liệu thiếu |
| Hồ sơ và ảnh | `customer/profile.php`, `api/profile-action.php` | `tests/customer/profile.spec.js` · API cập nhật, tải ảnh, UI đọc lại tên |
| Địa chỉ | `api/address-action.php` | `tests/customer/addresses.spec.js` · API thêm, đọc, sửa, đặt mặc định và xóa |
| Phương thức lưu sẵn | `customer/profile.php`, `api/profile-action.php` | `tests/customer/payment-methods.spec.js` · API thêm/xóa thẻ mẫu, UI đọc phần số được hiển thị |
| Theo dõi, lịch sử, cập nhật đơn | `customer/tracking.php`, `customer/history-reviews.php`, `api/merchant-action.php` | `tests/customer/tracking.spec.js` · API Merchant cập nhật đến Delivered, khách mở UI theo dõi/lịch sử |
| Đánh giá/phản hồi | `api/review-action.php`, `merchant/merchant-reviews.php`, `api/merchant-action.php` | `tests/customer/reviews.spec.js` · API từ chối đơn chưa giao, nhận đánh giá đã giao một lần và lưu phản hồi |
| Màn hình Merchant, đóng/mở | `merchant/*.php`, `api/merchant-action.php` | `tests/merchant/store.spec.js` · truy cập UI và cập nhật API |
| Thực đơn Merchant | `api/merchant-menu-action.php`, `api/menu-action.php` | `tests/merchant/menu.spec.js` · API tạo/sửa/đổi trạng thái/xóa ở cả hai luồng |
| Dashboard, người dùng và đơn Admin | `admin/*.php`, `api/admin-action.php` | `tests/admin/dashboard.spec.js` · tải các trang và kiểm tra kiểu số liệu API |
| Voucher | `api/admin-action.php`, `api/voucher-validate.php` | `tests/admin/vouchers.spec.js` · API tạo/liệt kê/đổi trạng thái/xóa, xác minh mức giảm và ngưỡng tối thiểu |
| Nhà hàng và món Admin | `api/admin-action.php` | `tests/admin/catalog.spec.js` · API tạo, đổi trạng thái và xóa |

## Giới hạn xác minh

- Ca onboarding xác minh trang đăng nhập tải thành công sau bước cuối.
- Ca voucher xác minh giảm giá, tổng trên đúng đơn đã tạo, lượt dùng và từ chối mã đã hết lượt.
- Kiểm thử phương thức thanh toán xác minh thẻ lưu và COD. Thanh toán thật, đăng nhập xã hội, OTP, GPS thật, kiểm tra giao diện trên nhiều trình duyệt và kiểm tra toàn diện mọi nhánh dữ liệu chưa nằm trong bộ chạy này.
- Danh sách người dùng và đơn được kiểm tra bằng tài khoản vừa đăng ký và trạng thái đơn sau cập nhật. Đây là hai màn hình chỉ đọc trong phiên bản được kiểm tra.
- Tài nguyên CDN được chặn để chạy ổn định; Playwright thay Lucide bằng hàm tạo biểu tượng rỗng. Vì vậy không dùng kết quả này để đánh giá hình thức CSS/CDN.

## Kiểm thử bổ sung trên trình duyệt

| Phạm vi | Tệp test |
|---|---|
| Form đăng ký, quên mật khẩu, OTP gồm đếm giờ/gửi lại, nút Google/Facebook | `tests/auth/account-ui.spec.js` |
| Nhập từ khóa, bật lọc, theo liên kết kết quả | `tests/catalog/catalog-ui.spec.js` |
| Mở chi tiết món, đổi số lượng, thêm và xóa trong giỏ | `tests/customer/cart-ui.spec.js` |
| Thêm địa chỉ, áp mã giảm giá, chọn thẻ lưu/thẻ mới/ví và COD | `tests/customer/checkout-options.spec.js` |
| Tùy chọn Dark Mode | `tests/customer/preferences.spec.js` |
| Đọc lại tài khoản vừa đăng ký và đơn từ Pending đến Delivered trong Admin | `tests/admin/users-orders.spec.js` |

Các luồng Google/Facebook, OTP và quên mật khẩu hiện mô phỏng tại `auth.php`. Kiểm thử xác minh tương tác giao diện hiện có; dịch vụ xác thực, gửi SMS và gửi email không có trong các luồng này. Trang người dùng và đơn của Admin hiện là danh sách đọc từ DB, không có form sửa/xóa. Checkout thẻ/ví ở phạm vi giao diện chọn phương thức; xác nhận giao dịch với ngân hàng hoặc ví thực chưa có trong mã được kiểm tra. Ca voucher đối chiếu tổng tiền giữa checkout và đơn đã tạo.

`tests/customer/checkout-persistence.spec.js` kiểm tra thêm tổng tiền lưu từ checkout có voucher, và việc lưu phương thức thẻ/ví mới vào hồ sơ khi đặt đơn. Đây là kiểm tra lưu dữ liệu nội bộ, không thực hiện giao dịch tài chính.

`tests/customer/tracking-ui.spec.js` xác minh logic ETA, tọa độ giả lập và liên kết lớp bản đồ bằng bộ mô phỏng Leaflet. Nút hủy đơn với khách hiện chỉ hiển thị hộp thoại và thông báo; ca kiểm tra phần mô phỏng đó và nút bị vô hiệu khi đang giao. Cuộc gọi từ tài xế, dữ liệu bản đồ ngoài và tích hợp hủy đơn phía máy chủ không được xác nhận.

## Tương tác và lưu dữ liệu bổ sung

| Hành vi | Nguồn | Ca kiểm thử |
|---|---|---|
| Giá cộng thêm theo kích cỡ và topping, giá ghi vào giỏ | restaurant.php, cart-action.php | tests/catalog/customization.spec.js |
| Tìm và lọc lịch sử, mở lại thực đơn từ đơn đã giao | history-reviews.php | tests/customer/history-actions.spec.js |
| Chấm sao chung và theo nhóm, tag nhanh, tải ảnh, xem lại ảnh đã lưu | history-reviews.php, review-action.php, restaurant.php | tests/customer/review-media.spec.js |
| Đối chiếu tổng tiền và lượt voucher sau khi đặt | checkout.php, cart-action.php, admin-action.php | tests/customer/checkout-persistence.spec.js |
| Chuyển khoảng thời gian thống kê, tạo mã, tạo/tìm/tắt/xóa voucher trên giao diện | admin/admin-panel.php | tests/admin/voucher-ui.spec.js |
| Tạo và sửa món, tải ảnh và hiển thị giá khuyến mãi | merchant/merchant-menu.php, merchant-menu-action.php | tests/merchant/menu-ui.spec.js |

Reorder mở lại thực đơn theo hành vi hiện có. Test bảng Admin dùng Chart.js mô phỏng để kiểm tra chuyển tab và quản lý voucher độc lập với mạng; không đánh giá cách biểu đồ được vẽ.

## Đối chiếu bổ sung theo màn hình

| Hành vi | Mã nguồn | Tệp kiểm thử |
|---|---|---|
| Admin tạo, đóng/mở, xóa nhà hàng; tạo món có ảnh, tìm, ẩn/hiện, xóa | admin/restaurants.php, admin/menu-items.php | tests/admin/catalog-ui.spec.js |
| Merchant nhận và chuẩn bị đơn, giao, hoàn tất và hủy; tạo/sửa phản hồi | merchant/merchant-dashboard.php, merchant/merchant-reviews.php | tests/merchant/operations-ui.spec.js |
| Sửa hồ sơ và đổi công tắc thông báo/quảng cáo trong phiên | customer/profile.php | tests/customer/profile-ui.spec.js |
| Onboarding tự chạy, phím điều hướng, kéo chuột, vuốt | onboarding.html | tests/auth/onboarding-inputs.spec.js |
| Thanh điều hướng trên điện thoại | index.php, customer/cart.php, customer/profile.php, customer/history-reviews.php | tests/customer/mobile-navigation.spec.js |
| Voucher hết hạn, mã chuẩn hóa, chặn mức giảm vượt tiền món | api/voucher-validate.php | tests/admin/voucher-rules.spec.js |
| Công tắc thông báo khi giao hàng | customer/tracking.php | tests/customer/notification-ui.spec.js |

Phạm vi là hành vi ứng dụng web và API trên mã nguồn đã đối chiếu. Thao tác cài dữ liệu mẫu được chạy khi dựng môi trường riêng. Các tiện ích bảo trì như cập nhật schema hoặc sửa ảnh không được chạy trên dữ liệu của người dùng. Các nút có thông báo mô phỏng được đánh giá theo phản hồi hiện có. Việc đo độ phủ từng nhánh thực thi và kiểm thử dịch vụ ngoài cần phạm vi và dữ liệu riêng.

### Kiểm kê API

Đã rà soát 11 tệp PHP trong thư mục api. 39 lệnh action có mặt trong các tệp test hoặc hàm dựng dữ liệu dùng bởi test. Hai API không dùng tham số action là tìm kiếm và xác thực voucher, đều có ca riêng. Kiểm kê này đối chiếu điểm vào chức năng, không phải phép đo các nhánh thực thi bên trong PHP.

## Dữ liệu kiểm thử tham số hóa

`tests/admin/voucher-data.spec.js` chạy bảy dòng từ `resources/voucher-cases.json`: giảm phần trăm, giảm cố định, giới hạn theo tiền món, hết hạn, chưa đạt tối thiểu, bị tắt và mã không tồn tại.

## Ma trận kiểm chứng hành vi bổ sung

| Hành vi | Tệp Playwright | Kết quả cần quan sát |
|---|---|---|
| Sao chép mã voucher | tests/admin/voucher-clipboard.spec.js | Clipboard chứa đúng mã của dòng đã chọn |
| Tăng, giảm và xóa món tại giỏ trên trang nhà hàng | tests/catalog/cart-panel.spec.js | Badge đi từ 1 → 2 → 1 → 0, giao diện rỗng và API trả giỏ rỗng |
| Top rated, Under 30, Free delivery | tests/catalog/filter-rules.spec.js | Tập ID và tổng kết quả khớp dữ liệu gốc qua các trang, có mẫu thỏa và không thỏa điều kiện |
| Deals với món giảm giá bị ẩn | tests/catalog/filter-rules.spec.js | Nhà hàng xuất hiện khi món giảm giá đang bán, biến mất khi ẩn |
| Giá đơn và giới hạn voucher | tests/customer/checkout-persistence.spec.js | Đối chiếu tiền của chính mã đơn trả về, lượt dùng tăng đúng 1 và mã hết lượt bị từ chối |
| Xem ảnh đánh giá | tests/customer/review-media.spec.js | Ảnh được tải, lightbox mở đúng nguồn ảnh và đóng được |
| OTP, OAuth và quên mật khẩu | tests/auth/account-ui.spec.js | OTP chuyển màn hình, có bộ đếm, cho gửi lại; OAuth hiện thông báo và điều hướng; quên mật khẩu hiện xác nhận |
| Định vị giao hàng mô phỏng | tests/customer/tracking-ui.spec.js | Shipping cập nhật tọa độ giả lập, ETA giảm và nút hủy bị vô hiệu |

### Phạm vi nghiệm thu riêng

- Hiệu năng: cần chốt cấu hình, dữ liệu, tải đồng thời, phân vị độ trễ và tỷ lệ lỗi. Thời gian Playwright hiện là số đo lượt test, chưa có kết quả kiểm thử tải.
- Khả năng tiếp cận: đã có một số ca thao tác bàn phím. Đánh giá theo WCAG cần chốt mức áp dụng và kiểm tra thêm focus, nhãn, tương phản, trình đọc màn hình.
- Tương thích: lượt hồi quy dùng Edge desktop và viewport mô phỏng điện thoại. Firefox, WebKit và thiết bị thật cần lượt kiểm thử riêng.

| Hành vi bổ sung | Tệp | Kỳ vọng |
|---|---|---|
| Phiên kết thúc giữa checkout và mất phản hồi khi tạo đơn | tests/customer/checkout-resilience.spec.js | Phiên cũ bị từ chối, gửi lại sau khi mất phản hồi không tạo đơn mới |
| Hai phiên dùng cùng voucher một lượt | tests/customer/checkout-resilience.spec.js | Một đơn thành công, phiên còn lại nhận thông báo hết lượt, tổng số đơn tăng 1 |
| Quyền sở hữu giữa hai khách | tests/customer/ownership.spec.js | Khách B không thấy/xóa địa chỉ và không mở trang theo dõi đơn khách A |
| Thao tác bàn phím và nhãn địa chỉ | tests/customer/checkout-keyboard.spec.js | Radio có tên truy cập, nhận focus, chọn bằng Space và rời bằng Tab |
| Ngân sách hiệu năng cục bộ | tests/quality/search-performance.spec.js | Đo p95 và số lỗi theo ngân sách trong resources/performance.json |
