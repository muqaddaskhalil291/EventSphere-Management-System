import { request } from './api';

export const productService = {
  async getMyProducts() {
    const res = await request('/exhibitors/me/products');
    return (res.data?.products || []).map(p => ({
      ...p,
      id: p._id ? String(p._id) : String(p.id || ''),
    }));
  },

  async createProduct(data) {
    const res = await request('/exhibitors/me/products', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    const p = res.data?.product;
    return p ? { ...p, id: p._id ? String(p._id) : String(p.id || '') } : null;
  },

  async updateProduct(id, data) {
    const res = await request(`/exhibitors/me/products/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
    const p = res.data?.product;
    return p ? { ...p, id: p._id ? String(p._id) : String(p.id || '') } : null;
  },

  async deleteProduct(id) {
    return await request(`/exhibitors/me/products/${id}`, {
      method: 'DELETE',
    });
  },
};

export default productService;
