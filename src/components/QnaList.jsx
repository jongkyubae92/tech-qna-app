import QnaCard from './QnaCard';

// 받은 items를 카드 그리드로 그리기만 하는 순수 표시 컴포넌트.
// 빈 목록 처리는 페이지에서 <AsyncState isEmpty>로 통일해서 맡는다.
export default function QnaList({ items }) {
  return (
    <div className="grid-list">
      {items.map((item) => (
        <QnaCard key={item.id} item={item} />
      ))}
    </div>
  );
}
