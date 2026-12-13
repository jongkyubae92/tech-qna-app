export default function Loading({ message = '데이터를 불러오는 중입니다...' }) {
  return (
    <div className="state-box">
      <div className="spinner" />
      <p>{message}</p>
    </div>
  );
}
