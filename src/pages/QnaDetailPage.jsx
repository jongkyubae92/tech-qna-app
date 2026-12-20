import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useQnaDetail } from '../hooks/useQnaDetail';
import { useToast } from '../context/ToastContext';
import AsyncState from '../components/AsyncState';
import Button from '../components/Button';

export default function QnaDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { item, loading, error, refetch } = useQnaDetail(id);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (!window.confirm('정말 이 질문을 삭제하시겠습니까?')) return;
    setIsDeleting(true);
    try {
      const { error: sbError } = await supabase.from('qna_items').delete().eq('id', id);
      if (sbError) throw sbError;
      showToast('질문이 삭제되었습니다.');
      navigate('/qna');
    } catch (err) {
      showToast('삭제에 실패했습니다: ' + err.message, 'error');
      setIsDeleting(false);
    }
  };

  return (
    <AsyncState
      loading={loading}
      error={error}
      onRetry={refetch}
      isEmpty={!item}
      emptyMessage="존재하지 않는 질문입니다."
      emptyAction={<Link to="/qna"><Button>목록으로 돌아가기</Button></Link>}
    >
      {() => (
        <div>
          <div style={{ marginBottom: '1rem' }}>
            <Link to="/qna" style={{ color: '#2563eb', fontWeight: 600 }}>← 목록으로 돌아가기</Link>
          </div>

          <article className="card">
            <div style={{ marginBottom: '1rem' }}>
              <span className="badge badge-cat">{item.category}</span>
              <span className="badge badge-diff">난이도: {item.difficulty}</span>
              <span style={{ fontSize: '0.85rem', color: '#94a3b8', marginLeft: '0.5rem' }}>
                {new Date(item.created_at).toLocaleDateString()}
              </span>
            </div>

            <h1 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '1rem' }}>
              Q. {item.title}
            </h1>

            <div style={{ whiteSpace: 'pre-wrap', lineHeight: 1.8, color: '#334155', marginBottom: '2rem' }}>
              {item.answer}
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
              <Link to={`/qna/${id}/edit`}><Button variant="secondary">수정하기</Button></Link>
              <Button variant="danger" onClick={handleDelete} disabled={isDeleting}>
                {isDeleting ? '삭제 중...' : '삭제하기'}
              </Button>
            </div>
          </article>
        </div>
      )}
    </AsyncState>
  );
}
