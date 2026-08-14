import { useState } from 'react'
import StudentForm from '../components/StudentForm.jsx'
import StudentList from '../components/StudentList.jsx'
import { useAppContext } from '../context/context.js'

export default function StudentsPage() {
  const { students, saveStatus, isLoading, apiError } = useAppContext()
  const [editingStudent, setEditingStudent] = useState(null)

  return (
    <>
      <section className="inner-page-hero student-page-hero">
        <div>
          <span className="kicker">Trang 3 · Ứng dụng thực tế</span>
          <h1>CRUD sinh viên.</h1>
          <p>
            Thêm, sửa, xóa và tìm kiếm dữ liệu. Danh sách được Context chia sẻ sang trang Thực hành Hooks
            và Effect tự lưu vào localStorage.
          </p>
        </div>
        <div className="page-summary">
          <strong>{isLoading ? '...' : students.length}</strong>
          <span>{apiError ? 'JSON Server offline' : `Sinh viên · ${saveStatus}`}</span>
        </div>
      </section>

      <div className="workspace-grid">
        <StudentForm
          key={editingStudent?.id ?? 'new-student'}
          editingStudent={editingStudent}
          onFinishEditing={() => setEditingStudent(null)}
        />
        <StudentList onEdit={setEditingStudent} />
      </div>

      <div className="cross-page-tip">
        <span>Đã thay đổi dữ liệu?</span>
        <p>Chuyển sang trang Thực hành Hooks để thấy cả bốn ví dụ sử dụng danh sách mới.</p>
        <a href="#/hooks">Xem kết quả trên Hooks →</a>
      </div>
    </>
  )
}
