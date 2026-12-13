import { NavLink, Outlet } from 'react-router-dom';

export default function Layout() {
  return (
    <div>
      <header className="navbar">
        <NavLink to="/" className="nav-logo">TechQ&A 노트</NavLink>
        <nav className="nav-links">
          <NavLink to="/" end>홈</NavLink>
          <NavLink to="/qna">질문 목록</NavLink>
          <NavLink to="/qna/new">질문 등록</NavLink>
        </nav>
      </header>
      <main className="container">
        <Outlet />
      </main>
    </div>
  );
}
