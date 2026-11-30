# Bài làm - Đề đánh giá Frontend ReactJS, Đề 04

> Tài liệu này ghi lại yêu cầu của đề, kết quả đọc mã nguồn hiện có và các nội dung cần tự kiểm chứng. Không ghi nhận thao tác chạy thử, kết quả nộp GitHub hoặc hoạt động AI trong phòng thi nếu chưa thực sự thực hiện. Nhật ký AI được ghi ngay trong mục 4.3.5 theo đề; không tạo log riêng.

## Thông tin đề

- Đề: Đánh giá chất lượng kỹ năng lập trình Frontend (ReactJS), trước thực tập K24, đề số 04.
- Bối cảnh: xây dựng trang quản trị sản phẩm HomeChef bằng React, dùng API mock có sẵn.
- Thời lượng trong đề: 150 phút. Pha 1 (90 phút, mục 4.1 và 4.2) quy định AI-0; Pha 2 (60 phút, mục 4.3) quy định AI-2 và yêu cầu nhật ký.
- Tài liệu đi kèm đề: starter kit, API mock, ảnh mockup desktop/mobile, bài tự kiểm tra và ba phụ lục tra cứu/lệnh.
- Đường dẫn chạy ứng dụng theo đề: `http://localhost:5173/products`.

## Tóm tắt yêu cầu nghiệp vụ

### 4.1. Giao diện danh sách sản phẩm (Pha 1)

- `/` chuyển tới `/products`; hiển thị header “HomeChef Admin”, tiêu đề “Sản phẩm”, nút “Thêm sản phẩm” và 8 sản phẩm từ `src/data/sample.js` (giai đoạn này chưa gọi API).
- Dùng bảng HTML với 7 cột theo thứ tự: Tên, SKU, Danh mục, Giá, Tồn kho, Trạng thái, Thao tác.
- Tách `ProductTable` và `ProductRow`, truyền dữ liệu qua props; cột danh mục dùng tên trong `categoryNames`.
- Định dạng giá theo Việt Nam; trạng thái `active` là “Đang bày bán”, `inactive` là “Tạm ngưng bán”; tồn kho 0 hiện “Cháy hàng” màu đỏ.
- Dưới 768px, mỗi sản phẩm hiển thị dạng thẻ với các trường xếp dọc; ở 375px không có cuộn ngang.

### 4.2. Thêm, sửa, xoá qua API (Pha 1)

- Từ mục này danh sách lấy bằng `api` từ API, không dùng dữ liệu mẫu. Đề yêu cầu tải trang đầu với `page=1`, `limit=15`, có trạng thái loading, lỗi kèm thông báo server và nút thử lại, cùng trạng thái danh sách rỗng.
- Form `/products/new` có các trường `name`, `sku`, `category`, `price`, `stock`, `status` (mặc định active); danh mục tải từ `GET /api/categories`. Tên sau trim dài 3–100 ký tự; SKU theo mẫu `ABC12345` (3 chữ in hoa liền 5 chữ số); danh mục bắt buộc; giá > 0; tồn kho là số nguyên không âm.
- Lỗi hợp lệ hiển thị ngay dưới trường tương ứng và không gửi request. Trong lúc lưu khoá nút để không gửi lặp. Tạo mới dùng POST; thành công quay lại danh sách, hiện toast và sản phẩm mới ở đầu. Lỗi SKU trùng hiển thị message server tại lỗi SKU, giữ nguyên dữ liệu.
- Sửa dùng `/products/:id/edit`, tải dữ liệu theo id, gửi PUT; id không tồn tại hiện “Không tìm thấy sản phẩm”.
- Xoá yêu cầu hộp xác nhận tự làm; huỷ không gọi API, đồng ý gửi DELETE, cập nhật danh sách và hiện toast.

### 4.3. Tìm kiếm, lọc, phân trang (Pha 2)

- Tìm theo tên hoặc SKU với `q`; chỉ gọi API sau khi ngừng gõ 450 ms. Lọc theo danh mục và trạng thái; đổi từ khoá/bộ lọc thì về trang 1.
- Mỗi trang 15 sản phẩm; tính tổng trang từ `total`; nút trước/sau bị khoá ở biên; hiển thị `page-current` theo dạng `2 / 8`.
- Từ khoá, bộ lọc và trang phải được đồng bộ vào URL. Mở URL trực tiếp, Back và Forward phải đồng bộ lại ô tìm kiếm, bộ lọc, trang và kết quả.
- Không sửa `src/ai/useProductSearch_ai.js`. Dùng hook đó để tái hiện lỗi với API chậm, giải thích nguyên nhân, rồi dùng hook đã sửa có huỷ request cũ bằng `AbortController`.
- Mục 4.3.5 trong file này là nơi ghi nhật ký giữ/sửa/loại bỏ. Đề yêu cầu ít nhất hai lần dùng AI ảnh hưởng đến mã nộp, nêu câu lệnh, nội dung AI, quyết định, lý do và bằng chứng kiểm chứng. Nếu không dùng AI trong Pha 2 phải ghi đúng điều đó. Không thể suy ra/khai thay trải nghiệm của thí sinh.
- Ghi chú biên được đề gợi ý: xử lý từ khoá toàn khoảng trắng và page không hợp lệ như `-3` hoặc `999`.

### 4.4. Nộp bài và cách chấm

- Đề yêu cầu commit sau từng phần với tiền tố `P1:`, `P2:`, `P3:`; nộp mã commit P2 trước phút 90 và push thư mục dự án cùng `bai_lam.md` lên repository GitHub cá nhân đúng quy ước tên. Không đưa `node_modules` lên repo.
- Tổng điểm 100. Các nhóm điểm gồm 4.1 (25), 4.2 (40), 4.3 (30), 4.4 (5). Bản chấm dùng dữ liệu/tình huống khác dữ liệu mẫu. Mục 4.1–4.2 được chấm tại commit P2, mục 4.3 trên bản cuối.

## Đối chiếu mã nguồn hiện có

Đã đọc `src/App.jsx`, `src/App.css`, các component trong `src/components`, hook trong `src/hooks` và `src/ai`, `src/data/sample.js`, `src/api/axiosClient.js`, `mock-api/server.js`, `mock-api/data.js`, `vite.config.js`, `src/main.jsx`, `package.json` và bài tự kiểm tra. Các tệp được chú thích “không sửa” trong starter kit cần được giữ nguyên theo đề.

### Phần đã có trong mã

- `src/components/ProductTable.jsx` và `ProductRow.jsx` tách bảng/dòng và dùng props; có 7 cột, nhãn test id, định dạng tiền Việt Nam và hành động sửa/xoá.
- `src/App.jsx` đã có route danh sách, thêm, sửa, dữ liệu mẫu; danh sách API có trạng thái tải/lỗi/rỗng, tìm kiếm, bộ lọc, phân trang, xác nhận xoá và toast.
- `src/components/ProductForm.jsx` có các trường form, tải danh mục/chi tiết, kiểm tra dữ liệu, POST/PUT, chống gửi lặp bằng trạng thái `saving`, và hiển thị lỗi server.
- `src/hooks/useProductSearch.js` đã dùng `AbortController` và khóa kết quả theo bộ tham số hiện tại để tránh hiển thị phản hồi lỗi thời.
- `mock-api/server.js` xác định SKU API bằng `^[A-Z]{3}\d{5}$`; mock có chế độ lỗi và chế độ chậm theo đề.

### Sai khác cần xử lý/kiểm chứng so với đề

1. `src/App.jsx`: `LIMIT` đang là 10, trong khi mục 4.2.1 và 4.3.2 yêu cầu 15.
2. `src/App.jsx`: debounce đang là 400 ms, trong khi mục 4.3.1 yêu cầu 450 ms.
3. `src/components/ProductForm.jsx`: regex SKU hiện là `^[A-Z]{3}-\d{4}$` (có gạch nối, 4 số), không khớp định dạng API và đề `ABC12345`.
4. `src/components/ProductRow.jsx` và nhãn bộ lọc trong `src/App.jsx` dùng “Đang bán/Ngừng bán”; đề yêu cầu “Đang bày bán/Tạm ngưng bán”. Khi tồn kho bằng 0 mã hiện “Hết hàng”; đề yêu cầu “Cháy hàng”.
5. `src/App.jsx` route `/products` hiện tải API; danh sách 8 sản phẩm mẫu lại ở `/products/sample`. Đề mô tả giai đoạn 4.1 hiển thị dữ liệu mẫu tại `/products`, sau đó chuyển sang API ở 4.2. Cần xác nhận trạng thái/commit pha phù hợp trước khi kết luận đây là lỗi bản cuối.
6. Hook AI `src/ai/useProductSearch_ai.js` không huỷ request cũ và không ngăn response cũ ghi đè state. Dấu hiệu tái hiện dự kiến: chạy API chậm, tìm `noi` để request chậm bắt đầu; trước khi nó trả lời, đổi sang từ khoá khác như `dao`; response `dao` có thể về trước rồi response `noi` về sau và ghi đè danh sách. Kết quả đúng phải khớp từ khoá mới nhất. Đây là suy luận từ mã và cấu hình độ trễ; chưa chạy thao tác tái hiện trong lượt này.
7. Hook hiện dùng ở trang danh sách là `src/hooks/useProductSearch.js`, không phải hook AI. Hook sửa đã có huỷ request và lọc state theo key tham số; cần kiểm chứng hành vi bằng chạy ứng dụng nếu tiếp tục hoàn thiện bài.

## Trả lời nội dung 4.3.4 bằng ghi nhận mã nguồn

- **Thao tác tái hiện dự kiến:** chạy `npm run api:cham`; mở trang danh sách, tìm `noi`, rồi đổi sang `dao` trước khi request `noi` hoàn tất.
- **Kết quả sai dự kiến:** response chậm của `noi` đến sau response `dao` và thay danh sách dù ô tìm kiếm đã là `dao`.
- **Kết quả đúng:** dữ liệu hiển thị luôn ứng với bộ tham số mới nhất; request cũ bị huỷ.
- **Nguyên nhân:** hook AI gửi request trong effect nhưng không truyền `AbortSignal`, không huỷ request khi dependency đổi/unmount, và không kiểm tra liệu response vẫn tương ứng với tham số hiện tại trước khi gọi `setData`/`setTotal`. Vì vậy response đến muộn có thể ghi đè kết quả mới hơn.
- **Tình trạng kiểm chứng:** chưa chạy server hay giao diện trong lượt này; phần trên là phân tích tĩnh mã nguồn, chưa phải bằng chứng chạy thử.

## Nhật ký dùng AI - mục 4.3.5

Đề yêu cầu nhật ký về các lần dùng AI có ảnh hưởng đến mã nộp và yêu cầu ghi bằng chứng đã chạy thử. Lượt làm việc này chỉ dùng AI để đọc/đối chiếu đề, phân tích mã hiện có và soạn tài liệu; không sửa mã nguồn và không chạy ứng dụng. Vì thế không được tính là bằng chứng cho hai lần AI ảnh hưởng đến mã, cũng không thể ghi “Không sử dụng AI trong Pha 2” nếu chưa xác nhận lịch sử làm bài của thí sinh.

| Câu lệnh/yêu cầu đã gửi | Nội dung AI đưa ra (tệp) | Quyết định | Lý do | Bằng chứng |
|---|---|---|---|---|
| Đọc đề và mã nguồn, tạo `bai_lam.md`; sau đó làm rõ nhật ký cần nằm theo yêu cầu trong tài liệu | Phân tích sai khác yêu cầu/mã và nội dung báo cáo này (`bai_lam.md`); không sinh/sửa mã nộp | Giữ phần phân tích tài liệu; chưa đưa mã do AI sinh vào bài | Ghi đúng kết quả đọc đề, không nhận vơ kiểm thử hoặc quyết định của thí sinh; nội dung là tài liệu, không ảnh hưởng mã nguồn | Đã đọc tĩnh các tệp liệt kê ở phần “Đối chiếu”; chưa chạy ứng dụng hoặc test nên không có kết quả runtime để báo cáo |

> Để hoàn tất nhật ký theo tiêu chí 4.3.5 khi thực sự dùng AI cho mã trong Pha 2, bổ sung ít nhất hai dòng cho hai lần dùng có ảnh hưởng đến mã; lưu câu lệnh, tệp/đoạn mã, quyết định giữ/sửa/loại bỏ và kết quả chạy kiểm chứng thực tế. Không thay nội dung bằng kết quả giả định ở trên.

## Ghi chú

- Tài liệu này tóm tắt yêu cầu và ghi nhận đối chiếu để hỗ trợ hoàn thiện bài; không phải bản chép nguyên văn 14 trang PDF hay xác nhận đã hoàn thành toàn bộ nghiệp vụ.
- Chưa chạy `npm run tu-kiem-tra`, chưa khởi chạy API/Vite, chưa kiểm tra giao diện 375px và chưa thực hiện commit/push.
- Các số liệu/API trong đề: API có 120 sản phẩm; GET danh sách nhận `q`, `category`, `status`, `page`, `limit`; API có độ trễ thông thường 200–1500 ms, chế độ `loi` trả 500 cho GET danh sách và chế độ `cham` làm truy vấn bắt đầu `noi` trễ 2500 ms.
