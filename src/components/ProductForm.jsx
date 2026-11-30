import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/axiosClient.js';

const blank = { name: '', sku: '', category: '', price: '', stock: '', status: 'active' };
export default function ProductForm({ edit = false }) {
  const { id } = useParams(); const navigate = useNavigate();
  const [form, setForm] = useState(blank); const [categories, setCategories] = useState([]);
  const [errors, setErrors] = useState({}); const [loading, setLoading] = useState(edit); const [saving, setSaving] = useState(false); const [pageError, setPageError] = useState('');
  useEffect(() => { let alive = true; api.get('/categories').then((r) => alive && setCategories(r.data)).catch(() => alive && setPageError('Không tải được danh mục.')); if (edit) api.get(`/products/${id}`).then((r) => { if (alive) setForm({ ...r.data, price: String(r.data.price), stock: String(r.data.stock) }); }).catch((e) => alive && setPageError(e.response?.status === 404 ? 'Không tìm thấy sản phẩm' : (e.response?.data?.message || 'Không tải được sản phẩm.'))).finally(() => alive && setLoading(false)); return () => { alive = false; }; }, [edit, id]);
  function change(e) { setForm((old) => ({ ...old, [e.target.name]: e.target.value })); setErrors((old) => ({ ...old, [e.target.name]: '' })); }
  function validate() {
    const next = {};
    const name = String(form.name).trim();
    if (name.length < 3 || name.length > 100) next.name = 'Tên sản phẩm cần từ 3 đến 100 ký tự.';
    if (!/^[A-Z]{3}-\d{4}$/.test(form.sku)) next.sku = 'SKU phải có dạng ABC-1234, dùng chữ in hoa.';
    if (!form.category) next.category = 'Vui lòng chọn danh mục.';
    if (form.price === '' || !Number.isFinite(Number(form.price)) || Number(form.price) <= 0) next.price = 'Giá phải là số lớn hơn 0.';
    if (form.stock === '' || !Number.isInteger(Number(form.stock)) || Number(form.stock) < 0) next.stock = 'Tồn kho phải là số nguyên không âm.';
    return next;
  }
  async function submit(e) {
    e.preventDefault(); if (saving) return;
    const invalid = validate(); setErrors(invalid); if (Object.keys(invalid).length) return;
    setSaving(true); setPageError('');
    const payload = { ...form, name: form.name.trim(), price: Number(form.price), stock: Number(form.stock) };
    try { if (edit) await api.put(`/products/${id}`, payload); else await api.post('/products', payload); navigate('/products', { state: { toast: edit ? 'Đã cập nhật sản phẩm' : 'Đã thêm sản phẩm' } }); }
    catch (err) { const data = err.response?.data; if (data?.field) setErrors((old) => ({ ...old, [data.field]: data.message })); else setPageError(err.response?.status === 404 ? 'Không tìm thấy sản phẩm' : (data?.message || 'Không thể lưu sản phẩm. Vui lòng thử lại.')); }
    finally { setSaving(false); }
  }
  if (loading) return <main className="page-shell"><div className="state-panel" data-testid="loading"><span className="spinner" /> Đang tải sản phẩm...</div></main>;
  return <main className="page-shell form-shell"><div className="breadcrumb"><button onClick={() => navigate('/products')}>← Danh sách sản phẩm</button><span>/</span><span>{edit ? 'Chỉnh sửa' : 'Thêm mới'}</span></div><div className="page-heading"><div><p className="eyebrow">KHO HÀNG</p><h1>{edit ? 'Chỉnh sửa sản phẩm' : 'Thêm sản phẩm'}</h1><p className="subheading">Nhập thông tin chi tiết cho sản phẩm.</p></div></div>
    <form className="panel product-form" data-testid="product-form" onSubmit={submit} noValidate>
      {pageError && <div className="form-alert" role="alert">{pageError}</div>}
      <div className="form-grid">
        <Field label="Tên sản phẩm" name="name" error={errors.name}><input id="name" name="name" value={form.name} onChange={change} placeholder="Ví dụ: Bàn phím cơ K87" /></Field>
        <Field label="SKU" name="sku" error={errors.sku}><input id="sku" name="sku" value={form.sku} onChange={change} placeholder="KEY-0001" /></Field>
        <Field label="Danh mục" name="category" error={errors.category}><select id="category" name="category" value={form.category} onChange={change}><option value="">Chọn danh mục</option>{categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></Field>
        <Field label="Giá (₫)" name="price" error={errors.price}><input id="price" name="price" type="number" min="0" step="1" value={form.price} onChange={change} placeholder="0" /></Field>
        <Field label="Tồn kho" name="stock" error={errors.stock}><input id="stock" name="stock" type="number" min="0" step="1" value={form.stock} onChange={change} placeholder="0" /></Field>
        <Field label="Trạng thái" name="status" error={errors.status}><select id="status" name="status" value={form.status} onChange={change}><option value="active">Đang bán</option><option value="inactive">Ngừng bán</option></select></Field>
      </div>
      <div className="form-footer"><span className="required-note">* Thông tin bắt buộc</span><div><button type="button" className="secondary-button" onClick={() => navigate('/products')}>Huỷ</button><button type="submit" data-testid="submit-button" className="primary-button" disabled={saving}>{saving && <span className="button-spinner" />}{saving ? 'Đang lưu...' : 'Lưu sản phẩm'}</button></div></div>
    </form></main>;
}
function Field({ label, name, error, children }) { return <div className={`form-field ${error ? 'has-error' : ''}`}><label htmlFor={name}>{label} <span>*</span></label>{children}{error && <p className="field-error" data-testid={`field-error-${name}`}>{error}</p>}</div>; }
