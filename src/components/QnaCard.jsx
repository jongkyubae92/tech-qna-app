import { Link } from 'react-router-dom';

export default function QnaCard({ item }) {
  return (
    <Link to={`/qna/${item.id}`} className="card" style={{ display: 'block' }}>
      <div style={{ marginBottom: '0.5rem' }}>
        <span className="badge badge-cat">{item.category}</span>
        <span className="badge badge-diff">난이도: {item.difficulty}</span>
      </div>
      <h3 style={{ fontSize: '1.1rem', marginBottom: '0.4rem' }}>{item.title}</h3>
      <p style={{ color: '#64748b', fontSize: '0.9rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
        {item.answer}
      </p>
    </Link>
  );
}
