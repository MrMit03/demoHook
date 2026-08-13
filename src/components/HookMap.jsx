const hooks = [
  { name: 'useState', description: 'Giữ form, từ khóa, theme và danh sách; setter làm React render lại.' },
  { name: 'useRef', description: 'Giữ DOM input để focus mà không tạo thêm một lần render.' },
  { name: 'useContext', description: 'Đưa dữ liệu CRUD xuyên cây component, tránh truyền props nhiều tầng.' },
  { name: 'useEffect', description: 'Đồng bộ localStorage, document title, theme DOM và dọn timer.' },
]

export default function HookMap() {
  return (
    <section className="hook-map" aria-label="Vai trò của bốn Hook">
      {hooks.map((hook, index) => (
        <article key={hook.name}>
          <span>0{index + 1}</span>
          <h3>{hook.name}</h3>
          <p>{hook.description}</p>
        </article>
      ))}
    </section>
  )
}
