import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useToast } from '../context/ToastContext';
import QnaForm from '../components/QnaForm';

export default function QnaCreatePage() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const handleCreate = async (formData) => {
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const { data, error } = await supabase.from('qna_items').insert([formData]).select().single();
      if (error) throw error;
      showToast('새 면접 질문이 등록되었습니다!');
      navigate(`/qna/${data.id}`);
    } catch (err) {
      setSubmitError('등록 요청에 실패했습니다: ' + err.message);
      showToast('등록에 실패했습니다.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <h1 style={{ marginBottom: '1.5rem' }}>새 면접 질문 등록</h1>
      {submitError && (
        <div className="card" style={{ borderColor: '#ef4444', color: '#dc2626', marginBottom: '1rem' }}>
          {submitError}
        </div>
      )}
      <QnaForm onSubmit={handleCreate} isSubmitting={isSubmitting} submitLabel="질문 등록하기" />
    </div>
  );
}
