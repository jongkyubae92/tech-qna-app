import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';

// 라우트 파라미터 id로 단건을 불러오는 커스텀 훅. 상세/수정 페이지가 함께 사용한다.
export function useQnaDetail(id) {
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // id가 의존성이므로, id가 바뀌면 fetchDetail이 새 함수로 다시 만들어진다.
  const fetchDetail = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    setError(null);
    try {
      // maybeSingle(): 해당 id가 없으면 에러 대신 null을 돌려준다 → 빈 상태(EmptyState)로 처리
      const { data, error: sbError } = await supabase
        .from('qna_items')
        .select('*')
        .eq('id', id)
        .maybeSingle();

      if (sbError) throw sbError;
      setItem(data);
    } catch (err) {
      setError(err.message || '상세 정보를 불러오는 데 실패했습니다.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  // [실행 시점]
  // 1) 마운트 직후 한 번 실행되어 현재 id의 데이터를 요청한다.
  // 2) URL이 /qna/1 → /qna/2처럼 바뀌어 id가 달라지면 fetchDetail이 새로 만들어지고,
  //    의존성 [fetchDetail]이 바뀌었으므로 effect가 다시 실행되어 새 데이터를 요청한다.
  // 즉 "라우트 파라미터 변경 → 의존성 변경 → 재요청 → 상태 변경 → 리렌더링"으로 이어진다.
  useEffect(() => {
    fetchDetail();
  }, [fetchDetail]);

  return { item, loading, error, refetch: fetchDetail };
}
