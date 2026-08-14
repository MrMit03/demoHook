import { useEffect, useState } from 'react'
import { seedStudents, STUDENTS_API_URL } from '../data/students.js'
import { AppContext } from './context.js'

const THEME_STORAGE_KEY = 'fer202-react-hooks-theme'

function loadInitialTheme() {
  try {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY)
    if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

async function readJsonResponse(response, actionName) {
  if (!response.ok) {
    throw new Error(`${actionName} thất bại (HTTP ${response.status})`)
  }
  return response.status === 204 ? null : response.json()
}

export function AppProvider({ children }) {
  const [students, setStudents] = useState([])
  const [theme, setTheme] = useState(loadInitialTheme)
  const [isLoading, setIsLoading] = useState(true)
  const [apiError, setApiError] = useState('')
  const [saveStatus, setSaveStatus] = useState('Đang kết nối API...')

  // useEffect chạy sau lần render đầu tiên để fetch dữ liệu từ JSON Server.
  // AbortController là phần cleanup: hủy request nếu Provider bị unmount.
  useEffect(() => {
    const controller = new AbortController()

    async function fetchStudents() {
      try {
        const response = await fetch(STUDENTS_API_URL, { signal: controller.signal })
        const data = await readJsonResponse(response, 'Tải sinh viên')
        setStudents(data)
        setApiError('')
        setSaveStatus('Đã tải từ JSON Server')
      } catch (error) {
        if (error.name === 'AbortError') return
        setApiError('Không kết nối được JSON Server. Hãy chạy: npm run server')
        setSaveStatus('API chưa kết nối')
      } finally {
        if (!controller.signal.aborted) setIsLoading(false)
      }
    }

    fetchStudents()
    return () => controller.abort()
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem(THEME_STORAGE_KEY, theme)
  }, [theme])

  async function addStudent(student) {
    setSaveStatus('Đang POST...')
    setApiError('')

    try {
      const response = await fetch(STUDENTS_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(student),
      })
      const createdStudent = await readJsonResponse(response, 'Thêm sinh viên')
      setStudents((currentStudents) => [...currentStudents, createdStudent])
      setSaveStatus('POST thành công')
      return true
    } catch (error) {
      setApiError(error.message)
      setSaveStatus('POST thất bại')
      return false
    }
  }

  async function updateStudent(updatedStudent) {
    setSaveStatus('Đang PUT...')
    setApiError('')

    try {
      const response = await fetch(`${STUDENTS_API_URL}/${encodeURIComponent(updatedStudent.id)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedStudent),
      })
      const savedStudent = await readJsonResponse(response, 'Cập nhật sinh viên')
      setStudents((currentStudents) =>
        currentStudents.map((student) =>
          student.id === savedStudent.id ? savedStudent : student,
        ),
      )
      setSaveStatus('PUT thành công')
      return true
    } catch (error) {
      setApiError(error.message)
      setSaveStatus('PUT thất bại')
      return false
    }
  }

  async function deleteStudent(id) {
    setSaveStatus('Đang DELETE...')
    setApiError('')

    try {
      const response = await fetch(`${STUDENTS_API_URL}/${encodeURIComponent(id)}`, {
        method: 'DELETE',
      })
      await readJsonResponse(response, 'Xóa sinh viên')
      setStudents((currentStudents) => currentStudents.filter((student) => student.id !== id))
      setSaveStatus('DELETE thành công')
      return true
    } catch (error) {
      setApiError(error.message)
      setSaveStatus('DELETE thất bại')
      return false
    }
  }

  async function resetStudents() {
    setSaveStatus('Đang khôi phục data mẫu...')
    setApiError('')

    try {
      await Promise.all(
        students.map((student) =>
          fetch(`${STUDENTS_API_URL}/${encodeURIComponent(student.id)}`, { method: 'DELETE' })
            .then((response) => readJsonResponse(response, 'Xóa dữ liệu cũ')),
        ),
      )

      const restoredStudents = await Promise.all(
        seedStudents.map((student) =>
          fetch(STUDENTS_API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(student),
          }).then((response) => readJsonResponse(response, 'Khôi phục sinh viên')),
        ),
      )

      setStudents(restoredStudents)
      setSaveStatus('Đã khôi phục JSON Server')
      return true
    } catch (error) {
      setApiError(error.message)
      setSaveStatus('Khôi phục thất bại')
      return false
    }
  }

  const value = {
    students,
    theme,
    isLoading,
    apiError,
    saveStatus,
    addStudent,
    updateStudent,
    deleteStudent,
    resetStudents,
    toggleTheme: () => setTheme((currentTheme) => (currentTheme === 'light' ? 'dark' : 'light')),
  }

  return <AppContext value={value}>{children}</AppContext>
}
