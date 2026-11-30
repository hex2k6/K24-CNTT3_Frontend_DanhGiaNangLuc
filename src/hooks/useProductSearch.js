import { useEffect, useState } from 'react';
import api from '../api/axiosClient.js';

export default function useProductSearch(params) {
  const q = params.q ?? '';
  const category = params.category ?? '';
  const status = params.status ?? '';
  const page = params.page ?? 1;
  const limit = params.limit ?? 10;
  const key = JSON.stringify([q, category, status, page, limit]);
  const [result, setResult] = useState({ key: '', data: [], total: 0 });
  const [request, setRequest] = useState({ key: '', loading: true, error: '' });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    setRequest({ key, loading: true, error: '' });
    api.get('/products', { params: { q, category, status, page, limit }, signal: controller.signal })
      .then((res) => { if (active) { setResult({ key, data: res.data.data, total: res.data.total }); setRequest({ key, loading: false, error: '' }); } })
      .catch((err) => {
        if (!active || controller.signal.aborted || err.code === 'ERR_CANCELED') return;
        setRequest({ key, loading: false, error: err.response?.data?.message || err.message || 'Không tải được sản phẩm.' });
      });
    return () => { active = false; controller.abort(); };
  }, [key, q, category, status, page, limit, attempt]);

  const current = result.key === key;
  const stateIsCurrent = request.key === key;
  return {
    data: current ? result.data : [],
    total: current ? result.total : 0,
    loading: !stateIsCurrent || request.loading,
    error: stateIsCurrent ? request.error : '',
    retry: () => setAttempt((n) => n + 1),
  };
}
