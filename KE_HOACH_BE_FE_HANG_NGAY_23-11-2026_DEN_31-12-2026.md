# KẾ HOẠCH HÀNG NGÀY BE - FE | 23/11/2026 - 31/12/2026

> *"Đều đặn 70% mỗi ngày còn tốt hơn hăng hái 100% 1 tuần rồi bỏ cả tháng."*  
> **Mục tiêu:** Cân bằng giữa **BE (NestJS + TypeORM)** và **FE (Angular Standalone)**, ưu tiên **liên thông hoạt động thực tế** theo từng tính năng cốt lõi (Cart, Order, Invoice, Admin, Reviews).

---

## 1. HƯỚNG DẪN SỬ DỤNG

- [ ] **Mỗi sáng (5-10')**: Mở file này, xem task ngày hôm đó. Ưu tiên giải quyết điểm nghẽn (block) giữa FE và BE.
- [ ] **Quy trình chuẩn**: `BE -> FE` (Xong API + Swagger/Contract -> Gắn vào Angular Service/Component -> Test thực tế).
- [ ] **Tập trung vào "chạy được"**: Mỗi ngày phải có ít nhất 1 endpoint/flow **hoạt động trơn tru** giữa client và server (kèm `timestamp`, format chuẩn `ApiRes`).
- [ ] **Chỉ cần tối thiểu**: Ngày bận chỉ cần làm phần trọng tâm (45 - 60 phút).
- [ ] **Duy trì nhịp độ**: Không để trống 2 ngày liên tiếp.
- [ ] **Cuối tuần (Chủ Nhật)**: Luôn điền phần `REVIEW TUẦN` và chuẩn bị cho tuần kế tiếp.

---

## 2. KHUNG THỜI GIAN MỖI NGÀY

| Giai đoạn | Thời gian | Nhiệm vụ chính | Ghi chú |
|---|---|---|---|
| **Warm up** | 5 - 10' | Kiểm tra `git status`, xác định task trọng tâm BE & FE | Xác định endpoint cần viết hoặc UI cần liên thông |
| **BACKEND** | 40 - 60' | Viết Controller, Service, DTO, Entity, validation, test với Postman/Swagger | Response luôn bọc qua `ApiRes` có `timestamp` |
| **FRONTEND** | 40 - 60' | Cập nhật Model/Interface, viết Service gọi API, bind lên Component | Xử lý loading, empty state, sweetAlert toast thông báo |
| **LIÊN THÔNG & TEST** | 20 - 30' | Chạy flow FE -> BE, kiểm tra Network tab, Status code, Payload | Kiểm tra cả case hợp lệ lẫn case bắt lỗi |
| **REVIEW & COMMIT** | 10 - 15' | Tự review `git diff`, dọn dẹp console.log thừa, commit rõ ràng | Tách commit theo prefix `feat(be):`, `feat(fe):` |
| **LOG** | 5' | Ghi lại ngắn gọn kết quả và khó khăn vào cuối ngày | Để hôm sau bắt nhịp ngay |

**Tối thiểu:** ~1h - 1h15 | **Lý tưởng:** ~2h - 2h30

---

## 3. CHECKLIST MỖI NGÀY

- [ ] **Warm up** - Nắm rõ mục tiêu ngày hôm nay
- [ ] **Backend** - API chạy đúng spec, chuẩn format `{ success, statusCode, message, data, timestamp }`
- [ ] **Frontend** - UI phản hồi mượt mà, hiển thị dữ liệu chính xác, bắt lỗi rõ ràng
- [ ] **Liên thông** - FE gọi BE thành công trên trình duyệt
- [ ] **Test** - Thử cả trường hợp thành công và trường hợp dữ liệu không hợp lệ
- [ ] **Commit** - Message chuẩn theo quy ước dự án

---

## 4. LỘ TRÌNH CHI TIẾT THEO TUẦN (23/11/2026 - 31/12/2026)

---

### GIAI ĐOẠN 1: HOÀN THIỆN LUỒNG CỐT LÕI (CORE FLOW: CART - CHECKOUT - ORDER - INVOICE)
*(23/11/2026 - 29/11/2026 | 7 NGÀY)*

#### NGÀY 1 - 23/11/2026 | Thứ 2 | Trọng tâm: HOÀN THIỆN GIỎ HÀNG (CART FLOW)
- **BACKEND:**
  - [ ] Kiểm tra các endpoint `/api/v1/carts` và `/api/v1/cartitems`
  - [ ] Xử lý thêm vào giỏ, cập nhật số lượng (tăng/giảm), xóa item khỏi giỏ
  - [ ] Validate số lượng thêm không vượt quá tồn kho (`stock`) của sách
- **FRONTEND (Angular):**
  - [ ] Kiểm tra `CartService`, đồng bộ interface `CartItem`, `Cart`
  - [ ] Hiển thị danh sách giỏ hàng, cập nhật tổng tiền tự động
  - [ ] Xử lý nút tăng/giảm số lượng với debounce tránh spam request
- **LIÊN THÔNG & TEST:**
  - [ ] Thêm sách từ trang Chi tiết -> mở Giỏ hàng -> thay đổi số lượng -> xóa item
  - [ ] Test case thêm quá số lượng tồn kho -> hiển thị cảnh báo lỗi
- **KẾT THÚC NGÀY:**
  - [ ] **Log:** ............................................................................................................
  - [ ] **Cần làm ngày mai:** .........................................................................................

#### NGÀY 2 - 24/11/2026 | Thứ 3 | Trọng tâm: ĐẶT HÀNG & THANH TOÁN (CHECKOUT FLOW)
- **BACKEND:**
  - [ ] Hoàn thiện API tạo đơn hàng `POST /api/v1/orders` từ giỏ hàng
  - [ ] Lưu chi tiết đơn hàng vào `orderdetail`, trừ số lượng sách trong kho (`stock`)
  - [ ] Xử lý Transaction (rollback nếu 1 item lưu thất bại)
- **FRONTEND (Angular):**
  - [ ] Hoàn thiện trang `checkout`: Form nhập họ tên, số điện thoại, địa chỉ nhận hàng
  - [ ] Chọn phương thức thanh toán (COD, Chuyển khoản ngân hàng)
  - [ ] Nút "Đặt Hàng" kèm loading state ngăn double submit
- **LIÊN THÔNG & TEST:**
  - [ ] Đặt hàng thành công -> Chuyển hướng sang trang xác nhận / đơn hàng của tôi
  - [ ] Kiểm tra số lượng tồn kho của sách có giảm tương ứng trên DB
- **KẾT THÚC NGÀY:**
  - [ ] **Log:** ............................................................................................................
  - [ ] **Cần làm ngày mai:** .........................................................................................

#### NGÀY 3 - 25/11/2026 | Thứ 4 | Trọng tâm: XUẤT HÓA ĐƠN (INVOICE & INVOICE DETAIL)
- **BACKEND:**
  - [ ] Kiểm tra module `invoice` và `invoiceitem`
  - [ ] Tự động sinh `invoice` khi đơn hàng được tạo hoặc thanh toán thành công
  - [ ] Endpoint `GET /api/v1/invoices/:id` trả về `InvoiceDetailResponse` đầy đủ thông tin kèm `timestamp`
- **FRONTEND (Angular):**
  - [ ] Tạo/Cập nhật màn hình xem chi tiết hóa đơn (`invoice-detail`)
  - [ ] Hiển thị mã hóa đơn, ngày phát hành, danh sách sản phẩm, đơn giá, tổng tiền, phương thức thanh toán
- **LIÊN THÔNG & TEST:**
  - [ ] Sau khi đặt đơn -> Xem ngay hóa đơn tương ứng
  - [ ] Kiểm tra định dạng tiền tệ VND (`CurrencyPipe`) và ngày tháng (`DatePipe`)
- **KẾT THÚC NGÀY:**
  - [ ] **Log:** ............................................................................................................
  - [ ] **Cần làm ngày mai:** .........................................................................................

#### NGÀY 4 - 26/11/2026 | Thứ 5 | Trọng tâm: QUẢN LÝ ĐƠN HÀNG PHÍA NGƯỜI DÙNG
- **BACKEND:**
  - [ ] Endpoint `GET /api/v1/orders/user` lấy danh sách đơn của user hiện tại (theo JWT)
  - [ ] Endpoint `PATCH /api/v1/orders/:id/cancel` cho phép user hủy đơn nếu đơn ở trạng thái `PENDING`
- **FRONTEND (Angular):**
  - [ ] Hoàn thiện trang lịch sử đơn hàng (`/orders`) của khách hàng
  - [ ] Phân loại tab trạng thái đơn: Chờ xử lý, Đang giao, Đã giao, Đã hủy
  - [ ] Nút "Hủy đơn" có pop-up xác nhận (SweetAlert)
- **LIÊN THÔNG & TEST:**
  - [ ] Đăng nhập user A -> Vào xem danh sách đơn của A -> Hủy 1 đơn chờ xử lý
  - [ ] Kiểm tra sách có được cộng lại vào kho khi đơn bị hủy hay không
- **KẾT THÚC NGÀY:**
  - [ ] **Log:** ............................................................................................................
  - [ ] **Cần làm ngày mai:** .........................................................................................

#### NGÀY 5 - 27/11/2026 | Thứ 6 | Trọng tâm: XỬ LÝ LỖI & EDGE CASES LUỒNG MUA HÀNG
- **BACKEND:**
  - [ ] Validate kỹ đầu vào Checkout: Số điện thoại VN, địa chỉ không rỗng
  - [ ] Kiểm tra lỗi khi sách bị xóa hoặc bị vô hiệu hóa trong lúc khách đang thanh toán
- **FRONTEND (Angular):**
  - [ ] Hiển thị thông báo thân thiện khi hết hàng giữa chừng
  - [ ] Clear giỏ hàng trên UI và Badge số lượng giỏ hàng trên Header sau khi mua thành công
- **LIÊN THÔNG & TEST:**
  - [ ] Chạy luồng mua hàng trong điều kiện mạng lag / mô phỏng lỗi từ server
  - [ ] Đảm bảo giỏ hàng luôn đồng bộ giữa LocalStorage (nếu có) và Database
- **KẾT THÚC NGÀY:**
  - [ ] **Log:** ............................................................................................................
  - [ ] **Cần làm ngày mai:** .........................................................................................

#### NGÀY 6 - 28/11/2026 | Thứ 7 | Trọng tâm: E2E TEST TOÀN BỘ LUỒNG MUA HÀNG & REVIEW TUẦN 1
- **LIÊN THÔNG & REVIEW:**
  - [ ] Chạy kịch bản hoàn chỉnh: Đăng nhập -> Chọn sách từ Home/Category -> Thêm giỏ -> Checkout -> Nhận mã đơn -> Xem hóa đơn -> Xem lịch sử đơn
  - [ ] Kiểm tra responsive trên mobile cho toàn bộ các màn hình giỏ hàng và checkout
  - [ ] Review lại các commit trong tuần (`git log --oneline`)
- **TỔNG KẾT TUẦN 1:**
  - **Điểm đã làm tốt:** ............................................................................................
  - **Điểm còn vướng:** ............................................................................................
  - **Mục tiêu tuần 2:** ............................................................................................

#### NGÀY 7 - 29/11/2026 | Chủ Nhật | Trọng tâm: NGHỈ NGƠI & NẠP NĂNG LƯỢNG
- [ ] Nghỉ ngơi hoàn toàn, hồi phục sức khỏe.
- [ ] Lên kế hoạch sơ bộ cho phần Quản trị (Admin) vào tuần sau.

---

### GIAI ĐOẠN 2: QUẢN TRỊ ADMIN TOÀN DIỆN & BÁO CÁO
*(30/11/2026 - 06/12/2026 | 7 NGÀY)*

#### NGÀY 8 - 30/11/2026 | Thứ 2 | Trọng tâm: ADMIN QUẢN LÝ ĐƠN HÀNG & HÓA ĐƠN
- **BACKEND:**
  - [ ] Endpoint `GET /api/v1/orders/admin` phân trang, tìm kiếm theo mã đơn, lọc theo trạng thái
  - [ ] Endpoint `PATCH /api/v1/orders/:id/status` cập nhật trạng thái đơn (CONFIRMED -> DELIVERING -> COMPLETED)
- **FRONTEND (Angular Admin):**
  - [ ] Bảng quản lý đơn hàng (`/admin/orders`): Bộ lọc trạng thái, tìm kiếm mã đơn
  - [ ] Modal/Dropdown đổi trạng thái đơn hàng nhanh
  - [ ] Xem chi tiết đơn hàng và thông tin hóa đơn tương ứng
- **LIÊN THÔNG & TEST:**
  - [ ] Admin duyệt đơn -> User vào kiểm tra thấy đơn chuyển sang trạng thái mới

#### NGÀY 9 - 01/12/2026 | Thứ 3 | Trọng tâm: ADMIN QUẢN LÝ SÁCH & UPLOAD HÌNH ẢNH
- **BACKEND:**
  - [ ] Endpoint CRUD Sách: Thêm sách mới, sửa thông tin, cập nhật ảnh bìa và gallery ảnh
  - [ ] Validate dữ liệu sách: Giá bán > 0, kho >= 0, chọn đúng Category, Author, Publisher
- **FRONTEND (Angular Admin):**
  - [ ] Trang Thêm/Sửa sách (`/admin/book/create`, `/admin/book/update`): Form hoàn chỉnh
  - [ ] Preview ảnh thumbnail và danh sách ảnh phụ trước khi lưu
  - [ ] Select động Tác giả, Nhà xuất bản, Danh mục
- **LIÊN THÔNG & TEST:**
  - [ ] Thêm 1 sách mới từ Admin -> Ra trang chủ người dùng kiểm tra sách vừa tạo hiển thị đúng

#### NGÀY 10 - 02/12/2026 | Thứ 4 | Trọng tâm: ADMIN QUẢN LÝ DANH MỤC, TÁC GIẢ & NXB
- **BACKEND:**
  - [ ] Bổ sung kiểm tra ràng buộc trước khi xóa: Không cho xóa Danh mục/Tác giả/NXB nếu còn sách liên kết
  - [ ] Trả về thông báo lỗi thân thiện (`ER_ROW_IS_REFERENCED` -> message rõ ràng)
- **FRONTEND (Angular Admin):**
  - [ ] Quản lý Danh mục (`/admin/category`), Tác giả (`/admin/authors`), NXB (`/admin/publishers`)
  - [ ] Bảng dữ liệu có phân trang, nút Thêm/Sửa/Xóa với xác nhận SweetAlert
- **LIÊN THÔNG & TEST:**
  - [ ] Thử xóa 1 danh mục đang có sách -> Kiểm tra thông báo cảnh báo lỗi hiển thị đúng

#### NGÀY 11 - 03/12/2026 | Thứ 5 | Trọng tâm: ADMIN QUẢN LÝ TÀI KHOẢN & PHÂN QUYỀN
- **BACKEND:**
  - [ ] Endpoint quản lý Accounts: Danh sách người dùng, kích hoạt / khóa tài khoản
  - [ ] Chặn người dùng tự thay đổi role của chính mình
- **FRONTEND (Angular Admin):**
  - [ ] Trang danh sách tài khoản khách hàng và nhân viên
  - [ ] Nút Toggle trạng thái tài khoản (Active / Inactive)
- **LIÊN THÔNG & TEST:**
  - [ ] Khóa 1 tài khoản -> Đăng nhập bằng tài khoản đó -> Bị từ chối với thông báo thích hợp

#### NGÀY 12 - 04/12/2026 | Thứ 6 | Trọng tâm: ADMIN DASHBOARD & BÁO CÁO THỐNG KÊ
- **BACKEND:**
  - [ ] Query thống kê: Tổng doanh thu, tổng số đơn hàng, tổng số sách bán ra, số người dùng mới
  - [ ] Thống kê top 5 sách bán chạy nhất
- **FRONTEND (Angular Admin):**
  - [ ] Hoàn thiện thẻ Card thống kê số liệu trên Dashboard (`/admin/dashboard`)
  - [ ] Bảng Top sách bán chạy và biểu đồ/bảng tóm tắt doanh thu
- **LIÊN THÔNG & TEST:**
  - [ ] Đối chiếu số liệu trên Dashboard với dữ liệu thực tế trong Database

#### NGÀY 13 - 05/12/2026 | Thứ 7 | Trọng tâm: BẢO MẬT & TEST PHÂN QUYỀN ADMIN (REVIEW TUẦN 2)
- **LIÊN THÔNG & TEST:**
  - [ ] Kiểm tra `RoleGuard` phía FE và `@Roles('ADMIN')` phía BE
  - [ ] User thường gõ trực tiếp URL `/admin/...` -> Bị redirect về trang chủ hoặc trang 403
  - [ ] Token hết hạn khi đang ở trang admin -> Tự động chuyển về `/admin/login`
- **TỔNG KẾT TUẦN 2:**
  - **Tính năng Admin hoàn thiện:** ............................................................................
  - **Điểm cần sửa:** .................................................................................................

#### NGÀY 14 - 06/12/2026 | Chủ Nhật | Trọng tâm: NGHỈ NGƠI
- [ ] Nghỉ ngơi, thư giãn hoàn toàn.

---

### GIAI ĐOẠN 3: TÍNH NĂNG BỔ TRỢ, REVIEW & TỐI ƯU TRẢI NGHIỆM
*(07/12/2026 - 13/12/2026 | 7 NGÀY)*

#### NGÀY 15 - 07/12/2026 | Thứ 2 | Trọng tâm: ĐÁNH GIÁ & BÌNH LUẬN SÁCH (REVIEWS)
- **BACKEND:**
  - [ ] Kiểm tra module `reviews`: Endpoint `POST /api/v1/reviews`, `GET /api/v1/reviews/book/:bookId`
  - [ ] Tính điểm đánh giá trung bình (Rating Average) và số lượng đánh giá cho mỗi sách
- **FRONTEND (Angular):**
  - [ ] Giao diện đánh giá sách trong trang chi tiết sách (`book.component.html`)
  - [ ] Cho phép chọn số sao (1 đến 5 sao), nhập nội dung bình luận
  - [ ] Hiển thị danh sách đánh giá kèm thời gian (ví dụ: `2 ngày trước`)
- **LIÊN THÔNG & TEST:**
  - [ ] Gửi đánh giá mới -> Danh sách đánh giá cập nhật ngay mà không cần reload trang

#### NGÀY 16 - 08/12/2026 | Thứ 3 | Trọng tâm: TÌM KIẾM NÂNG CAO & GỢI Ý (SEARCH & FILTER)
- **BACKEND:**
  - [ ] Tối ưu endpoint `/api/v1/books/search-suggestions`: Trả về tên sách và thumbnail gợi ý
  - [ ] Lọc sách kết hợp: Danh mục + Khoảng giá (min-max) + Nhà xuất bản + Sắp xếp (mới nhất, giá tăng/giảm)
- **FRONTEND (Angular):**
  - [ ] Ô tìm kiếm trên Header với debounce (300ms) hiển thị dropdown gợi ý
  - [ ] Tối ưu trang danh mục/lọc sách (`detail.component.html` và `sub-detail`): Đồng bộ URL params
- **LIÊN THÔNG & TEST:**
  - [ ] Gõ từ khóa tìm kiếm -> Dropdown hiện kết quả -> Click chuyển thẳng vào chi tiết sách

#### NGÀY 17 - 09/12/2026 | Thứ 4 | Trọng tâm: THÔNG TIN CÁ NHÂN & ĐỔI MẬT KHẨU (PROFILE)
- **BACKEND:**
  - [ ] Endpoint `GET /api/v1/users/profile`, `PATCH /api/v1/users/profile` (cập nhật họ tên, sđt, địa chỉ)
  - [ ] Endpoint `POST /api/v1/auth/change-password` (kiểm tra mật khẩu cũ, mã hóa mật khẩu mới)
- **FRONTEND (Angular):**
  - [ ] Màn hình Quản lý tài khoản cá nhân của khách hàng
  - [ ] Form đổi mật khẩu có validate xác nhận mật khẩu mới
- **LIÊN THÔNG & TEST:**
  - [ ] Đổi mật khẩu thành công -> Đăng xuất và đăng nhập lại bằng mật khẩu mới

#### NGÀY 18 - 10/12/2026 | Thứ 5 | Trọng tâm: TỐI ƯU GIAO DIỆN & EMPTY/LOADING STATES
- **FRONTEND (Angular):**
  - [ ] Thêm hiệu ứng Skeleton loader hoặc Spinner khi đang tải dữ liệu sách, danh mục
  - [ ] Thiết kế Empty State thân thiện khi: Giỏ hàng rỗng, không tìm thấy sách, chưa có đơn hàng
  - [ ] Kiểm tra độ tương phản màu sắc, icon FontAwesome và độ mượt của các nút bấm
- **LIÊN THÔNG & TEST:**
  - [ ] Kiểm tra trạng thái mạng chậm (Network Slow 3G) -> Giao diện không bị giật lag, không trắng trang

#### NGÀY 19 - 11/12/2026 | Thứ 6 | Trọng tâm: TỐI ƯU HIỆU NĂNG & RESPONSE
- **BACKEND:**
  - [ ] Đảm bảo tất cả response controller đều có `timestamp` chuẩn ISO
  - [ ] Tối ưu các câu query TypeORM (sử dụng select các field cần thiết, tránh N+1 query)
- **FRONTEND (Angular):**
  - [ ] Tối ưu hủy subscription với RxJS (`takeUntilDestroyed` hoặc unsubscribe trong `ngOnDestroy`)
  - [ ] Lazy loading các module/route không thiết yếu
- **LIÊN THÔNG & TEST:**
  - [ ] Chuyển đổi giữa các trang nhiều lần -> Kiểm tra không bị leak memory hay call API trùng lặp

#### NGÀY 20 - 12/12/2026 | Thứ 7 | Trọng tâm: REVIEW TUẦN 3 & KIỂM TRA CHÉO
- **LIÊN THÔNG & TEST:**
  - [ ] Kiểm tra toàn bộ luồng từ Profile, Review, Search đến Navigation
  - [ ] Rà soát responsive trên thiết bị màn hình nhỏ (Mobile, Tablet)
- **TỔNG KẾT TUẦN 3:**
  - **Tiến độ:** ............................................................................................................
  - **Vấn đề còn đọng:** .................................................................................................

#### NGÀY 21 - 13/12/2026 | Chủ Nhật | Trọng tâm: NGHỈ NGƠI
- [ ] Nghỉ ngơi chuẩn bị cho tuần Refactor và Dọn dẹp code.

---

### GIAI ĐOẠN 4: REFACTOR, CHUẨN HÓA DỮ LIỆU & BẢO MẬT
*(14/12/2026 - 20/12/2026 | 7 NGÀY)*

#### NGÀY 22 - 14/12/2026 | Thứ 2 | Trọng tâm: CHUẨN HÓA RESPONSE CONTRACT & DTO
- **BACKEND:**
  - [ ] Rà soát toàn bộ DTO: Bổ sung `class-validator` (@IsNotEmpty, @IsNumber, @Min, @MaxLength,...)
  - [ ] Kiểm tra lại `ApiRes` và `ResponseService`: 100% endpoint trả về đúng cấu trúc chuẩn kèm `timestamp`
- **FRONTEND (Angular):**
  - [ ] Rà soát toàn bộ type trong `src/app/response/` và `src/entity/`
  - [ ] Loại bỏ triệt để các kiểu dữ liệu `any` không cần thiết
- **LIÊN THÔNG & TEST:**
  - [ ] Test Swagger UI (`/api/v1/docs`) để kiểm tra tài liệu API đã khớp hoàn toàn với code

#### NGÀY 23 - 15/12/2026 | Thứ 3 | Trọng tâm: DỌN DẸP CODE THỪA & FORMAT
- **BACKEND:**
  - [ ] Chạy linter: Xóa import thừa, format code bằng Prettier (`npm run format`)
  - [ ] Dọn dẹp các route thử nghiệm, comment code cũ không dùng
- **FRONTEND (Angular):**
  - [ ] Dọn dẹp các file CSS trùng lặp, xóa các `console.log` thừa
  - [ ] Format template HTML và TS chuẩn chỉnh
- **LIÊN THÔNG & TEST:**
  - [ ] Build thử nghiệm cả 2 bên đảm bảo không có warning/error compile

#### NGÀY 24 - 16/12/2026 | Thứ 4 | Trọng tâm: XỬ LÝ LỖI TẬP TRUNG (GLOBAL EXCEPTION HANDLING)
- **BACKEND:**
  - [ ] Hoàn thiện `GlobalHandlerException`: Bắt gọn các mã lỗi SQL (duplicate, foreign key, not found)
  - [ ] Ẩn chi tiết stack trace khi môi trường production, chỉ log ra file/console server
- **FRONTEND (Angular):**
  - [ ] Hoàn thiện HTTP Error Interceptor: Bắt lỗi 401 tự động logout, 403 báo không có quyền, 500 báo lỗi máy chủ
- **LIÊN THÔNG & TEST:**
  - [ ] Gửi dữ liệu lỗi có chủ đích -> Kiểm tra thông báo hiển thị cho người dùng đẹp mắt, dễ hiểu

#### NGÀY 25 - 17/12/2026 | Thứ 5 | Trọng tâm: BẢO MẬT (SECURITY HARDENING)
- **BACKEND:**
  - [ ] Cấu hình Throttle (Rate limiting) chống DDoS cho các endpoint nhạy cảm (Login, Register, Order)
  - [ ] Kiểm tra CORS chỉ cho phép frontend origin tương ứng
  - [ ] Kiểm tra băm mật khẩu bcrypt và độ an toàn của JWT Secret
- **FRONTEND (Angular):**
  - [ ] Chặn XSS: Không sử dụng innerHTML với dữ liệu người dùng nhập
  - [ ] Bảo mật lưu trữ token trong Cookie/LocalStorage
- **LIÊN THÔNG & TEST:**
  - [ ] Thử spam liên tục nút đăng nhập để kiểm tra cơ chế chặn spam (Throttle 429 Too Many Requests)

#### NGÀY 26 - 18/12/2026 | Thứ 6 | Trọng tâm: HOÀN THIỆN SEED DATA & DỮ LIỆU MẪU
- **BACKEND:**
  - [ ] Cập nhật file seed (`npm run seed`): Bổ sung thêm nhiều sách với hình ảnh sắc nét, giá thực tế
  - [ ] Tạo sẵn 1 tài khoản Admin mẫu (`admin` / `admin1234`) và 2 tài khoản User mẫu
- **FRONTEND (Angular):**
  - [ ] Kiểm tra hiển thị của bộ dữ liệu seed mới trên trang chủ, carousel và danh mục
- **LIÊN THÔNG & TEST:**
  - [ ] Reset database và chạy `npm run seed` -> Kiểm tra hệ thống hoạt động ngay lập tức mà không cần nhập tay

#### NGÀY 27 - 19/12/2026 | Thứ 7 | Trọng tâm: REVIEW TUẦN 4 & CODE AUDIT
- **LIÊN THÔNG & TEST:**
  - [ ] Kiểm tra toàn bộ các kịch bản quan trọng sau khi refactor
  - [ ] Đảm bảo không phát sinh lỗi hồi quy (regression bug)
- **TỔNG KẾT TUẦN 4:**
  - **Độ gọn gàng của code:** ...................................................................................
  - **Điểm hài lòng:** .............................................................................................

#### NGÀY 28 - 20/12/2026 | Chủ Nhật | Trọng tâm: NGHỈ NGƠI
- [ ] Nghỉ ngơi chuẩn bị cho tuần thử nghiệm E2E và đóng gói.

---

### GIAI ĐOẠN 5: KIỂM THỬ TOÀN DIỆN, POLISH & ĐÓNG GÓI
*(21/12/2026 - 27/12/2026 | 7 NGÀY)*

#### NGÀY 29 - 21/12/2026 | Thứ 2 | Trọng tâm: TEST TOÀN DIỆN LUỒNG USER
- **KỊCH BẢN KIỂM THỬ USER:**
  - [ ] Đăng ký tài khoản mới -> Nhận thông báo thành công
  - [ ] Đăng nhập -> Lưu token và hiển thị tên trên Header
  - [ ] Tìm kiếm sách theo tên, lọc theo danh mục và giá
  - [ ] Xem chi tiết sách, thêm 2 cuốn vào giỏ hàng
  - [ ] Vào giỏ hàng, cập nhật số lượng, kiểm tra tổng tiền
  - [ ] Đặt hàng, nhập địa chỉ, chọn thanh toán COD
  - [ ] Xem hóa đơn được tạo và xem đơn hàng trong lịch sử
  - [ ] Viết đánh giá 5 sao cho sách đã mua

#### NGÀY 30 - 22/12/2026 | Thứ 3 | Trọng tâm: TEST TOÀN DIỆN LUỒNG ADMIN
- **KỊCH BẢN KIỂM THỬ ADMIN:**
  - [ ] Đăng nhập bằng tài khoản ADMIN
  - [ ] Kiểm tra các thẻ số liệu trên Dashboard
  - [ ] Thêm 1 cuốn sách mới đầy đủ ảnh và thông tin
  - [ ] Vào quản lý đơn hàng: Tìm đơn hàng vừa tạo ở Ngày 29 -> Chuyển sang "Đã xác nhận" -> "Đang giao" -> "Hoàn thành"
  - [ ] Kiểm tra doanh thu và số lượng đơn cập nhật trên Dashboard

#### NGÀY 31 - 23/12/2026 | Thứ 4 | Trọng tâm: FIX LỖI TỒN ĐỌNG & POLISH GIAO DIỆN
- **FRONTEND & BACKEND:**
  - [ ] Sửa dứt điểm các lỗi nhỏ ghi nhận từ 2 ngày test E2E
  - [ ] Căn chỉnh lề (padding, margin), font chữ, màu sắc đồng bộ nhận diện thương hiệu
  - [ ] Kiểm tra favicon, tiêu đề trang HTML động (`Title` service trong Angular)

#### NGÀY 32 - 24/12/2026 | Thứ 5 | Trọng tâm: BUILD PRODUCTION & KIỂM TRA HIỆU SUẤT
- **BACKEND:**
  - [ ] Chạy lệnh `npm run build` kiểm tra build NestJS ra thư mục `/dist` trơn tru
- **FRONTEND (Angular):**
  - [ ] Chạy lệnh `npm run build` (hoặc `ng build`) kiểm tra bundle kích thước tối ưu
- **LIÊN THÔNG & TEST:**
  - [ ] Chạy thử file build production ở môi trường local

#### NGÀY 33 - 25/12/2026 | Thứ 6 | Trọng tâm: NGHỈ LỄ GIÁNG SINH
- [ ] Tận hưởng ngày lễ Giáng sinh bên gia đình và bạn bè.
- [ ] Giữ tâm lý thoải mái, không áp lực công việc.

#### NGÀY 34 - 26/12/2026 | Thứ 7 | Trọng tâm: TÀI LIỆU HÓA DỰ ÁN & HƯỚNG DẪN CÀI ĐẶT
- **DOCUMENTATION:**
  - [ ] Cập nhật file `README.md` của Backend: Hướng dẫn cài đặt, config `.env`, chạy migration/seed, chạy server
  - [ ] Cập nhật file `README.md` của Frontend: Hướng dẫn `npm install`, cấu hình endpoint API, chạy `ng serve`
  - [ ] Export hoặc chụp ảnh sơ đồ cơ sở dữ liệu và sơ đồ luồng hệ thống

#### NGÀY 35 - 27/12/2026 | Chủ Nhật | Trọng tâm: NGHỈ NGƠI
- [ ] Nghỉ ngơi trọn vẹn trước đợt tổng kết năm.

---

### GIAI ĐOẠN 6: TỔNG KẾT NĂM & ĐỊNH HƯỚNG NĂM MỚI
*(28/12/2026 - 31/12/2026 | 4 NGÀY)*

#### NGÀY 36 - 28/12/2026 | Thứ 2 | Trọng tâm: THỐNG KÊ & AUDIT TOÀN BỘ DỰ ÁN
- [ ] Đếm số lượng commit trên cả 2 repository (BE & FE).
- [ ] Thống kê số lượng Entity, Service, Controller ở Backend.
- [ ] Thống kê số lượng Component, Service, Guard ở Frontend.
- [ ] Đánh giá độ phủ tính năng so với yêu cầu ban đầu.

#### NGÀY 37 - 29/12/2026 | Thứ 3 | Trọng tâm: RÚT RA BÀI HỌC KINH NGHIỆM
- **Ghi nhận 3 điều làm tốt nhất:**
  1. .............................................................................................................................
  2. .............................................................................................................................
  3. .............................................................................................................................
- **Ghi nhận 3 điểm cần rút kinh nghiệm:**
  1. .............................................................................................................................
  2. .............................................................................................................................
  3. .............................................................................................................................

#### NGÀY 38 - 30/12/2026 | Thứ 4 | Trọng tâm: VIẾT BÁO CÁO TỔNG KẾT
- [ ] Hoàn thành báo cáo tổng quan dự án BookStore (BE + FE).
- [ ] Đóng băng mã nguồn (Release version 1.0.0 hoặc tạo Git Tag `v1.0.0`).
- [ ] Sao lưu cơ sở dữ liệu và mã nguồn an toàn.

#### NGÀY 39 - 31/12/2026 | Thứ 5 | Trọng tâm: TỔNG KẾT CUỐI NĂM & CHÀO ĐÓN NĂM MỚI 2027
- **TỔNG KẾT NĂM 2026:**
  - **Tỷ lệ ngày hoàn thành kế hoạch:** ........ / 39 ngày (........ %)
  - **Tính năng tâm đắc nhất:** ...........................................................................................
  - **Bài học lớn nhất về lập trình BE-FE:** ........................................................................
- **MỤC TIÊU NĂM 2027:**
  - .............................................................................................................................
  - .............................................................................................................................
- [ ] **Tự chúc mừng bản thân vì đã nỗ lực kiên trì hoàn thành dự án!**

---

## 5. LỜI KHUYÊN VÀ NGUYÊN TẮC VÀNG

1. **BE -> FE:** Luôn hoàn thiện và kiểm thử API độc lập trước khi gắn giao diện Angular.
2. **Liên thông là số 1:** 1 flow hoàn chỉnh chạy được từ client tới database giá trị gấp nhiều lần 5 tính năng dở dang.
3. **Format chuẩn:** Mọi response backend đều qua `ApiRes` có `timestamp` ISO chuẩn để frontend dễ dàng debug.
4. **Tách biệt Commit:**
   - `feat(be): ...` / `feat(fe): ...`
   - `fix(be): ...` / `fix(fe): ...`
   - `fix(be-fe): ...` (lỗi liên thông)
   - `refactor(be): ...` / `refactor(fe): ...`
   - `docs: ...`
5. **Kỷ luật nhỏ mỗi ngày:** Hoàn thành 1 task nhỏ mỗi ngày sẽ tạo nên bước tiến khổng lồ sau hơn 1 tháng.

---

**BẮT ĐẦU CHÍNH THỨC TỪ THỨ HAI, NGÀY 23/11/2026**
