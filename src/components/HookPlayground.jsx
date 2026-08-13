import { useEffect, useRef, useState } from 'react'
import { useAppContext } from '../context/context.js'

function HookCode({ children }) {
  return <code className="hook-code">{children}</code>
}

function StateDemo({ students }) {
  const [minimumGpa, setMinimumGpa] = useState(8)
  const qualifiedStudents = students.filter((student) => student.gpa >= minimumGpa)

  return (
    <article className="lab-card lab-state" id="demo-use-state">
      <div className="lab-card-heading">
        <span className="hook-number">01</span>
        <div>
          <span className="eyebrow">Dữ liệu làm thay đổi UI</span>
          <h3>useState · Lọc học bổng</h3>
        </div>
      </div>

      <p className="lab-description">
        Thay đổi GPA tối thiểu. State được cập nhật, component render lại và danh sách đủ điều kiện đổi ngay.
      </p>

      <HookCode>{`const [minimumGpa, setMinimumGpa] = useState(${minimumGpa})`}</HookCode>

      <div className="state-control">
        <div className="range-heading">
          <label htmlFor="gpa-range">GPA tối thiểu</label>
          <output htmlFor="gpa-range">{minimumGpa.toFixed(1)}</output>
        </div>
        <input
          id="gpa-range"
          type="range"
          min="0"
          max="10"
          step="0.1"
          value={minimumGpa}
          onChange={(event) => setMinimumGpa(Number(event.target.value))}
        />
        <div className="preset-buttons" aria-label="Chọn nhanh mức GPA">
          {[7, 8, 9].map((gpa) => (
            <button
              className={minimumGpa === gpa ? 'active' : ''}
              type="button"
              key={gpa}
              onClick={() => setMinimumGpa(gpa)}
            >
              GPA ≥ {gpa}
            </button>
          ))}
        </div>
      </div>

      <div className="observation-box">
        <span>Kết quả render</span>
        <strong>{qualifiedStudents.length}/{students.length} sinh viên đủ điều kiện</strong>
        <div className="student-chips">
          {qualifiedStudents.map((student) => (
            <span key={student.id}>{student.name} · {student.gpa.toFixed(1)}</span>
          ))}
          {qualifiedStudents.length === 0 && <em>Chưa có sinh viên phù hợp</em>}
        </div>
      </div>
    </article>
  )
}

function RefDemo({ students }) {
  const [selectedStudentId, setSelectedStudentId] = useState(students[0]?.id ?? '')
  const [measurement, setMeasurement] = useState('Chưa đo kích thước')
  const studentCardRef = useRef(null)
  const selectedStudent = students.find((student) => student.id === selectedStudentId) ?? students[0]

  function focusStudentCard() {
    studentCardRef.current?.focus()
  }

  function measureStudentCard() {
    const rectangle = studentCardRef.current?.getBoundingClientRect()
    if (!rectangle) return
    setMeasurement(`${Math.round(rectangle.width)} × ${Math.round(rectangle.height)} px`)
  }

  return (
    <article className="lab-card lab-ref" id="demo-use-ref">
      <div className="lab-card-heading">
        <span className="hook-number">02</span>
        <div>
          <span className="eyebrow">Cầu nối tới DOM</span>
          <h3>useRef · Focus và đo phần tử</h3>
        </div>
      </div>

      <p className="lab-description">
        Ref giữ DOM thật của thẻ bên dưới. Bấm nút để focus hoặc gọi Browser API mà không tìm DOM bằng selector.
      </p>

      <HookCode>{'const studentCardRef = useRef(null)'}</HookCode>

      <label className="student-picker">
        Sinh viên cần quan sát
        <select value={selectedStudent?.id ?? ''} onChange={(event) => setSelectedStudentId(event.target.value)}>
          {students.map((student) => <option key={student.id} value={student.id}>{student.name}</option>)}
        </select>
      </label>

      {selectedStudent ? (
        <div className="ref-student-card" ref={studentCardRef} tabIndex="-1">
          <span className="student-avatar">{selectedStudent.name.charAt(0)}</span>
          <div>
            <strong>{selectedStudent.name}</strong>
            <small>{selectedStudent.id} · GPA {selectedStudent.gpa.toFixed(1)}</small>
          </div>
          <span className="ref-label">ref.current</span>
        </div>
      ) : (
        <p className="empty-lab">Hãy thêm một sinh viên để thử useRef.</p>
      )}

      <div className="lab-actions">
        <button className="button primary" type="button" onClick={focusStudentCard} disabled={!selectedStudent}>
          Focus thẻ DOM
        </button>
        <button className="button ghost" type="button" onClick={measureStudentCard} disabled={!selectedStudent}>
          Đo kích thước
        </button>
      </div>

      <div className="observation-box compact">
        <span>Kết quả đọc từ DOM</span>
        <strong>{measurement}</strong>
      </div>
    </article>
  )
}

function ContextDeepChild() {
  const { students, theme, toggleTheme } = useAppContext()
  const averageGpa = students.length
    ? students.reduce((total, student) => total + student.gpa, 0) / students.length
    : 0

  return (
    <div className="context-consumer">
      <span className="consumer-path">AppProvider → Level 1 → Level 2 → Consumer</span>
      <div className="context-stats">
        <div><strong>{students.length}</strong><span>Sinh viên</span></div>
        <div><strong>{averageGpa.toFixed(1)}</strong><span>GPA trung bình</span></div>
        <div><strong>{theme}</strong><span>Theme từ Context</span></div>
      </div>
      <button className="button primary" type="button" onClick={toggleTheme}>Đổi theme từ component tầng sâu</button>
    </div>
  )
}

function ContextLevelTwo() {
  return <ContextDeepChild />
}

function ContextLevelOne() {
  return <ContextLevelTwo />
}

function ContextDemo() {
  return (
    <article className="lab-card lab-context" id="demo-use-context">
      <div className="lab-card-heading">
        <span className="hook-number">03</span>
        <div>
          <span className="eyebrow">Bỏ qua prop drilling</span>
          <h3>useContext · Dữ liệu xuyên nhiều tầng</h3>
        </div>
      </div>

      <p className="lab-description">
        Consumer nằm sâu ba tầng nhưng đọc trực tiếp danh sách và theme từ Provider, không cần truyền props qua Level 1 và Level 2.
      </p>

      <HookCode>{'const { students, theme } = useAppContext()'}</HookCode>
      <ContextLevelOne />
    </article>
  )
}

function EffectDemo({ students }) {
  const [isAutoPlaying, setIsAutoPlaying] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const activeStudent = students.length ? students[activeIndex % students.length] : null

  useEffect(() => {
    if (!isAutoPlaying || students.length === 0) return undefined

    const timerId = window.setInterval(() => {
      setActiveIndex((currentIndex) => currentIndex + 1)
    }, 1800)

    return () => window.clearInterval(timerId)
  }, [isAutoPlaying, students.length])

  useEffect(() => {
    if (!activeStudent) return
    document.title = `${activeStudent.name} · useEffect Demo`
  }, [activeStudent])

  function showNextStudent() {
    setActiveIndex((currentIndex) => currentIndex + 1)
  }

  return (
    <article className="lab-card lab-effect" id="demo-use-effect">
      <div className="lab-card-heading">
        <span className="hook-number">04</span>
        <div>
          <span className="eyebrow">Đồng bộ hệ thống bên ngoài</span>
          <h3>useEffect · Tự động trình chiếu</h3>
        </div>
      </div>

      <p className="lab-description">
        Effect tạo interval để đổi sinh viên mỗi 1,8 giây và đồng bộ tên lên tab trình duyệt. Cleanup hủy interval khi dừng.
      </p>

      <HookCode>{'useEffect(setupInterval, [isAutoPlaying, students.length])'}</HookCode>

      <div className={`effect-stage ${isAutoPlaying ? 'is-running' : ''}`}>
        <div className="effect-status">
          <i />
          <span>{isAutoPlaying ? 'Effect đang chạy' : 'Effect đang tạm dừng'}</span>
        </div>
        {activeStudent ? (
          <div className="featured-student" key={activeStudent.id}>
            <span>{activeStudent.name.charAt(0)}</span>
            <div>
              <small>Sinh viên nổi bật</small>
              <strong>{activeStudent.name}</strong>
              <p>{activeStudent.major} · GPA {activeStudent.gpa.toFixed(1)}</p>
            </div>
          </div>
        ) : (
          <p className="empty-lab">Hãy thêm sinh viên để chạy Effect.</p>
        )}
        {isAutoPlaying && <div className="effect-progress" />}
      </div>

      <div className="lab-actions">
        <button
          className="button primary"
          type="button"
          onClick={() => setIsAutoPlaying((currentValue) => !currentValue)}
          disabled={!students.length}
        >
          {isAutoPlaying ? 'Dừng và cleanup' : 'Chạy Effect'}
        </button>
        <button className="button ghost" type="button" onClick={showNextStudent} disabled={!students.length}>
          Sinh viên tiếp theo
        </button>
      </div>

      <div className="effect-lifecycle" aria-label="Vòng đời Effect">
        <span className={isAutoPlaying ? 'active' : ''}>Setup interval</span>
        <b>→</b>
        <span className={isAutoPlaying ? 'active' : ''}>Chạy mỗi 1,8s</span>
        <b>→</b>
        <span className={!isAutoPlaying ? 'active cleanup' : ''}>Cleanup</span>
      </div>
    </article>
  )
}

export default function HookPlayground() {
  const { students } = useAppContext()

  return (
    <section className="playground" aria-labelledby="playground-title">
      <div className="section-heading">
        <div>
          <span className="kicker">Thao tác trực tiếp</span>
          <h2 id="playground-title">Phòng thí nghiệm 4 Hooks</h2>
        </div>
        <p>Mỗi thao tác bên dưới đều dùng danh sách sinh viên CRUD hiện tại.</p>
      </div>
      <div className="playground-grid">
        <StateDemo students={students} />
        <RefDemo students={students} />
        <ContextDemo />
        <EffectDemo students={students} />
      </div>
    </section>
  )
}
