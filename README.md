# React Hooks Lab — FER202

Demo CRUD sinh viên minh họa `useState`, `useRef`, `useContext` và `useEffect` trong cùng một luồng dữ liệu.

Ứng dụng được chia thành ba trang dùng hash routing: **Tổng quan**, **Thực hành Hooks** và
**Quản lý sinh viên**. `AppProvider` nằm ngoài các trang nên theme và dữ liệu sinh viên được chia sẻ
xuyên suốt; lựa chọn sáng/tối còn được lưu vào `localStorage` để giữ nguyên sau khi tải lại.

## Chạy project

Yêu cầu Node.js 20.19+ hoặc 22.12+.

```bash
npm install
npm run dev
```

Mở địa chỉ Vite in ra trong terminal (thường là `http://localhost:5173`).

Kiểm tra trước khi nộp:

```bash
npm run lint
npm run build
```

## Kịch bản demo nhanh

1. Nhập sinh viên mới: `useState` giữ từng giá trị form và danh sách.
2. Bấm **Sửa**: `key` tạo đúng phiên form; `useRef` + `useEffect` focus ô họ tên.
3. Thêm/sửa/xóa rồi reload: `useEffect` đã đồng bộ dữ liệu với `localStorage`.
4. Bật chế độ tối: Context đưa theme xuống `Header`; Effect đồng bộ theme với DOM.
5. Gõ tìm kiếm: state cục bộ ở `StudentList`, không cần đưa lên Context.
6. Mở React DevTools để quan sát `AppProvider`, `StudentForm`, `StudentList` và các Hooks.

## Phòng thí nghiệm Hooks trên giao diện

- `useState`: kéo thanh GPA để lọc sinh viên đủ điều kiện học bổng và quan sát UI render lại.
- `useRef`: chọn sinh viên, focus thẻ DOM và đọc kích thước thật của phần tử.
- `useContext`: component con ở tầng sâu đọc số lượng, GPA trung bình, theme và đổi theme không cần prop drilling.
- `useEffect`: chạy/dừng trình chiếu sinh viên; interval tự đổi dữ liệu, cập nhật title và được cleanup khi dừng.

## Cấu trúc chính

```text
src/
├── components/
│   ├── HookMap.jsx
│   ├── StudentForm.jsx
│   └── StudentList.jsx
├── context/
│   ├── AppContext.jsx
│   └── context.js
├── data/students.js
├── pages/
│   ├── HomePage.jsx
│   ├── HooksPage.jsx
│   └── StudentsPage.jsx
├── App.jsx
├── main.jsx
└── styles.css
```

Nội dung nói theo slide nằm trong `THUYET_TRINH_REACT_HOOKS.md`.

Hướng dẫn cú pháp và các ví dụ được chú thích theo từng dòng nằm trong
`HUONG_DAN_SU_DUNG_REACT_HOOKS.md`.
