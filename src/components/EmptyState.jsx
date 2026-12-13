export default function EmptyState({ message = '표시할 데이터가 없습니다.', action }) {
  return (
    <div className="state-box">
      <p style={{ color: '#64748b', marginBottom: action ? '1rem' : 0 }}>{message}</p>
      {action}
    </div>
  );
}
