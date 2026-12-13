import Button from './Button';

export default function ErrorState({ message = '요청에 실패했습니다. 다시 시도하세요.', onRetry }) {
  return (
    <div className="state-box">
      <p style={{ color: '#dc2626', fontWeight: 600, marginBottom: '1rem' }}>⚠️ {message}</p>
      {onRetry && <Button variant="secondary" onClick={onRetry}>다시 시도</Button>}
    </div>
  );
}
