import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';

export function useQnaList() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchItems = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data, error: sbError } = await supabase
        .from('qna_items')
        .select('*')
        .order('created_at', { ascending: false });

      if (sbError) throw sbError;
      setItems(data || []);
    } catch (err) {
      setError(err.message || '목록을 불러오는 데 실패했습니다.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  return { items, loading, error, refetch: fetchItems };
}
