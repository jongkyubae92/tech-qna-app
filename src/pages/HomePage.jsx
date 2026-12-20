import { Link } from 'react-router-dom';
import { useQnaList } from '../hooks/useQnaList';
import AsyncState from '../components/AsyncState';
import QnaList from '../components/QnaList';
import Button from '../components/Button';

export default function HomePage() {
  const { items, loading, error, refetch } = useQnaList();
  const recentItems = items.slice(0, 3);

  return (
    <div>
      <section className="card" style={{ textAlign: 'center', padding: '2.5rem 1.5rem', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.75rem', marginBottom: '0.75rem' }}>개발자 기술 면접 Q&A 아카이브</h1>
        <p style={{ color: '#64748b', marginBottom: '1.5rem' }}>
          핵심 CS 및 프론트엔드 면접 질문을 직접 정리하고 복습하는 SPA 학습 노트입니다.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem' }}>
          <Link to="/qna"><Button variant="primary">전체 질문 보기</Button></Link>
          <Link to="/qna/new"><Button variant="secondary">새 질문 등록하기</Button></Link>
        </div>
      </section>

      <h2 style={{ fontSize: '1.25rem' }}>최근 등록된 질문 (최신 3건)</h2>
      <AsyncState
        loading={loading}
        error={error}
        onRetry={refetch}
        isEmpty={recentItems.length === 0}
        emptyMessage="아직 등록된 면접 질문이 없습니다."
        emptyAction={<Link to="/qna/new"><Button>첫 질문 작성하기</Button></Link>}
      >
        {() => <QnaList items={recentItems} />}
      </AsyncState>
    </div>
  );
}
