import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';

export function useQnaDetail(id) {
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchDetail = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    setError(null);
    try {
      const { data, error: sbError } = await supabase
        .from('qna_items')
        .select('*')
        .eq('id', id)
        .single();

      if (sbError) throw sbError;
      setItem(data);
    } catch (err) {
      setError(err.message || '상세 정보를 불러오는 데 실패했습니다.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchDetail();
  }, [fetchDetail]);

  return { item, loading, error, refetch: fetchDetail };
}
