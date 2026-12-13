import QnaCard from './QnaCard';
import EmptyState from './EmptyState';

export default function QnaList({ items, emptyAction }) {
  if (items.length === 0) {
    return <EmptyState message="등록된 면접 질문이 없습니다." action={emptyAction} />;
  }
  return (
    <div className="grid-list">
      {items.map((item) => (
        <QnaCard key={item.id} item={item} />
      ))}
    </div>
  );
}
