# Hướng dẫn khai báo và sử dụng React Hooks

Tài liệu này giải thích bốn Hook cơ bản: `useState`, `useRef`, `useContext` và `useEffect`. Mỗi ví dụ đều có chú thích theo từng dòng để dễ đọc code khi thuyết trình.

## 1. Quy tắc chung khi sử dụng Hook

Hook là những hàm đặc biệt của React có tên bắt đầu bằng `use`.

- Chỉ gọi Hook ở cấp cao nhất của function component hoặc Custom Hook.
- Không gọi Hook trong `if`, vòng lặp, event handler hoặc hàm JavaScript thông thường.
- Các Hook phải được gọi theo cùng một thứ tự ở mọi lần render.
- Dùng ESLint React Hooks để phát hiện lỗi về thứ tự gọi và dependency.

```jsx
import { useState } from 'react' // Nhập Hook useState từ thư viện React.

function Counter() { // Khai báo một React function component.
  const [count, setCount] = useState(0) // Gọi Hook ở top level, không đặt trong if hoặc vòng lặp.

  if (count < 0) return null // Có thể kiểm tra điều kiện sau khi tất cả Hook đã được gọi.

  return <button onClick={() => setCount(count + 1)}>{count}</button> // Render giao diện và cập nhật state khi bấm.
} // Kết thúc component Counter.

export default Counter // Xuất component để file khác có thể import.
```

## 2. useState

### 2.1. Khái niệm

`useState` tạo một biến state cho component. State là dữ liệu được React ghi nhớ giữa các lần render. Khi gọi hàm setter, React lưu giá trị mới và lên lịch render lại component.

### 2.2. Cú pháp

```jsx
const [state, setState] = useState(initialState) // Nhận state hiện tại và hàm dùng để cập nhật state.
```

- `state`: giá trị tại lần render hiện tại.
- `setState`: hàm yêu cầu React cập nhật giá trị.
- `initialState`: giá trị ban đầu, chỉ được dùng khi component khởi tạo.

Tên thường theo quy ước `[tenBien, setTenBien]`, ví dụ `[count, setCount]`.

### 2.3. Ví dụ bộ đếm

```jsx
import { useState } from 'react' // Nhập useState để component có thể lưu dữ liệu.

function Counter() { // Khai báo component Counter.
  const [count, setCount] = useState(0) // Khởi tạo count bằng 0 và nhận hàm setCount.

  function handleIncrease() { // Khai báo hàm xử lý khi người dùng bấm nút tăng.
    setCount((currentCount) => currentCount + 1) // Tính state mới từ state gần nhất để tránh dùng snapshot cũ.
  } // Kết thúc hàm handleIncrease.

  function handleReset() { // Khai báo hàm đưa bộ đếm về giá trị ban đầu.
    setCount(0) // Yêu cầu React đổi count thành 0 và render lại.
  } // Kết thúc hàm handleReset.

  return ( // Trả về JSX mô tả giao diện của component.
    <section> {/* Tạo vùng giao diện cho bộ đếm. */}
      <p>Số lần bấm: {count}</p> {/* Hiển thị state count hiện tại. */}
      <button onClick={handleIncrease}>Tăng</button> {/* Gọi handleIncrease khi người dùng bấm. */}
      <button onClick={handleReset}>Đặt lại</button> {/* Gọi handleReset để đưa count về 0. */}
    </section> // Kết thúc vùng giao diện.
  ) // Kết thúc biểu thức JSX được return.
} // Kết thúc component Counter.

export default Counter // Xuất Counter để sử dụng ở component khác.
```

### 2.4. Ví dụ cập nhật object

Không được thay đổi trực tiếp object đang nằm trong state. Hãy tạo object mới bằng spread syntax.

```jsx
import { useState } from 'react' // Nhập Hook useState.

function ProfileForm() { // Khai báo component form hồ sơ.
  const [profile, setProfile] = useState({ name: '', age: '' }) // Khởi tạo state là một object có name và age.

  function handleNameChange(event) { // Nhận sự kiện thay đổi từ ô nhập tên.
    const newName = event.target.value // Lấy chuỗi mới mà người dùng vừa nhập.
    setProfile((currentProfile) => ({ // Dùng functional update để lấy object state gần nhất.
      ...currentProfile, // Sao chép tất cả thuộc tính cũ sang object mới.
      name: newName, // Ghi đè riêng thuộc tính name bằng giá trị mới.
    })) // Gửi object mới cho React để cập nhật state.
  } // Kết thúc hàm xử lý tên.

  return ( // Bắt đầu trả về JSX.
    <input // Tạo một ô nhập liệu.
      value={profile.name} // Biến input thành controlled input bằng state profile.name.
      onChange={handleNameChange} // Cập nhật state mỗi khi nội dung input thay đổi.
      placeholder="Nhập họ tên" // Hiện hướng dẫn khi ô nhập đang trống.
    /> // Kết thúc thẻ input tự đóng.
  ) // Kết thúc JSX.
} // Kết thúc component ProfileForm.

export default ProfileForm // Xuất component ProfileForm.
```

### 2.5. Ví dụ CRUD với array

```jsx
const [students, setStudents] = useState([]) // Khởi tạo danh sách sinh viên rỗng.

function addStudent(newStudent) { // Nhận sinh viên mới cần thêm.
  setStudents((currentStudents) => [ // Lấy danh sách mới nhất và bắt đầu tạo array mới.
    ...currentStudents, // Sao chép toàn bộ sinh viên hiện tại.
    newStudent, // Thêm sinh viên mới vào cuối danh sách.
  ]) // Cập nhật state bằng array mới.
} // Kết thúc chức năng Create.

function updateStudent(updatedStudent) { // Nhận object sinh viên đã được chỉnh sửa.
  setStudents((currentStudents) => // Lấy danh sách mới nhất trước khi cập nhật.
    currentStudents.map((student) => // Duyệt danh sách và tạo một array mới.
      student.id === updatedStudent.id // Kiểm tra đây có phải sinh viên cần sửa hay không.
        ? updatedStudent // Nếu đúng ID, thay bằng object đã chỉnh sửa.
        : student, // Nếu khác ID, giữ nguyên object hiện tại.
    ), // Kết thúc map và gửi array mới cho React.
  ) // Kết thúc lời gọi setStudents.
} // Kết thúc chức năng Update.

function deleteStudent(id) { // Nhận ID của sinh viên cần xóa.
  setStudents((currentStudents) => // Lấy danh sách mới nhất trước khi xóa.
    currentStudents.filter((student) => student.id !== id), // Tạo array không chứa sinh viên có ID cần xóa.
  ) // Cập nhật state bằng danh sách sau khi lọc.
} // Kết thúc chức năng Delete.
```

### 2.6. Khi nào dùng useState?

Dùng `useState` khi dữ liệu ảnh hưởng đến giao diện, ví dụ nội dung form, trạng thái loading, danh sách, modal đang mở hay theme. Với state phức tạp có nhiều loại action liên quan, có thể cân nhắc `useReducer`.

## 3. useRef

### 3.1. Khái niệm

`useRef` trả về một object ổn định có thuộc tính `current`. React giữ nguyên object này giữa các lần render. Thay đổi `ref.current` không làm component render lại.

### 3.2. Cú pháp

```jsx
const myRef = useRef(initialValue) // Tạo ref có giá trị ban đầu nằm trong myRef.current.
```

### 3.3. Ví dụ truy cập và focus DOM

```jsx
import { useRef } from 'react' // Nhập Hook useRef từ React.

function SearchBox() { // Khai báo component ô tìm kiếm.
  const inputRef = useRef(null) // Tạo ref; ban đầu chưa có DOM nên current là null.

  function handleFocus() { // Khai báo hàm xử lý khi người dùng bấm nút.
    inputRef.current?.focus() // Nếu DOM input đã tồn tại thì gọi phương thức focus của trình duyệt.
  } // Kết thúc hàm handleFocus.

  return ( // Bắt đầu trả về JSX.
    <div> {/* Tạo phần tử bao quanh input và button. */}
      <input ref={inputRef} placeholder="Tìm kiếm..." /> {/* Yêu cầu React gán DOM input vào inputRef.current. */}
      <button onClick={handleFocus}>Focus ô tìm kiếm</button> {/* Chạy handleFocus khi bấm nút. */}
    </div> // Kết thúc phần tử bao quanh.
  ) // Kết thúc JSX.
} // Kết thúc component SearchBox.

export default SearchBox // Xuất component SearchBox.
```

### 3.4. Ví dụ lưu timer ID

Timer ID không cần hiển thị lên giao diện nên phù hợp với ref hơn state.

```jsx
import { useEffect, useRef } from 'react' // Nhập useRef để giữ ID và useEffect để cleanup.

function AutoSave() { // Khai báo component minh họa timer.
  const timerRef = useRef(null) // Tạo nơi giữ timer ID qua các lần render.

  function scheduleSave() { // Khai báo hàm lên lịch lưu dữ liệu.
    window.clearTimeout(timerRef.current) // Hủy timer trước đó để tránh lưu nhiều lần.
    timerRef.current = window.setTimeout(() => { // Tạo timer mới và lưu ID vào ref.
      console.log('Đã tự động lưu') // Thực hiện hành động sau khi chờ đủ thời gian.
    }, 1000) // Đặt thời gian chờ là 1000 mili giây.
  } // Kết thúc hàm scheduleSave.

  useEffect(() => { // Tạo Effect chịu trách nhiệm cleanup tài nguyên bên ngoài.
    return () => { // Trả về hàm cleanup sẽ chạy khi component unmount.
      window.clearTimeout(timerRef.current) // Hủy timer còn tồn tại để tránh memory leak hoặc callback muộn.
    } // Kết thúc hàm cleanup.
  }, []) // Array rỗng vì cleanup này gắn với vòng đời của instance component.

  return <button onClick={scheduleSave}>Lên lịch lưu</button> // Cho phép người dùng tạo lại lịch lưu.
} // Kết thúc component AutoSave.

export default AutoSave // Xuất component AutoSave.
```

### 3.5. Khi nào dùng useRef?

- Focus, scroll hoặc đo một DOM element.
- Giữ timer ID, instance thư viện bên ngoài hoặc giá trị không dùng để render.
- Không dùng ref thay state nếu giá trị cần xuất hiện và cập nhật trên màn hình.
- Chỉ đọc hoặc ghi `ref.current` trong event handler hoặc Effect; không dùng trong quá trình render thông thường.

## 4. useContext

### 4.1. Khái niệm

`useContext` cho phép component đọc và đăng ký theo dõi một Context. Context truyền dữ liệu xuống nhiều tầng component mà không phải chuyển cùng một prop qua từng tầng trung gian.

Quy trình gồm ba bước:

1. Tạo Context bằng `createContext`.
2. Provider cung cấp `value` ở phía trên cây component.
3. Component con gọi `useContext` để đọc giá trị của Provider gần nhất.

### 4.2. Cú pháp

```jsx
const value = useContext(SomeContext) // Đọc value từ SomeContext Provider gần nhất ở phía trên.
```

### 4.3. Ví dụ Context hoàn chỉnh

```jsx
import { createContext, useContext, useState } from 'react' // Nhập API tạo Context và các Hook cần dùng.

const ThemeContext = createContext(null) // Tạo Context; null là fallback khi không có Provider.

function ThemeProvider({ children }) { // Tạo component chịu trách nhiệm cung cấp theme.
  const [theme, setTheme] = useState('light') // Tạo state theme với giá trị ban đầu là light.

  function toggleTheme() { // Khai báo chức năng đổi qua lại giữa hai theme.
    setTheme((currentTheme) => // Lấy theme gần nhất để tính theme tiếp theo.
      currentTheme === 'light' ? 'dark' : 'light', // Nếu đang sáng thì đổi tối, nếu đang tối thì đổi sáng.
    ) // Kết thúc lời gọi setTheme.
  } // Kết thúc hàm toggleTheme.

  const contextValue = { theme, toggleTheme } // Gom dữ liệu và hành động cần chia sẻ thành một object.

  return ( // Bắt đầu trả về Provider.
    <ThemeContext.Provider value={contextValue}> {/* Cung cấp contextValue cho toàn bộ cây con. */}
      {children} {/* Render các component con được truyền vào ThemeProvider. */}
    </ThemeContext.Provider> // Kết thúc Provider.
  ) // Kết thúc JSX.
} // Kết thúc component ThemeProvider.

function ThemeButton() { // Khai báo component nằm bên dưới ThemeProvider.
  const context = useContext(ThemeContext) // Đọc value mới nhất từ ThemeContext Provider gần nhất.

  if (!context) { // Kiểm tra component có đang nằm trong Provider hay không.
    throw new Error('ThemeButton phải nằm trong ThemeProvider') // Báo lỗi rõ ràng nếu cấu trúc cây component sai.
  } // Kết thúc kiểm tra Context.

  const { theme, toggleTheme } = context // Tách theme và hàm đổi theme từ Context.

  return ( // Bắt đầu trả về JSX của nút.
    <button onClick={toggleTheme}> {/* Gọi hàm trong Provider khi người dùng bấm. */}
      Theme hiện tại: {theme} {/* Hiển thị Context value hiện tại. */}
    </button> // Kết thúc nút.
  ) // Kết thúc JSX.
} // Kết thúc component ThemeButton.

function App() { // Khai báo component gốc của ví dụ.
  return ( // Bắt đầu trả về cây component.
    <ThemeProvider> {/* Đặt Provider phía trên component cần sử dụng Context. */}
      <ThemeButton /> {/* Component này có thể đọc ThemeContext. */}
    </ThemeProvider> // Kết thúc ThemeProvider.
  ) // Kết thúc JSX.
} // Kết thúc component App.

export default App // Xuất App làm component chính.
```

> Ví dụ dùng cú pháp `<ThemeContext.Provider>` để tương thích React 18 trở xuống. Từ React 19 có thể viết ngắn thành `<ThemeContext value={contextValue}>`.

### 4.4. Custom Hook cho Context

Custom Hook giúp không phải lặp lại kiểm tra Context ở mọi consumer.

```jsx
function useTheme() { // Khai báo Custom Hook; tên bắt đầu bằng use.
  const context = useContext(ThemeContext) // Đọc Context bên trong Custom Hook.
  if (!context) throw new Error('useTheme phải nằm trong ThemeProvider') // Báo lỗi nếu thiếu Provider.
  return context // Trả dữ liệu Context hợp lệ cho component gọi Hook.
} // Kết thúc Custom Hook.

function ThemeButton() { // Khai báo component sử dụng Custom Hook.
  const { theme, toggleTheme } = useTheme() // Đọc Context bằng API ngắn gọn và nhất quán.
  return <button onClick={toggleTheme}>{theme}</button> // Hiển thị theme và cho phép chuyển theme.
} // Kết thúc component ThemeButton.
```

### 4.5. Khi nào dùng useContext?

Dùng cho theme, ngôn ngữ, thông tin người đăng nhập hoặc dữ liệu được nhiều nhánh component sử dụng. Không nên đưa mọi state cục bộ vào một Context lớn vì khi `value` thay đổi, các consumer đọc Context có thể render lại.

## 5. useEffect

### 5.1. Khái niệm

`useEffect` đồng bộ component với hệ thống bên ngoài React, ví dụ browser API, timer, network, subscription, DOM hoặc thư viện bên thứ ba.

### 5.2. Cú pháp

```jsx
useEffect(() => { // Khai báo hàm setup được chạy sau khi React commit giao diện.
  connectToExternalSystem() // Đồng bộ với một hệ thống bên ngoài React.

  return () => { // Tùy chọn: trả về hàm cleanup.
    disconnectFromExternalSystem() // Hoàn tác setup trước khi chạy lại hoặc khi unmount.
  } // Kết thúc cleanup.
}, [dependency]) // Chỉ chạy lại khi dependency thay đổi theo Object.is.
```

Ba dạng dependency thường gặp:

```jsx
useEffect(setup) // Chạy setup sau mọi lần component commit.
useEffect(setup, []) // Gắn Effect với một instance component; production chạy setup khi mount.
useEffect(setup, [a, b]) // Chạy setup khi mount và chạy lại khi a hoặc b thay đổi.
```

Trong development với `StrictMode`, React có thể chạy thêm chu kỳ setup → cleanup → setup để kiểm tra Effect có cleanup đúng không.

### 5.3. Ví dụ đồng bộ document title

```jsx
import { useEffect, useState } from 'react' // Nhập Hook quản lý state và Effect.

function CounterWithTitle() { // Khai báo component bộ đếm.
  const [count, setCount] = useState(0) // Tạo state count với giá trị ban đầu bằng 0.

  useEffect(() => { // Khai báo quá trình đồng bộ React state với browser document.
    document.title = `Bạn đã bấm ${count} lần` // Cập nhật title bên ngoài React bằng count mới nhất.
  }, [count]) // Chạy lại Effect mỗi khi count thay đổi.

  return ( // Bắt đầu trả về JSX.
    <button onClick={() => setCount((currentCount) => currentCount + 1)}> {/* Tăng state khi bấm. */}
      Đã bấm {count} lần {/* Hiển thị count hiện tại trên giao diện. */}
    </button> // Kết thúc button.
  ) // Kết thúc JSX.
} // Kết thúc component CounterWithTitle.

export default CounterWithTitle // Xuất component.
```

### 5.4. Ví dụ đăng ký và cleanup sự kiện

```jsx
import { useEffect, useState } from 'react' // Nhập useEffect và useState.

function WindowWidth() { // Khai báo component hiển thị chiều rộng cửa sổ.
  const [width, setWidth] = useState(() => window.innerWidth) // Đọc chiều rộng một lần để tạo state ban đầu.

  useEffect(() => { // Bắt đầu Effect đồng bộ với hệ thống event của trình duyệt.
    function handleResize() { // Tạo callback chạy khi kích thước cửa sổ thay đổi.
      setWidth(window.innerWidth) // Đưa chiều rộng mới vào state để cập nhật UI.
    } // Kết thúc callback handleResize.

    window.addEventListener('resize', handleResize) // Đăng ký lắng nghe sự kiện resize của browser.

    return () => { // Trả về cleanup để hoàn tác việc đăng ký.
      window.removeEventListener('resize', handleResize) // Gỡ đúng callback khi component unmount.
    } // Kết thúc cleanup.
  }, []) // Không có reactive value bên trong nên dependency array rỗng.

  return <p>Chiều rộng: {width}px</p> // Hiển thị state width mới nhất.
} // Kết thúc component WindowWidth.

export default WindowWidth // Xuất component WindowWidth.
```

### 5.5. Ví dụ lưu state vào localStorage

```jsx
import { useEffect, useState } from 'react' // Nhập hai Hook cần dùng.

function Notes() { // Khai báo component ghi chú.
  const [note, setNote] = useState(() => { // Dùng lazy initializer để chỉ đọc storage lúc khởi tạo.
    return localStorage.getItem('note') ?? '' // Dùng dữ liệu đã lưu hoặc chuỗi rỗng nếu chưa có.
  }) // Kết thúc khai báo state note.

  useEffect(() => { // Tạo Effect đồng bộ state React ra localStorage.
    localStorage.setItem('note', note) // Ghi note mới nhất vào hệ thống lưu trữ của browser.
  }, [note]) // Chạy lại việc lưu khi note thay đổi.

  return ( // Bắt đầu trả về JSX.
    <textarea // Tạo ô nhập ghi chú nhiều dòng.
      value={note} // Điều khiển textarea bằng state note.
      onChange={(event) => setNote(event.target.value)} // Cập nhật state khi người dùng nhập.
    /> // Kết thúc textarea tự đóng trong JSX.
  ) // Kết thúc JSX.
} // Kết thúc component Notes.

export default Notes // Xuất component Notes.
```

### 5.6. Trường hợp không cần useEffect

Không dùng Effect chỉ để tính dữ liệu có thể suy ra ngay từ props hoặc state.

```jsx
function StudentSummary({ students }) { // Nhận danh sách qua props.
  const excellentStudents = students.filter((student) => student.gpa >= 8) // Tính trực tiếp trong lúc render.
  return <p>Sinh viên giỏi: {excellentStudents.length}</p> // Hiển thị kết quả mà không cần state hoặc Effect.
} // Kết thúc component StudentSummary.
```

Không nên viết:

```jsx
function StudentSummary({ students }) { // Nhận danh sách qua props.
  const [excellentStudents, setExcellentStudents] = useState([]) // Tạo state trùng lặp không cần thiết.

  useEffect(() => { // Tạo Effect chỉ để tính một giá trị nội bộ.
    setExcellentStudents(students.filter((student) => student.gpa >= 8)) // Gây thêm một lần render.
  }, [students]) // Chạy Effect khi students thay đổi.

  return <p>Sinh viên giỏi: {excellentStudents.length}</p> // UI có thể tạm dùng kết quả cũ trước khi Effect chạy.
} // Kết thúc component StudentSummary.
```

### 5.7. Khi nào dùng useEffect?

- Kết nối và ngắt kết nối WebSocket hoặc subscription.
- Đăng ký và gỡ browser event listener.
- Điều khiển timer, DOM API hoặc thư viện không thuộc React.
- Đồng bộ state với `localStorage` hoặc hệ thống ngoài.
- Fetch API thủ công trong ứng dụng đơn giản; cần xử lý cleanup/race condition.

## 6. So sánh nhanh bốn Hook

| Hook | Lưu dữ liệu qua render | Thay đổi gây render | Vai trò chính |
|---|---:|---:|---|
| `useState` | Có | Có | Dữ liệu quyết định giao diện |
| `useRef` | Có | Không | DOM và dữ liệu imperative/non-visual |
| `useContext` | Đọc value từ Provider | Có khi value Context đổi | Chia sẻ dữ liệu qua cây component |
| `useEffect` | Không phải nơi lưu state | Tự nó không render; setter bên trong có thể render | Đồng bộ với hệ thống ngoài React |

## 7. Cách chọn Hook

Đặt các câu hỏi theo thứ tự:

1. Giá trị thay đổi có cần cập nhật giao diện không? Nếu có, dùng `useState`.
2. Giá trị chỉ cần tồn tại qua render hoặc là DOM element? Dùng `useRef`.
3. Nhiều component ở các tầng khác nhau cần cùng một dữ liệu? Cân nhắc `useContext`.
4. Component phải kết nối hoặc đồng bộ với thứ nằm ngoài React? Dùng `useEffect` và nhớ cleanup.

Trong project demo này, hãy xem thêm:

- `src/context/AppContext.jsx`: `useState` và `useEffect` quản lý/lưu danh sách.
- `src/context/context.js`: tạo Context và Custom Hook `useAppContext`.
- `src/components/StudentForm.jsx`: controlled form bằng `useState`, focus DOM bằng `useRef`.
- `src/components/StudentList.jsx`: đọc CRUD functions bằng `useContext`.
- `src/App.jsx`: đồng bộ số lượng sinh viên với `document.title` bằng `useEffect`.
