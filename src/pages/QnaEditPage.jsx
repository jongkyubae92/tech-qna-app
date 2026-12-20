import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useQnaDetail } from '../hooks/useQnaDetail';
import { useToast } from '../context/ToastContext';
import AsyncState from '../components/AsyncState';
import Button from '../components/Button';
import QnaForm from '../components/QnaForm';

export default function QnaEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { item, loading, error, refetch } = useQnaDetail(id);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const handleUpdate = async (formData) => {
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const { error: sbError } = await supabase.from('qna_items').update(formData).eq('id', id);
      if (sbError) throw sbError;
      showToast('질문이 수정되었습니다!');
      navigate(`/qna/${id}`);
    } catch (err) {
      setSubmitError('수정에 실패했습니다: ' + err.message);
      showToast('수정에 실패했습니다.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AsyncState
      loading={loading}
      error={error}
      onRetry={refetch}
      isEmpty={!item}
      emptyMessage="수정할 질문을 찾을 수 없습니다."
      emptyAction={<Link to="/qna"><Button>목록으로 돌아가기</Button></Link>}
    >
      {() => (
        <div>
          <h1 style={{ marginBottom: '1.5rem' }}>면접 질문 수정</h1>
          {submitError && (
            <div className="card" style={{ borderColor: '#ef4444', color: '#dc2626', marginBottom: '1rem' }}>
              {submitError}
            </div>
          )}
          <QnaForm initialData={item} onSubmit={handleUpdate} isSubmitting={isSubmitting} submitLabel="수정 완료" />
        </div>
      )}
    </AsyncState>
  );
}
