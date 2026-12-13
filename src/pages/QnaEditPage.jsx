import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useQnaDetail } from '../hooks/useQnaDetail';
import { useToast } from '../context/ToastContext';
import Loading from '../components/Loading';
import ErrorState from '../components/ErrorState';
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

  if (loading) return <Loading />;
  if (error) return <ErrorState message={error} onRetry={refetch} />;

  return (
    <div>
      <h1 style={{ marginBottom: '1.5rem' }}>면접 질문 수정</h1>
      {submitError && (
        <div className="card" style={{ borderColor: '#ef4444', color: '#dc2626', marginBottom: '1rem' }}>
          {submitError}
        </div>
      )}
      <QnaForm initialData={item} onSubmit={handleUpdate} isSubmitting={isSubmitting} submitLabel="수정 완료" />
    </div>
  );
}
