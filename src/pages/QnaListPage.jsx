import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useQnaList } from '../hooks/useQnaList';
import AsyncState from '../components/AsyncState';
import QnaList from '../components/QnaList';
import Button from '../components/Button';

const CATEGORIES = ['전체', 'React', 'JavaScript', 'CS', 'Database'];

export default function QnaListPage() {
  const { items, loading, error, refetch } = useQnaList();
  const [selectedCategory, setSelectedCategory] = useState('전체');
  const [searchTerm, setSearchTerm] = useState('');

  // items·카테고리·검색어 중 하나가 바뀔 때만 다시 계산 (필터 변경 → 목록 변경)
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchCat = selectedCategory === '전체' || item.category === selectedCategory;
      const matchKeyword =
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.answer.toLowerCase().includes(searchTerm.toLowerCase());
      return matchCat && matchKeyword;
    });
  }, [items, selectedCategory, searchTerm]);

  // 빈 상태는 두 가지: 데이터 자체가 없음 / 필터 결과가 없음
  const hasNoData = items.length === 0;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h1>면접 질문 목록 ({filteredItems.length}건)</h1>
        <Link to="/qna/new"><Button>+ 새 질문 등록</Button></Link>
      </div>

      <div className="card" style={{ marginBottom: '1rem' }}>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
          {CATEGORIES.map((cat) => (
            <Button key={cat} variant={selectedCategory === cat ? 'primary' : 'secondary'} onClick={() => setSelectedCategory(cat)}>
              {cat}
            </Button>
          ))}
        </div>
        <input className="form-control" placeholder="질문 제목이나 답변 키워드로 검색하세요..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
      </div>

      <AsyncState
        loading={loading}
        error={error}
        onRetry={refetch}
        isEmpty={filteredItems.length === 0}
        emptyMessage={hasNoData ? '표시할 데이터가 없습니다.' : '검색 조건에 맞는 질문이 없습니다.'}
        emptyAction={hasNoData ? <Link to="/qna/new"><Button>첫 질문 작성하기</Button></Link> : null}
      >
        {() => <QnaList items={filteredItems} />}
      </AsyncState>
    </div>
  );
}
