# FoodRush Playwright

Bộ kiểm thử UI và API có 73 ca hồi quy trong 45 spec. [Ma trận bao phủ](docs/coverage.md) liên kết chức năng FoodRush với các tệp tương ứng.

## Bốn tầng

| Tầng | Thư mục | Trách nhiệm |
|---|---|---|
| Test | `tests/` | Kịch bản và kỳ vọng theo chức năng. Fixture `ui` cung cấp Page Object, các ca API dùng phiên request riêng. |
| Page Object | `pages/` | Mỗi màn hình có một class. Các class lưu locator, thao tác UI và giao diện đọc trạng thái cho assertion. |
| Core | `core/`, `fixtures/`, `data/`, `resources/` | Action Helper bọc thao tác trong Playwright step và dùng auto-wait. Playwright tạo browser/context qua fixture gốc. JSON cung cấp cấu hình, người dùng cài mẫu và dữ liệu dựng ca. |
| Infra | `infra/`, `.github/workflows/`, `playwright.config.js` | Dựng máy chủ PHP và MariaDB riêng, quản lý vòng đời test và tạo báo cáo HTML/JUnit. Pipeline đóng gói báo cáo, trace, ảnh và log dịch vụ. |

Luồng phụ thuộc của ca UI: spec → fixture `ui` → Page Object → Action Helper → Playwright. Locator được khai báo trong Page Object. Assertion dùng auto-retry và thao tác ghi chờ phản hồi hoặc điều hướng. Ca mô phỏng thời gian dùng Playwright Clock.

Mỗi test được cấp browser context/request context riêng và tự dựng điều kiện nghiệp vụ. Các ca chia sẻ một DB mẫu trong từng lượt chạy, nên runner dùng một worker. Mỗi lượt chạy khởi tạo DB mới. Không dùng chung trạng thái đăng nhập giữa các test.

## Chạy cục bộ

Cần Windows, Node.js 22, Edge, bản cài XAMPP và mã nguồn FoodRush. Chạy:

```powershell
npm.cmd ci
npm.cmd test
npm.cmd run report
```

Chạy một nhóm: `npm.cmd test -- tests/customer`. Kiểm kê: `npx.cmd playwright test --list`.

Runner copy app sang thư mục tạm, cấp cổng loopback, chạy cài dữ liệu mẫu rồi dọn tiến trình và thư mục tạm. Mẫu cấu hình ở `resources/config.json`. Dùng `FOODRUSH_SOURCE`, `FOODRUSH_XAMPP` và `FOODRUSH_BROWSER_CHANNEL` để đổi môi trường cục bộ. Địa chỉ URL chạy tự cấp qua `FOODRUSH_TEST_URL`.

Tài khoản trong `resources/seed.json` chỉ dành cho DB mẫu. Biến `FOODRUSH_CUSTOMER_EMAIL`, `FOODRUSH_MERCHANT_EMAIL`, `FOODRUSH_ADMIN_EMAIL`, `FOODRUSH_SEED_PASSWORD` là tùy chọn khi dùng bộ seed tương ứng. Staging và production có tên biến URL riêng dành cho hồ sơ tương lai. Runner ghi dữ liệu chỉ chạy trên bản sao cục bộ.

## Báo cáo và pipeline

HTML mặc định ở `playwright-report/index.html`; JUnit ở `reports/junit.xml`. Ảnh, trace lỗi và log khởi chạy dịch vụ ở `test-results/`. HTML và trace chứa thứ tự các thao tác UI.

Pipeline GitHub Actions có smoke cho pull request nội bộ và regression cho main, lịch hoặc chạy thủ công. Runner Windows tự quản lý cần nhãn `foodrush-xampp`, truy cập được XAMPP, Edge và source FoodRush. Cấu hình repository variables `FOODRUSH_SOURCE` và `FOODRUSH_XAMPP` nếu khác đường dẫn mặc định. Tải artifact `foodrush-playwright-report` từ lượt chạy CI. Pipeline cần runner được cấu hình để chạy trên GitHub.

## Smoke, data-driven và CI song song

- `npm.cmd run check` kiểm tra selector và lệnh chờ cứng ở ngoài Page Object.
- `npm.cmd run test:list` liệt kê toàn bộ test, còn `npm.cmd run test:smoke` chạy nhóm kiểm tra nhanh.
- `npm.cmd test -- tests/customer/checkout.spec.js --headed` chạy riêng checkout bằng cửa sổ Edge.
- `npm.cmd run test:parallel` chạy đồng thời ba nhóm access, customer và operations. Mỗi nhóm có bản sao ứng dụng, cổng, MariaDB, session và thư mục kết quả riêng. Một worker xử lý các ca trong từng nhóm.
- `npm.cmd run test:parallel -- customer` chạy riêng một nhóm theo cấu hình `resources/suites.json`.
- `resources/voucher-cases.json` chứa dữ liệu đầu vào và kết quả kỳ vọng. Mỗi dòng tạo một ca độc lập trong báo cáo, với mã voucher riêng.
- Mỗi lượt song song in đường dẫn kết quả `reports/parallel/run-...`. Mở `html/index.html` trong đó để xem báo cáo hợp nhất. Các thư mục nhóm lưu JUnit, blob, ảnh/trace và log PHP/MariaDB.
- GitHub Actions chạy khi push lên main hoặc kích hoạt thủ công. Matrix tạo ba job và job cuối gom blob thành báo cáo HTML. Cần ba runner Windows phù hợp để cả ba job CI thực sự chạy đồng thời. Nếu chỉ có một runner, các job sẽ xếp hàng. Cấu hình hiện tại thực hiện CI kiểm thử và xuất báo cáo. Triển khai ứng dụng cần môi trường đích riêng.

Bộ hồi quy gồm ca onboarding và checkout có voucher để phát hiện lỗi điều hướng, sai tổng tiền và sai lượt dùng nếu tái phát.

### Lỗi Invalid URL khi chạy trực tiếp Playwright

Dùng `npm.cmd test` hoặc `npm.cmd run test:parallel` để khởi động PHP/MariaDB và cấp URL tự động. Lệnh `npx.cmd playwright test` chạy trực tiếp không khởi động môi trường này. Muốn lọc một tệp, dùng `npm.cmd test -- tests/customer/checkout-options.spec.js`.

## Kiểm thử chống hồi quy và chất lượng

- `npm.cmd run test:browsers` chạy smoke Firefox và WebKit. Cài trước bằng `npx.cmd playwright install firefox webkit`. Báo cáo từng trình duyệt ở `reports/quality/`.
- `npm.cmd run test:performance` đo API tìm kiếm cục bộ trong môi trường dữ liệu mẫu. Ngân sách thử nghiệm trong `resources/performance.json` là p95 ≤ 1.000 ms, 24 mẫu với tối đa 4 yêu cầu cùng lúc và 0 lỗi. Đây là ngưỡng đề xuất cho kiểm tra nhanh, chưa phải SLA và chưa đại diện tải production.
- Ca bàn phím checkout xác minh nhãn địa chỉ, chọn bằng Space, focus và di chuyển bằng Tab. Phạm vi này chưa bao gồm đánh giá WCAG toàn trang.
- Ca mất phản hồi bỏ phản hồi HTTP sau khi máy chủ đã lưu, rồi gửi lại với cùng phiên. Phạm vi này xác minh đơn không được tạo lại khi giỏ đã được xóa, chưa cam kết trả lại cùng mã đơn qua khóa idempotency.
- Ca tranh voucher gửi đồng thời từ hai phiên. PHP built-in server trên Windows có thể xử lý nối tiếp, nên số liệu chỉ xác minh kết quả cuối với hai lời gọi, không chứng minh mức tranh chấp đồng thời trên máy chủ nhiều worker.
- Smoke CI cho pull request nội bộ cùng repo. Hồi quy chạy khi push main, theo lịch hoặc kích hoạt thủ công. Runner tự quản lý có nhãn foodrush-xampp cần ứng dụng FoodRush đúng bản đang kiểm tra. Khi thiếu báo cáo nhóm, job gom đánh dấu INCOMPLETE.txt và vẫn giữ báo cáo nhóm đã chạy.
- Bootstrap MariaDB được tuần tự hóa trên cùng máy Windows, còn từng nhóm vẫn chạy kiểm thử đồng thời với DB độc lập. summary.json ghi trạng thái và báo cáo thiếu.

- "npm.cmd run test:isolation" chạy lần lượt hồ sơ, thẻ, địa chỉ theo thứ tự đảo ngược trên cùng DB vừa khởi tạo. Báo cáo nằm ở reports/isolation/.

## Quay clip demo

Chạy `npm.cmd run test:demo` để mở Edge và quay ba hành trình theo thứ tự khách hàng (đăng ký đến đặt đơn COD), chủ quán (đăng nhập và chuẩn bị đơn), Admin (đăng nhập và mở voucher). Chế độ demo tải CSS, icon, font và ảnh ngoài Internet như trình duyệt bình thường. Chế độ demo dùng Playwright slowMo 450 ms để quan sát thao tác. Báo cáo riêng nằm ở reports/demo/html/.

Muốn chọn ca khác, dùng `npm.cmd run test:demo -- tests/auth/login.spec.js`.
Muốn giảm tốc thêm, đặt `$env:FOODRUSH_DEMO_SLOW_MS = '600'` trong PowerShell trước khi chạy demo. Có thể đặt 300 để demo nhanh hơn. Lệnh npm test thông thường giữ tốc độ hồi quy.

Chạy toàn bộ 73 ca hồi quy bằng Edge có giao diện và tốc độ demo mặc định 450 ms: `npm.cmd run test:demo:all`. Thứ tự ghi hình: đăng nhập → tài khoản và onboarding → danh mục → khách hàng → chủ quán → Admin. Các chặng dùng cùng một môi trường tạm, nhưng mỗi ca có browser context riêng. Các ca API chỉ xuất hiện trong log/báo cáo. Báo cáo từng chặng nằm trong reports/demo-full/.
