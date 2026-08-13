import HookMap from '../components/HookMap.jsx'
import { useAppContext } from '../context/context.js'

export default function HomePage() {
  const { students } = useAppContext()

  return (
    <>
      <section className="hero page-hero">
        <span className="kicker">Trang 1 · Tổng quan</span>
        <h1>Bốn Hooks. Một luồng dữ liệu rõ ràng.</h1>
        <p>
          Tìm hiểu vai trò của từng Hook, sau đó chuyển sang trang thực hành hoặc quản lý dữ liệu sinh viên.
          Theme và danh sách được chia sẻ xuyên suốt toàn bộ ứng dụng.
        </p>
        <div className="hero-actions">
          <a className="button primary link-button" href="#/hooks">Mở phòng thí nghiệm</a>
          <a className="button ghost link-button" href="#/students">Quản lý sinh viên</a>
        </div>
        <div className="hero-stats">
          <div><strong>{students.length}</strong><span>Sinh viên</span></div>
          <div><strong>4</strong><span>Hooks cốt lõi</span></div>
          <div><strong>3</strong><span>Trang demo</span></div>
        </div>
      </section>

      <HookMap />

      <section className="page-directory" aria-labelledby="directory-title">
        <div className="section-heading compact-heading">
          <div>
            <span className="kicker">Lộ trình trình bày</span>
            <h2 id="directory-title">Đi qua từng trang</h2>
          </div>
        </div>
        <div className="directory-grid">
          <a href="#/overview" className="directory-card current">
            <span>01</span><strong>Tổng quan</strong><p>Khái niệm và vai trò của bốn Hook.</p>
          </a>
          <a href="#/hooks" className="directory-card">
            <span>02</span><strong>Thực hành Hooks</strong><p>Bốn thao tác trực quan trên dữ liệu sinh viên.</p>
          </a>
          <a href="#/students" className="directory-card">
            <span>03</span><strong>Quản lý sinh viên</strong><p>CRUD và localStorage trong một ứng dụng thực tế.</p>
          </a>
        </div>
      </section>
    </>
  )
}
