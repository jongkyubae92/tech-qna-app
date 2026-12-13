import { Link } from 'react-router-dom';
import Button from '../components/Button';

export default function NotFoundPage() {
  return (
    <div className="state-box">
      <h1 style={{ fontSize: '3rem', color: '#2563eb' }}>404</h1>
      <p style={{ margin: '1rem 0' }}>요청하신 페이지를 찾을 수 없습니다.</p>
      <Link to="/"><Button>홈으로 돌아가기</Button></Link>
    </div>
  );
}
