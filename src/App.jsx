// HOAN_THIEN: dựng bố cục trang và khai báo các route theo đề (Mục 4.1, 4.2, 4.3).
// Xoá đoạn return bên dưới khi bắt đầu làm bài.
import { useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import api from './api/axiosClient.js';
import sampleProducts, { categoryNames } from './data/sample.js';
import ProductTable from './components/ProductTable.jsx';
import ProductForm from './components/ProductForm.jsx';
import useProductSearch from './ai/useProductSearch_ai.js';

const LIMIT = 15;

function Layout({ children }) {
  return <><header className="site-header"><div className="header-inner">HomeChef Admin</div></header>{children}</>;
}

function ProductList() {
  const [params, ] = useSearchParams();
  const [input, setInput] = useState(params.get('q') || '');
  const [categories, setCategories] = useState([]);
  const [toast, setToast] = useState('');
  const [deleting, setDeleting] = useState(null);
  const pageValue = Number(params.get('page'));
  const page = Number.isInteger(pageValue) ;
  const q = params.get('q') || '';
  const category = params.get('category') || '';
  const status = params.get('status') || '';
  const { data: products, loading, error, retry } = useProductSearch({ q, category, status, page, limit: LIMIT });
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => { setInput(q); }, [q]);
  useEffect(() => { api.get('/categories').then((r) => setCategories(r.data)).catch(() => setCategories(Object.entries(categoryNames).map(([id, name]) => ({ id, name })))); }, []);
  useEffect(() => { if (!toast) return undefined; const t = setTimeout(() => setToast(''), 3000); return () => clearTimeout(t); }, [toast]);
  useEffect(() => { if (location.state?.toast) { setToast(location.state.toast); navigate(location.pathname + location.search, { replace: true, state: null }); } }, [location.state, location.pathname, location.search, navigate]);

  async function confirmDelete() {
    try { await api.delete(`/products/${deleting.id}`); setDeleting(null); setToast('Đã xoá sản phẩm'); retry(); }
    catch { setDeleting(null); setToast('Không thể xoá sản phẩm. Vui lòng thử lại.'); }
  }

  return <main className="page-shell">
    <div className="page-heading"><div><p className="eyebrow">QUẢN LÝ KHO</p><h1>Sản phẩm</h1></div><button data-testid="add-button" className="primary-button" onClick={() => navigate('/products/new')}>Thêm sản phẩm</button></div>
    <section className="panel">
      <div className="toolbar">
        <label className="search-box"><span aria-hidden="true">⌕</span><input data-testid="search-input" aria-label="Tìm tên hoặc SKU" placeholder="Tìm tên hoặc SKU..." value={input} onChange={(e) => setInput(e.target.value)} /></label>
        <label className="filter-label"><span>Danh mục</span><select data-testid="category-filter" value={category} onChange={(e) => changeFilter('category', e.target.value)}><option value="">Tất cả</option>{categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></label>
        <label className="filter-label"><span>Trạng thái</span><select data-testid="status-filter" value={status} onChange={(e) => changeFilter('status', e.target.value)}><option value="">Tất cả</option><option value="active">Đang bán</option><option value="inactive">Ngừng bán</option></select></label>
      </div>
      {loading && <div className="state-panel" data-testid="loading"><span className="spinner" /> Đang tải sản phẩm...</div>}
      {!loading && error && <div className="state-panel error-panel" data-testid="error-message"><p>{error}</p><button className="secondary-button" data-testid="retry-button" onClick={retry}>Thử lại</button></div>}
      {!loading && !error && products.length === 0 && <div className="state-panel" data-testid="empty-state"><span className="empty-icon">⌕</span><strong>Không tìm thấy sản phẩm</strong><span>Hãy thử thay đổi từ khoá hoặc bộ lọc.</span></div>}
      {!loading && !error && products.length > 0 && <ProductTable products={products} onEdit={(p) => navigate(`/products/${p.id}/edit`)} onDelete={setDeleting} />}
    </section>
    {toast && <div className="toast" data-testid="toast" role="status">{toast}</div>}
    {deleting && <div className="modal-backdrop"><section className="confirm-dialog" data-testid="confirm-dialog" role="dialog" aria-modal="true" aria-labelledby="confirm-title"><div className="modal-icon">!</div><h2 id="confirm-title">Xoá sản phẩm?</h2><p>Bạn có chắc muốn xoá <strong>{deleting.name}</strong>? Thao tác này không thể hoàn tác.</p><div className="modal-actions"><button className="secondary-button" data-testid="confirm-no" onClick={() => setDeleting(null)}>Huỷ</button><button className="danger-button" data-testid="confirm-yes" onClick={confirmDelete}>Xoá sản phẩm</button></div></section></div>}
  </main>;
}

function ProductEditor({ edit = false }) {
  return <ProductForm edit={edit} />;
}

function SampleProductList() {
  const products = [...sampleProducts].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  return <main className="page-shell">
    <div className="page-heading">
      <div><p className="eyebrow">DỮ LIỆU MẪU</p><h1>Sản phẩm</h1></div>
      <button data-testid="add-button" className="primary-button" type="button">Thêm sản phẩm</button>
    </div>
    <section className="panel"><ProductTable products={products} /></section>
  </main>;
}

function App() {
  return <Layout><Routes><Route path="/" element={<Navigate to="/products" replace />} /><Route path="/products" element={<ProductList />} /><Route path="/products/sample" element={<SampleProductList />} /><Route path="/products/new" element={<ProductEditor />} /><Route path="/products/:id/edit" element={<ProductEditor edit />} /><Route path="*" element={<Navigate to="/products" replace />} /></Routes></Layout>;
}

export default App;
