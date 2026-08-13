import HookPlayground from '../components/HookPlayground.jsx'
import { useAppContext } from '../context/context.js'

export default function HooksPage() {
  const { students } = useAppContext()

  return (
    <>
      <section className="inner-page-hero">
        <div>
          <span className="kicker">Trang 2 · Thực hành</span>
          <h1>Nhìn thấy Hook hoạt động.</h1>
          <p>
            Tương tác với {students.length} sinh viên hiện có. Mỗi thẻ giải thích state nào đổi,
            DOM nào được tham chiếu, Context đi qua đâu và Effect được cleanup thế nào.
          </p>
        </div>
        <a className="button ghost link-button" href="#/students">Sửa dữ liệu đầu vào →</a>
      </section>
      <HookPlayground />
    </>
  )
}
