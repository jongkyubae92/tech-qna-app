import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';

// 목록 데이터 + 로딩/에러 상태를 페이지에서 분리한 커스텀 훅.
// 페이지는 { items, loading, error, refetch }만 받아서 화면을 고른다.
export function useQnaList() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true); // 첫 렌더부터 로딩 화면을 보여주기 위해 true로 시작
  const [error, setError] = useState(null);

  // 의존성 배열이 []이므로 fetchItems 함수는 마운트 때 한 번 만들어지고 이후 같은 참조를 유지한다.
  const fetchItems = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data, error: sbError } = await supabase
        .from('qna_items')
        .select('*')
        .order('created_at', { ascending: false });

      if (sbError) throw sbError;
      setItems(data || []); // 성공: items 갱신 → 목록 또는 빈 상태로 리렌더링
    } catch (err) {
      setError(err.message || '목록을 불러오는 데 실패했습니다.'); // 실패: 에러 화면으로 리렌더링
    } finally {
      setLoading(false);
    }
  }, []);

  // [실행 시점]
  // 1) 컴포넌트가 처음 화면에 그려진(마운트) 직후 한 번 실행되어 목록을 요청한다.
  // 2) 이후에는 의존성 배열 [fetchItems]의 값이 바뀔 때만 다시 실행된다.
  //    fetchItems는 useCallback([])로 고정되어 있으므로 사실상 "마운트 시 1회 요청"이 된다.
  // 렌더링 중에 바로 요청하지 않고 useEffect에서 하는 이유: 요청 → setState → 리렌더 → 다시 요청…
  // 무한 반복을 막고, "화면이 그려진 뒤 데이터를 가져온다"는 부수 효과를 분리하기 위해서다.
  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  return { items, loading, error, refetch: fetchItems };
}
