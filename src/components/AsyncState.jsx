import Loading from './Loading';
import ErrorState from './ErrorState';
import EmptyState from './EmptyState';

/**
 * 비동기 데이터 화면의 4가지 상태를 하나의 규칙으로 분기하는 공통 컴포넌트.
 *
 * 판단 순서 (항상 이 순서로, 한 번에 하나만 렌더링됨)
 *   1. loading  → <Loading />
 *   2. error    → <ErrorState /> (다시 시도 버튼 포함)
 *   3. isEmpty  → <EmptyState />
 *   4. 성공     → children (데이터가 준비된 뒤에만 호출되는 렌더 함수)
 *
 * children을 함수로 받는 이유: 상세 페이지처럼 데이터(item)가 null일 수 있는 경우
 * JSX를 미리 만들면 item.title 접근에서 에러가 나므로, 성공 단계에서만 실행한다.
 */
export default function AsyncState({
  loading,
  error,
  isEmpty = false,
  onRetry,
  loadingMessage,
  emptyMessage,
  emptyAction,
  children,
}) {
  if (loading) return <Loading message={loadingMessage} />;
  if (error) return <ErrorState message={error} onRetry={onRetry} />;
  if (isEmpty) return <EmptyState message={emptyMessage} action={emptyAction} />;
  return typeof children === 'function' ? children() : children;
}
