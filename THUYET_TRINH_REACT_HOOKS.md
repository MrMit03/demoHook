# React Hooks: useState, useRef, useContext, useEffect

> Thời lượng gợi ý: 18–22 phút trình bày + 5 phút demo và hỏi đáp.

## Slide 1 — Mở đầu

**Thông điệp chính:** Hooks là các hàm cho phép function component “kết nối” vào state, context, ref và vòng đời của React mà không cần viết class.

- Hooks được giới thiệu công khai tại React Conf 2018.
- Bản ổn định đầu tiên: **React 16.8.0, ngày 06/02/2019**.
- Bốn Hook trong bài đều có mặt từ React 16.8; không nên nói từng Hook ra đời vào bốn năm khác nhau.
- Hooks không xóa bỏ class component. Class vẫn được hỗ trợ, nhưng tài liệu React hiện khuyên dùng function component cho code mới.

**Lời dẫn:** “Trước 2019, muốn dùng state và lifecycle, ta thường viết class. Hooks đưa các khả năng đó vào function component và cho phép gom logic theo chức năng.”

## Slide 2 — Vì sao Hooks ra đời?

Ba vấn đề React team nêu ra:

1. Logic có state khó tái sử dụng: thường cần Higher-Order Component hoặc Render Props, dễ tạo “wrapper hell”.
2. Component phức tạp khó hiểu: logic liên quan bị tách giữa `componentDidMount`, `componentDidUpdate`, `componentWillUnmount`; logic không liên quan lại bị dồn chung.
3. Class gây khó học và khó tối ưu: phải hiểu `this`, binding method, constructor và lifecycle.

Hooks cho phép tách logic liên quan thành Custom Hook mà không đổi cây component.

## Slide 3 — Hai quy tắc bắt buộc

1. Chỉ gọi Hook ở **top level** — không gọi trong `if`, vòng lặp hay hàm lồng nhau.
2. Chỉ gọi Hook từ React function component hoặc Custom Hook.

**Vì sao?** React ghi nhớ state theo **thứ tự gọi Hook**. Nếu thứ tự đổi giữa hai lần render, React không còn ghép đúng state với Hook tương ứng.

```jsx
// Sai
if (isLoggedIn) {
  const [name, setName] = useState('')
}

// Đúng
const [name, setName] = useState('')
if (!isLoggedIn) return <Login />
```

## Slide 4 — useState là gì?

`useState` thêm một biến state vào component. State là “bộ nhớ” của UI; khi cập nhật, React lên lịch render lại.

```jsx
const [students, setStudents] = useState(seedStudents)
```

- `students`: snapshot của state ở lần render hiện tại.
- `setStudents`: yêu cầu React dùng state mới và render lại.
- Initial state chỉ dùng ở lần render đầu tiên.
- State có thể là number, string, boolean, object, array…
- Không mutate object/array đang nằm trong state; tạo giá trị mới.

```jsx
// Create
setStudents(current => [...current, newStudent])

// Update
setStudents(current => current.map(s => s.id === edited.id ? edited : s))

// Delete
setStudents(current => current.filter(s => s.id !== id))
```

**Cơ chế:** event → gọi setter → React xếp update vào hàng đợi/batch → gọi lại component → tạo JSX mới → commit phần DOM cần thay đổi.

## Slide 5 — useState so với cách cũ và useReducer

| Tiêu chí | `useState` | `this.state` / `this.setState` trong class | `useReducer` |
|---|---|---|---|
| Cú pháp | Ngắn, không có `this` | Nhiều boilerplate hơn | Nhiều cấu trúc hơn |
| Cập nhật object | Setter **thay thế** giá trị | `setState` shallow-merge object | Reducer trả state mới |
| Phù hợp | State nhỏ, độc lập | Code class cũ | State phức tạp, nhiều action |
| Tái sử dụng logic | Dễ đưa vào Custom Hook | Thường dùng HOC/render props | Có thể kết hợp Custom Hook |
| Nhược điểm | Nhiều state liên quan dễ rải rác | `this`, binding, lifecycle | Action/reducer dài dòng |

**Lưu ý hay bị hỏi:** gọi `setCount(count + 1)` ba lần trong cùng event thường cùng đọc một snapshot. Khi update dựa trên giá trị cũ, dùng `setCount(c => c + 1)`.

## Slide 6 — useRef là gì?

`useRef(initialValue)` trả về cùng một object `{ current }` qua mọi lần render.

```jsx
const nameInputRef = useRef(null)

<input ref={nameInputRef} />
<button onClick={() => nameInputRef.current?.focus()}>Focus</button>
```

Hai công dụng chính:

- Tham chiếu DOM: focus, đo kích thước, tích hợp thư viện ngoài.
- Giữ giá trị không dùng để render: timer ID, previous value, instance bên ngoài.

Thay đổi `ref.current` **không làm render lại**. Đây vừa là ưu điểm hiệu năng vừa là lý do không dùng ref để chứa dữ liệu cần hiển thị.

## Slide 7 — useRef so với state và createRef

| Tiêu chí | `useRef` | `useState` | `createRef` trong class |
|---|---|---|---|
| Tồn tại qua render | Có | Có | Có khi lưu ở instance class |
| Thay đổi gây render | Không | Có | Không |
| Công dụng chính | DOM/giá trị imperative | Dữ liệu tạo UI | DOM trong class |
| Cách truy cập | `ref.current` | value + setter | `this.myRef.current` |

**Ưu:** gọn, ổn định qua render, tránh render không cần thiết.  
**Nhược:** mutable, React không theo dõi, lạm dụng dễ làm luồng dữ liệu khó đoán. Không đọc/ghi `ref.current` trong lúc render, trừ khởi tạo có thể dự đoán được.

## Slide 8 — useContext là gì?

Context truyền dữ liệu qua cây component mà không phải chuyển props qua mọi tầng (prop drilling).

```jsx
const AppContext = createContext(null)

function AppProvider({ children }) {
  const [students, setStudents] = useState([])
  return <AppContext value={{ students, setStudents }}>{children}</AppContext>
}

function StudentList() {
  const { students } = useContext(AppContext)
  return students.map(/* ... */)
}
```

Component đọc giá trị của Provider gần nhất phía trên. Khi `value` đổi theo `Object.is`, các consumer liên quan render lại.

Use case tốt: theme, user đăng nhập, locale, dữ liệu dùng ở nhiều nhánh. Context không tự thay thế hoàn toàn Redux/Zustand và cũng không phải database.

> React 19 cho phép `<SomeContext value={...}>`; code React cũ thường viết `<SomeContext.Provider value={...}>`.

## Slide 9 — useContext so với props và thư viện state

| Tiêu chí | Props | Context | Redux/Zustand (khái quát) |
|---|---|---|---|
| Luồng dữ liệu | Tường minh từng tầng | Bỏ qua tầng trung gian | Store ngoài cây component |
| Setup | Ít nhất | Nhẹ | Nhiều khái niệm/dependency hơn |
| Tái render | Dễ kiểm soát theo props | Consumer render khi value đổi | Thường có selector chi tiết |
| Phù hợp | Parent-child gần nhau | Dữ liệu toàn nhánh, tần suất đổi vừa | State toàn app lớn/phức tạp |

**Ưu Context:** built-in, ít code, giải quyết prop drilling.  
**Nhược:** dependency bị ẩn; một object `value` đổi có thể khiến nhiều consumer render. Có thể tách Context theo miền, ổn định value/function khi thực sự cần tối ưu.

Trước `useContext`, function component thường đọc context bằng render prop:

```jsx
<ThemeContext.Consumer>
  {theme => <Button theme={theme} />}
</ThemeContext.Consumer>
```

Class component có thể dùng `static contextType` rồi đọc `this.context`. `useContext` ngắn hơn, đọc được nhiều Context tự nhiên hơn và dễ đặt trong Custom Hook; đổi lại vẫn có cùng đặc tính consumer render lại khi Provider đổi.

## Slide 10 — useEffect là gì và hoạt động thế nào?

`useEffect` dùng để **đồng bộ component với hệ thống bên ngoài React**: network, subscription, timer, DOM/browser API, widget ngoài.

```jsx
useEffect(() => {
  localStorage.setItem('students', JSON.stringify(students)) // setup
  return () => clearSomething()                              // cleanup
}, [students])
```

Sau khi React commit UI:

1. Lần đầu: chạy setup.
2. Dependency đổi: chạy cleanup bằng giá trị cũ, rồi setup bằng giá trị mới.
3. Component unmount: chạy cleanup lần cuối.

Ba kiểu dependency:

```jsx
useEffect(fn)        // sau mọi commit
useEffect(fn, [])    // khi mount (development Strict Mode kiểm tra thêm 1 chu kỳ)
useEffect(fn, [a,b]) // khi a hoặc b đổi theo Object.is
```

Effect chỉ chạy ở client, không chạy trong server rendering. Nếu không đồng bộ hệ thống ngoài, thường không cần Effect; dữ liệu tính được từ props/state nên tính ngay lúc render.

## Slide 11 — useEffect so với lifecycle class

| Class lifecycle | Hook tương ứng gần đúng |
|---|---|
| `componentDidMount` | `useEffect` với dependency phù hợp |
| `componentDidUpdate` | Cùng Effect chạy khi dependency đổi |
| `componentWillUnmount` | Hàm cleanup trả về từ Effect |

**Khác biệt tư duy:** không nên ánh xạ máy móc “mount/update/unmount”. Một Effect mô tả **một quá trình đồng bộ**. Nhiều concern độc lập nên dùng nhiều Effect độc lập.

**Ưu:** setup và cleanup liên quan nằm cạnh nhau; tách concern tốt; dùng được trong Custom Hook.  
**Nhược:** dependency sai gây stale closure hoặc vòng lặp; fetch thủ công cần xử lý race condition; Strict Mode development dễ khiến người mới tưởng effect “chạy hai lần”.

So với lựa chọn khác:

- `useLayoutEffect`: chạy trước khi browser repaint; dùng cho đo/điều chỉnh layout, nhưng có thể chặn paint.
- Event handler: side effect do người dùng bấm nên thường đặt trực tiếp trong handler, không vòng qua Effect.
- Data fetching library/framework: phù hợp hơn Effect thủ công khi cần cache, SSR, deduplication, retry.

## Slide 12 — Bốn Hook phối hợp trong demo

```text
AppProvider
├── useState: students, theme, saveStatus
├── useEffect: students → localStorage; theme → DOM
└── useContext: chia sẻ dữ liệu + CRUD
    ├── StudentForm
    │   ├── useState: dữ liệu form, lỗi
    │   └── useRef + useEffect: focus input khi chuyển chế độ sửa
    └── StudentList
        └── useState: từ khóa tìm kiếm cục bộ
```

Điểm cần nhấn mạnh: state đặt gần nơi dùng nhất; chỉ đưa lên Context dữ liệu thực sự dùng chung; ref dành cho imperative/non-visual; effect dành cho đồng bộ bên ngoài.

## Slide 13 — Kịch bản live demo (5 phút)

1. Giới thiệu seed data và vị trí `AppProvider` trong `main.jsx`.
2. Gõ vào form để cho thấy controlled input dùng `useState`.
3. Thêm sinh viên; bảng tự cập nhật qua Context.
4. Sửa sinh viên; chỉ vào việc input tự focus nhờ `useRef`.
5. Xóa rồi reload trang; dữ liệu vẫn còn nhờ Effect + `localStorage`.
6. Đổi dark mode; theme truyền qua Context và Effect cập nhật DOM.
7. Mở source/React DevTools; chỉ dependency arrays và cleanup timer.

## Slide 14 — Lỗi phổ biến và checklist

- Gọi Hook trong điều kiện/vòng lặp.
- Mutate state: `students.push(...)` rồi set lại cùng reference.
- Dùng state cho timer ID hoặc dùng ref cho dữ liệu cần render.
- Thiếu dependency, tạo stale closure; hoặc dependency là object/function mới mỗi render.
- Dùng Effect để tính derived state, gây thêm một render không cần thiết.
- Quên cleanup subscription/timer.
- Đặt mọi state vào một Context khổng lồ.
- Dùng index làm `key` cho danh sách CRUD thay vì ID ổn định.

## Slide 15 — Kết luận

- `useState`: bộ nhớ **reactive** của UI.
- `useRef`: bộ nhớ **không reactive** và cầu nối tới DOM.
- `useContext`: kênh phân phối dữ liệu theo cây component.
- `useEffect`: cầu nối đồng bộ React với hệ thống bên ngoài.

**Câu chốt:** “Chọn Hook theo vai trò của dữ liệu: cần vẽ lại UI → state; không cần vẽ lại → ref; nhiều component cần đọc → context; phải đồng bộ ra bên ngoài → effect.”

## Câu hỏi phản biện có thể gặp

**1. Hooks có thay thế hoàn toàn class không?**  
Không. Class vẫn được React hỗ trợ; function component được khuyên dùng cho code mới. Error Boundary truyền thống vẫn thường là class, dù framework/library có thể cung cấp abstraction.

**2. Context có phải state management không?**  
Context là cơ chế truyền value. State vẫn được tạo bởi `useState`/`useReducer` hoặc store khác. Context + reducer có thể đủ cho app vừa và nhỏ.

**3. Tại sao Effect chạy hai lần khi development?**  
Trong Strict Mode, React chạy thêm một chu kỳ setup-cleanup để phát hiện Effect thiếu cleanup. Production không có bước kiểm tra này.

**4. useRef có nhanh hơn useState không?**  
Không nên nói chung là “nhanh hơn”. Ref không render lại vì React không theo dõi thay đổi của nó; chỉ dùng khi thay đổi đó không cần phản ánh ngay lên UI.

**5. Có nên fetch API bằng useEffect?**  
Có thể trong demo/app client đơn giản. App thực tế có SSR/cache thường nên dùng cơ chế data fetching của framework hoặc thư viện chuyên dụng.

## Nguồn chính thức

- React 16.8 release (06/02/2019): https://legacy.reactjs.org/blog/2019/02/06/react-v16.8.0.html
- Lý do React Hooks ra đời: https://legacy.reactjs.org/docs/hooks-intro.html
- useState: https://react.dev/reference/react/useState
- useRef: https://react.dev/reference/react/useRef
- useContext: https://react.dev/reference/react/useContext
- useEffect: https://react.dev/reference/react/useEffect
- Class Component: https://react.dev/reference/react/Component
- Rules of Hooks: https://react.dev/reference/rules/rules-of-hooks
