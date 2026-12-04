import { useState } from 'react';
import { Plus, Edit2, Trash2, Package, Search, X, Check } from 'lucide-react';
import { useExhibitor } from '../../context/ExhibitorContext';
import { Button } from '../../components/Button';
import { ConfirmModal } from '../../components/admin/ConfirmModal';
import { StatusBadge } from '../../components/admin/StatusBadge';
import './ExhibitorShared.css';

export function ExProducts() {
  const { products, addProduct, updateProduct, deleteProduct } = useExhibitor();
  const [searchTerm, setSearchTerm] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProd, setEditingProd] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const [formData, setFormData] = useState({
    name: '', category: 'Software', description: '', status: 'Active'
  });

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const openAddModal = () => {
    setEditingProd(null);
    setFormData({ name: '', category: 'Software', description: '', status: 'Active' });
    setModalOpen(true);
  };

  const openEditModal = (prod) => {
    setEditingProd(prod);
    setFormData({ name: prod.name, category: prod.category, description: prod.description, status: prod.status });
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingProd) {
      updateProduct({ ...editingProd, ...formData });
    } else {
      addProduct(formData);
    }
    setModalOpen(false);
  };

  return (
    <div className="ex-page">
      <div className="ex-page-header">
        <div>
          <h1 className="ex-page-title">Products & Services Showcase</h1>
          <p className="ex-page-subtitle">Manage products, software, and services featured at your booth</p>
        </div>
        <Button size="sm" onClick={openAddModal}><Plus size={15}/> Add Product / Service</Button>
      </div>

      {/* Search */}
      <div className="ex-filters-bar">
        <div className="ex-search-wrap">
          <Search size={16} className="ex-search-icon" />
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Products Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 'var(--space-5)' }}>
        {filteredProducts.map(prod => (
          <div key={prod.id} className="ex-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 'var(--space-4)' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-3)' }}>
                <span style={{ background: 'rgba(6,182,212,0.1)', color: 'var(--color-accent)', padding: '2px 8px', borderRadius: 'var(--radius-md)', fontSize: '11px', fontWeight: 700 }}>
                  {prod.category}
                </span>
                <StatusBadge status={prod.status} />
              </div>

              <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: 'var(--space-2)' }}>
                {prod.name}
              </h3>
              <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)', lineHeight: '1.5' }}>
                {prod.description}
              </p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-2)', paddingTop: 'var(--space-3)', borderTop: '1px solid var(--color-border)' }}>
              <button className="ex-icon-btn" title="Edit" onClick={() => openEditModal(prod)}>
                <Edit2 size={14} />
              </button>
              <button className="ex-icon-btn danger" title="Delete" onClick={() => setDeleteId(prod.id)}>
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="ex-empty-state">
          <div className="ex-empty-icon"><Package size={32} /></div>
          <h3>No products added</h3>
          <p>Add products or services to feature them in your exhibitor booth catalog.</p>
        </div>
      )}

      {/* Add/Edit Modal */}
      {modalOpen && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 'var(--space-4)' }}>
          <form onSubmit={handleSubmit} className="ex-card" style={{ width: '100%', maxWidth: '480px', background: 'var(--color-bg-elevated)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-2xl)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-4)' }}>
              <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 700, color: 'var(--color-text-primary)' }}>
                {editingProd ? 'Edit Product' : 'Add New Product / Service'}
              </h3>
              <button type="button" className="ex-sidebar-close" onClick={() => setModalOpen(false)} style={{ display: 'block' }}>
                <X size={20} />
              </button>
            </div>

            <div className="ex-form-group" style={{ marginBottom: 'var(--space-4)' }}>
              <label className="ex-form-label">Product / Service Name *</label>
              <input type="text" className="ex-form-input" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required />
            </div>

            <div className="ex-form-group" style={{ marginBottom: 'var(--space-4)' }}>
              <label className="ex-form-label">Category</label>
              <select className="ex-select" style={{ width: '100%' }} value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })}>
                <option value="Software">Software</option>
                <option value="Hardware">Hardware</option>
                <option value="Cloud Infrastructure">Cloud Infrastructure</option>
                <option value="Security">Security</option>
                <option value="Consulting">Consulting</option>
              </select>
            </div>

            <div className="ex-form-group" style={{ marginBottom: 'var(--space-4)' }}>
              <label className="ex-form-label">Description</label>
              <textarea rows={3} className="ex-form-input" value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} required />
            </div>

            <div className="ex-form-group" style={{ marginBottom: 'var(--space-5)' }}>
              <label className="ex-form-label">Status</label>
              <select className="ex-select" style={{ width: '100%' }} value={formData.status} onChange={e => setFormData({ ...formData, status: e.target.value })}>
                <option value="Active">Active</option>
                <option value="Draft">Draft</option>
              </select>
            </div>

            <div style={{ display: 'flex', gap: 'var(--space-3)', justifyContent: 'flex-end' }}>
              <Button type="button" variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Button>
              <Button type="submit" variant="primary"><Check size={16}/> Save Product</Button>
            </div>
          </form>
        </div>
      )}

      {/* Delete Confirmation */}
      <ConfirmModal
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={() => {
          if (deleteId) deleteProduct(deleteId);
          setDeleteId(null);
        }}
        title="Remove Product"
        message="Are you sure you want to remove this product from your showcase catalog?"
        confirmText="Remove Product"
      />
    </div>
  );
}
