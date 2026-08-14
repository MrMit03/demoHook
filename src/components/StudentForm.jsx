import { useEffect, useRef, useState } from 'react'
import { useAppContext } from '../context/context.js'

const emptyForm = { name: '', email: '', major: 'Software Engineering', gpa: '' }

export default function StudentForm({ editingStudent, onFinishEditing }) {
  const { addStudent, updateStudent } = useAppContext()
  // Component đổi key khi chuyển sinh viên, nên initializer lấy đúng dữ liệu
  // mà không cần một Effect chỉ để copy props sang state.
  const [form, setForm] = useState(() => editingStudent ? {
    name: editingStudent.name,
    email: editingStudent.email,
    major: editingStudent.major,
    gpa: String(editingStudent.gpa),
  } : emptyForm)
  const [error, setError] = useState('')

  // useRef: giữ tham chiếu DOM qua các lần render, thay đổi ref không gây render mới.
  const nameInputRef = useRef(null)

  // useEffect tương tác với hệ thống ngoài React (DOM), không dùng để tính state.
  useEffect(() => {
    nameInputRef.current?.focus()
  }, [])

  function handleChange(event) {
    const { name, value } = event.target
    setForm((currentForm) => ({ ...currentForm, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const gpa = Number(form.gpa)

    if (!form.name.trim() || !form.email.trim()) {
      setError('Họ tên và email không được để trống.')
      nameInputRef.current?.focus()
      return
    }

    if (Number.isNaN(gpa) || gpa < 0 || gpa > 10) {
      setError('GPA phải là một số từ 0 đến 10.')
      return
    }

    const student = {
      id: editingStudent?.id ?? `SE-${crypto.randomUUID().slice(0, 6).toUpperCase()}`,
      name: form.name.trim(),
      email: form.email.trim(),
      major: form.major,
      gpa,
    }

    const wasSaved = editingStudent
      ? await updateStudent(student)
      : await addStudent(student)

    if (!wasSaved) {
      setError('Không thể lưu. Kiểm tra JSON Server và thử lại.')
      return
    }

    setForm(emptyForm)
    setError('')
    onFinishEditing()
    nameInputRef.current?.focus()
  }

  function handleCancel() {
    setForm(emptyForm)
    setError('')
    onFinishEditing()
  }

  return (
    <section className="card form-card" aria-labelledby="form-title">
      <div className="card-heading">
        <div>
          <span className="eyebrow">useState + useRef</span>
          <h2 id="form-title">{editingStudent ? 'Cập nhật sinh viên' : 'Thêm sinh viên'}</h2>
        </div>
        {editingStudent && <span className="editing-badge">Đang sửa {editingStudent.id}</span>}
      </div>

      <form onSubmit={handleSubmit}>
        <label>
          Họ và tên
          <input
            ref={nameInputRef}
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Ví dụ: Nguyễn Văn A"
          />
        </label>

        <label>
          Email
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="student@fpt.edu.vn"
          />
        </label>

        <div className="form-row">
          <label>
            Chuyên ngành
            <select name="major" value={form.major} onChange={handleChange}>
              <option>Software Engineering</option>
              <option>Artificial Intelligence</option>
              <option>Digital Marketing</option>
              <option>Information Assurance</option>
            </select>
          </label>
          <label>
            GPA
            <input
              type="number"
              name="gpa"
              min="0"
              max="10"
              step="0.1"
              value={form.gpa}
              onChange={handleChange}
              placeholder="0 - 10"
            />
          </label>
        </div>

        {error && <p className="error" role="alert">{error}</p>}

        <div className="form-actions">
          <button className="button primary" type="submit">
            {editingStudent ? 'Lưu thay đổi' : 'Thêm sinh viên'}
          </button>
          {editingStudent && (
            <button className="button ghost" type="button" onClick={handleCancel}>Hủy</button>
          )}
        </div>
      </form>
    </section>
  )
}
