import { categoryNames } from '../data/sample.js';

const money = new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 0 });
export default function ProductRow({ product, onEdit, onDelete }) {
  return <tr data-testid="product-row">
    <td data-label="Tên"><span className="product-name">{product.name}</span></td>
    <td data-label="SKU"><span className="sku">{product.sku}</span></td>
    <td data-label="Danh mục">{product.categoryName || categoryNames[product.category] || product.category}</td>
    <td data-label="Giá" className="price">{money.format(Number(product.price))} ₫</td>
    <td data-label="Tồn kho">{Number(product.stock) === 0 ? <span className="out-of-stock">Hết hàng</span> : product.stock}</td>
    <td data-label="Trạng thái"><span data-testid="product-status" className={`status-pill ${product.status === 'active' ? 'is-active' : 'is-inactive'}`}><i />{product.status === 'active' ? 'Đang bán' : 'Ngừng bán'}</span></td>
    <td data-label="Thao tác"><div className="row-actions"><button data-testid="edit-button" className="action-button" onClick={() => onEdit?.(product)}>Sửa</button><button data-testid="delete-button" className="action-button delete-action" onClick={() => onDelete?.(product)}>Xoá</button></div></td>
  </tr>;
}
