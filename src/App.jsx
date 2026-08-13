import { useEffect, useState } from 'react'
import HookMap from './components/HookMap.jsx'
import StudentForm from './components/StudentForm.jsx'
import StudentList from './components/StudentList.jsx'
import { useAppContext } from './context/context.js'

function Header() {
  const { theme, toggleTheme, saveStatus } = useAppContext()

  return (
    <header className="app-header">
      <a className="brand" href="#top" aria-label="React Hooks Lab">
        <span className="brand-mark">⚛</span>
        <span><strong>Hooks Lab</strong><small>FER202 · ReactJS</small></span>
      </a>
      <div className="header-actions">
        <span className="save-status"><i />{saveStatus}</span>
        <button className="theme-button" type="button" onClick={toggleTheme}>
          {theme === 'light' ? '☾ Chế độ tối' : '☀ Chế độ sáng'}
        </button>
      </div>
    </header>
  )
}

export default function App() {
  const { students } = useAppContext()
  const [editingStudent, setEditingStudent] = useState(null)
  // Chỉ chạy lại khi số lượng sinh viên thay đổi.
  useEffect(() => {
    document.title = `${students.length} sinh viên · React Hooks Lab`
  }, [students.length])

  return (
    <div id="top" className="app-shell">
      <Header />
      <main>
        <section className="hero">
          <span className="kicker">Interactive demo · React 19</span>
          <h1>Bốn Hooks. Một luồng dữ liệu rõ ràng.</h1>
          <p>Thử thêm, sửa, xóa và tìm kiếm. Mở DevTools để quan sát state, context, effect và ref phối hợp.</p>
          <div className="hero-stats">
            <div><strong>{students.length}</strong><span>Sinh viên</span></div>
            <div><strong>4</strong><span>Hooks cốt lõi</span></div>
            <div><strong>CRUD</strong><span>Luồng demo</span></div>
          </div>
        </section>

        <HookMap />

        <div className="workspace-grid">
          <StudentForm
            key={editingStudent?.id ?? 'new-student'}
            editingStudent={editingStudent}
            onFinishEditing={() => setEditingStudent(null)}
          />
          <StudentList onEdit={setEditingStudent} />
        </div>
      </main>
      <footer>React Hooks Lab · Demo phục vụ thuyết trình FER202</footer>
    </div>
  )
}
