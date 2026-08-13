import { useEffect, useState } from 'react'
import { seedStudents } from '../data/students.js'
import { AppContext } from './context.js'

const STORAGE_KEY = 'fer202-react-hooks-students'
const THEME_STORAGE_KEY = 'fer202-react-hooks-theme'

function loadInitialStudents() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : seedStudents
  } catch {
    return seedStudents
  }
}

function loadInitialTheme() {
  try {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY)
    if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

export function AppProvider({ children }) {
  // useState: dữ liệu làm thay đổi giao diện phải đặt trong state.
  // Truyền function để chỉ đọc localStorage đúng một lần khi khởi tạo.
  const [students, setStudents] = useState(loadInitialStudents)
  const [theme, setTheme] = useState(loadInitialTheme)
  const [saveStatus, setSaveStatus] = useState('Đã tải dữ liệu')

  // useEffect: đồng bộ state React với hệ thống bên ngoài là localStorage.
  // Cleanup hủy timer cũ nếu students đổi liên tiếp hoặc Provider unmount.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students))

    const timerId = window.setTimeout(() => setSaveStatus('Đã lưu'), 500)
    return () => window.clearTimeout(timerId)
  }, [students])

  // useEffect thứ hai độc lập: đồng bộ theme với DOM.
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem(THEME_STORAGE_KEY, theme)
  }, [theme])

  function addStudent(student) {
    setSaveStatus('Đang lưu...')
    setStudents((currentStudents) => [...currentStudents, student])
  }

  function updateStudent(updatedStudent) {
    setSaveStatus('Đang lưu...')
    setStudents((currentStudents) =>
      currentStudents.map((student) =>
        student.id === updatedStudent.id ? updatedStudent : student,
      ),
    )
  }

  function deleteStudent(id) {
    setSaveStatus('Đang lưu...')
    setStudents((currentStudents) => currentStudents.filter((student) => student.id !== id))
  }

  function resetStudents() {
    setSaveStatus('Đang lưu...')
    setStudents(seedStudents)
  }

  const value = {
    students,
    theme,
    saveStatus,
    addStudent,
    updateStudent,
    deleteStudent,
    resetStudents,
    toggleTheme: () => setTheme((currentTheme) => (currentTheme === 'light' ? 'dark' : 'light')),
  }

  return <AppContext value={value}>{children}</AppContext>
}
