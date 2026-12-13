import { useState } from 'react';
import Input from './Input';
import Select from './Select';
import Textarea from './Textarea';
import Button from './Button';

const CATEGORY_OPTIONS = [
  { value: 'React', label: 'React' },
  { value: 'JavaScript', label: 'JavaScript' },
  { value: 'CS', label: 'CS / 네트워크' },
  { value: 'Database', label: 'Database' },
];

const DIFFICULTY_OPTIONS = [
  { value: '하', label: '하' },
  { value: '중', label: '중' },
  { value: '상', label: '상' },
];

export default function QnaForm({ initialData, onSubmit, isSubmitting, submitLabel = '저장하기' }) {
  const [formData, setFormData] = useState({
    title: initialData?.title || '',
    category: initialData?.category || 'React',
    difficulty: initialData?.difficulty || '중',
    answer: initialData?.answer || '',
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = '면접 질문을 입력해주세요.';
    if (!formData.answer.trim()) newErrors.answer = '모범 답변 내용을 입력해주세요.';
    else if (formData.answer.trim().length < 10) newErrors.answer = '답변은 최소 10자 이상 작성해주세요.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(formData);
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="card">
        <Input label="면접 질문 *" name="title" value={formData.title} onChange={handleChange} placeholder="예: useEffect의 의존성 배열은 어떻게 동작하나요?" error={errors.title} />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <Select label="카테고리" name="category" value={formData.category} onChange={handleChange} options={CATEGORY_OPTIONS} />
          <Select label="난이도" name="difficulty" value={formData.difficulty} onChange={handleChange} options={DIFFICULTY_OPTIONS} />
        </div>
        <Textarea label={`모범 답변 * (현재 ${formData.answer.length}자)`} name="answer" value={formData.answer} onChange={handleChange} placeholder="면접관에게 설명하듯 핵심 개념을 정리해보세요." rows={6} error={errors.answer} />
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
          <Button type="submit" disabled={isSubmitting}>{isSubmitting ? '저장 중...' : submitLabel}</Button>
        </div>
      </form>

      <div className="card" style={{ marginTop: '1.5rem', background: '#f1f5f9' }}>
        <p style={{ fontSize: '0.8rem', fontWeight: 700, color: '#64748b', marginBottom: '0.5rem' }}>실시간 카드 미리보기</p>
        <div>
          <span className="badge badge-cat">{formData.category}</span>
          <span className="badge badge-diff">난이도: {formData.difficulty}</span>
        </div>
        <h4 style={{ marginTop: '0.5rem' }}>{formData.title || '질문 제목이 여기에 표시됩니다.'}</h4>
        <p style={{ fontSize: '0.9rem', color: '#475569', marginTop: '0.3rem', whiteSpace: 'pre-wrap' }}>
          {formData.answer || '답변 내용이 실시간으로 반영됩니다.'}
        </p>
      </div>
    </div>
  );
}
