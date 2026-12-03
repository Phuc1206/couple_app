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

Deploy nội dung `dist/` lên static hosting có HTTPS. Router dùng URL hash nên không cần cấu hình rewrite đường dẫn. Thông báo trình duyệt có thể bật trong trang Profile; trình duyệt cần hỗ trợ Notifications và cấp quyền. Thông báo chỉ hoạt động khi trang web đang mở.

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

Home, Diary, Todo, SOS, Profile và Chat có route. Chat chưa có nút trong thanh điều hướng. Map và Memories hiện là placeholder chưa được đăng ký route. Trạng thái online được cập nhật bằng heartbeat; việc báo offline khi đóng tab dựa trên sự kiện trình duyệt nên không đảm bảo tuyệt đối. Source hiện không có luồng đăng nhập Firebase; hãy kiểm tra Firestore Security Rules trước khi public web. Không có schema hoặc rules nào được thay đổi trong bản chuyển đổi này.
