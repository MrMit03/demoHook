// JSON Server đọc dữ liệu gốc từ database.json và phục vụ collection này qua REST API.
export const STUDENTS_API_URL = 'http://localhost:9999/students'

// Dữ liệu mẫu dùng khi người dùng bấm "Khôi phục data mẫu".
export const seedStudents = [
  { id: 'SE001', name: 'Nguyễn Minh An', email: 'an@fpt.edu.vn', major: 'Software Engineering', gpa: 8.4 },
  { id: 'SE002', name: 'Trần Thu Bình', email: 'binhtt@fpt.edu.vn', major: 'Digital Marketing', gpa: 7.8 },
  { id: 'SE003', name: 'Lê Hoàng Chi', email: 'chilh@fpt.edu.vn', major: 'Artificial Intelligence', gpa: 9.1 },
]
