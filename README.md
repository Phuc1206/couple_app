# Góc tình iu

Ứng dụng React + TypeScript dùng Firebase để đồng bộ dữ liệu giữa hai người. Cùng một giao diện có thể chạy trên trình duyệt hoặc được đóng gói bằng Electron.

## Yêu cầu

- Node.js và npm
- Các biến môi trường Firebase được cấu hình trong `.env`:
  `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`,
  `VITE_FIREBASE_STORAGE_BUCKET`, `VITE_FIREBASE_MESSAGING_SENDER_ID`,
  `VITE_FIREBASE_APP_ID`, và `VITE_FIREBASE_MEASUREMENT_ID`

Không đưa service-account key, credentials hoặc secret vào biến `VITE_*` vì các giá trị này được gửi đến trình duyệt. Không commit file `.env` lên repository.

## Chạy trên web

```sh
npm install
npm run dev:web
```

Tạo bản web production trong `dist/`:

```sh
npm run build:web
npm run preview:web
```

Deploy nội dung `dist/` lên static hosting có HTTPS. Router dùng URL hash nên không cần cấu hình rewrite đường dẫn. Thông báo trình duyệt có thể bật và gửi thử trong trang Profile; web cần HTTPS, service worker được đăng ký tự động và quyền thông báo đã được cấp. Hiện thông báo phát sinh từ đồng bộ Firebase khi app đang mở; chưa có push server để gửi khi app đã đóng. Trên iPhone cần thêm app vào Màn hình chính và iOS 16.4 trở lên.

## Deploy GitHub Pages và thêm lên iPhone

Workflow `.github/workflows/deploy-pages.yml` tự build và deploy khi có push lên nhánh `main`. Trong GitHub, thêm các Repository variables sau tại **Settings → Secrets and variables → Actions → Variables**:

- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`
- `VITE_FIREBASE_MEASUREMENT_ID`

Sau đó chọn **Settings → Pages → Build and deployment → GitHub Actions**, rồi push code lên GitHub. Với repo này URL Pages mặc định là `https://phuc1206.github.io/couple_app/`.

Mở URL đó trong Safari trên iPhone, chọn **Share → Add to Home Screen** để tạo biểu tượng mở app toàn màn hình. Manifest và icon iPhone đã được cấu hình; đây chưa phải widget iOS. Các giá trị Firebase `VITE_*` được nhúng vào mã web công khai, nên chúng không thay thế Firebase Security Rules.

## Chạy và đóng gói Electron

```sh
npm run dev
npm run build
```

Lệnh Electron tiếp tục dùng cấu hình hiện tại, bao gồm cửa sổ desktop, tray, chạy nền và native notifications.

## Phạm vi hiện tại

Các trang hiện được đăng ký route: Home, Mood Calendar, Diary, Todo, SOS và Profile. Hai trạng thái ở Home giữ nguyên danh sách lựa chọn cũ; riêng lịch cho phép mỗi người chọn một trong năm mood mỗi ngày, xem và sửa ngày đã qua. Mood lịch được lưu thêm vào trường `phucMood`/`linhMood` trong tài liệu ngày hiện có của `diary_shared`, tách biệt với trạng thái Home; dữ liệu cũ không bị xóa và Firestore rules không được thay đổi. Chat cùng các file liên quan đã được gỡ khỏi mã; Map và Memories là placeholder không được dùng nên cũng đã được dọn. Trạng thái online vẫn dựa trên heartbeat; offline khi đóng tab không đảm bảo tuyệt đối. Source hiện không có đăng nhập Firebase: lựa chọn Phúc/Linh trên giao diện không phải xác thực, vì vậy hãy kiểm tra Firestore Security Rules trước khi public web.
