import { useState } from 'react'
import { useAppContext } from '../context/context.js'

export default function StudentList({ onEdit }) {
  const { students, deleteStudent, resetStudents, isLoading, apiError } = useAppContext()
  const [query, setQuery] = useState('')

  const normalizedQuery = query.trim().toLowerCase()
  const filteredStudents = students.filter((student) =>
    [student.name, student.email, student.major]
      .some((value) => value.toLowerCase().includes(normalizedQuery)),
  )

  function handleDelete(student) {
    if (window.confirm(`Xóa sinh viên ${student.name}?`)) deleteStudent(student.id)
  }

  return (
    <section className="card list-card" aria-labelledby="list-title">
      <div className="card-heading list-heading">
        <div>
          <span className="eyebrow">useContext</span>
          <h2 id="list-title">Danh sách sinh viên</h2>
        </div>
        <span className="count-badge">{filteredStudents.length}/{students.length}</span>
      </div>

      <div className="toolbar">
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Tìm tên, email, chuyên ngành..."
          aria-label="Tìm sinh viên"
        />
        <button className="button ghost" type="button" onClick={resetStudents}>Khôi phục data mẫu</button>
      </div>

      {apiError && <p className="api-message error" role="alert">{apiError}</p>}
      {isLoading && <p className="api-message loading-message">Đang fetch GET /students...</p>}

      <div className="table-wrapper">
        <table>
          <thead>
            <tr><th>Mã</th><th>Sinh viên</th><th>Chuyên ngành</th><th>GPA</th><th>Thao tác</th></tr>
          </thead>
          <tbody>
            {!isLoading && filteredStudents.map((student) => (
              <tr key={student.id}>
                <td><code>{student.id}</code></td>
                <td><strong>{student.name}</strong><small>{student.email}</small></td>
                <td>{student.major}</td>
                <td><span className={`gpa ${student.gpa >= 8 ? 'good' : ''}`}>{student.gpa.toFixed(1)}</span></td>
                <td className="row-actions">
                  <button className="text-button" type="button" onClick={() => onEdit(student)}>Sửa</button>
                  <button className="text-button danger" type="button" onClick={() => handleDelete(student)}>Xóa</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!isLoading && filteredStudents.length === 0 && !apiError && (
          <p className="empty-state">Không tìm thấy sinh viên phù hợp.</p>
        )}
      </div>
    </section>
  )
}
