import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PlusCircle, List, Trash2, ExternalLink, Star, Edit2, ArrowLeft, ArrowRight, X } from 'lucide-react';

const Admin = () => {
  const [products, setProducts] = useState([]);
  const [activeTab, setActiveTab] = useState('manage'); // 'manage', 'add', 'edit'
  const [filterCategory, setFilterCategory] = useState('all');
  
  // Add Product State
  const [formData, setFormData] = useState({ title: '', price: '', category: 'sarees', description: '' });
  const [imageFiles, setImageFiles] = useState([]);

  // Edit Product State
  const [editingId, setEditingId] = useState(null);
  const [editFormData, setEditFormData] = useState({ title: '', price: '', category: '', description: '' });
  const [editExistingImages, setEditExistingImages] = useState([]);
  const [editNewFiles, setEditNewFiles] = useState([]);

  const categories = [
    { id: 'sarees', name: 'Sarees' },
    { id: 'designer-sarees', name: 'Designer Sarees' },
    { id: 'dresses', name: 'Dresses' },
    { id: 'designer-dresses', name: 'Designer Dresses' },
    { id: 'night-dresses', name: 'Night Dresses' },
    { id: 'kurtas', name: 'Kurtas' },
    { id: 'lehengas', name: 'Lehengas' },
    { id: 'roldgold-jewelry', name: 'Roldgold Jewelry' },
    { id: '1gram-gold', name: '1 Gram Gold' }
  ];

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  // ADD Handlers
  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleFileChange = (e) => setImageFiles(Array.from(e.target.files));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (imageFiles.length === 0) return alert("Please select at least one image file to upload!");
    
    const uploadData = new FormData();
    uploadData.append('title', formData.title);
    uploadData.append('price', formData.price);
    uploadData.append('category', formData.category);
    uploadData.append('description', formData.description);
    
    imageFiles.forEach(file => {
      uploadData.append('images', file);
    });

    fetch('/api/products', {
      method: 'POST',
      body: uploadData
    })
    .then(res => res.json())
    .then(newProduct => {
      if(newProduct.error) return alert("Server Error: " + newProduct.error);
      setProducts([...products, newProduct]);
      setFormData({ title: '', price: '', category: 'sarees', description: '' });
      setImageFiles([]);
      document.getElementById('file-upload').value = '';
      alert("Product Uploaded Successfully!");
      setActiveTab('manage');
    })
    .catch(err => alert("Upload failed. " + err));
  };

  // EDIT Handlers
  const startEdit = (p) => {
    setEditingId(p.id);
    setEditFormData({ title: p.title, price: p.price, category: p.category, description: p.description || '' });
    // Normalize existing images array
    setEditExistingImages(p.images && p.images.length > 0 ? p.images : (p.img ? [p.img] : []));
    setEditNewFiles([]);
    setActiveTab('edit');
  };

  const handleEditChange = (e) => setEditFormData({ ...editFormData, [e.target.name]: e.target.value });
  const handleEditFileChange = (e) => setEditNewFiles(Array.from(e.target.files));

  const moveImageLeft = (idx) => {
    if (idx === 0) return;
    const newArr = [...editExistingImages];
    [newArr[idx - 1], newArr[idx]] = [newArr[idx], newArr[idx - 1]];
    setEditExistingImages(newArr);
  };

  const moveImageRight = (idx) => {
    if (idx === editExistingImages.length - 1) return;
    const newArr = [...editExistingImages];
    [newArr[idx], newArr[idx + 1]] = [newArr[idx + 1], newArr[idx]];
    setEditExistingImages(newArr);
  };

  const removeImage = (idx) => {
    const newArr = editExistingImages.filter((_, i) => i !== idx);
    setEditExistingImages(newArr);
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    if (editExistingImages.length === 0 && editNewFiles.length === 0) {
      return alert("Product must have at least one image!");
    }

    const uploadData = new FormData();
    uploadData.append('title', editFormData.title);
    uploadData.append('price', editFormData.price);
    uploadData.append('category', editFormData.category);
    uploadData.append('description', editFormData.description);
    uploadData.append('existingImages', JSON.stringify(editExistingImages));
    
    editNewFiles.forEach(file => {
      uploadData.append('newImages', file);
    });

    fetch(`/api/products/${editingId}`, {
      method: 'PATCH',
      body: uploadData
    })
    .then(res => res.json())
    .then(updated => {
      if(updated.error) return alert("Server Error: " + updated.error);
      setProducts(products.map(p => p.id === updated.id ? updated : p));
      alert("Product Updated Successfully!");
      setActiveTab('manage');
    })
    .catch(err => alert("Update failed." + err));
  };

  // GENERAL Handlers
  const handleFeature = (id) => {
    fetch(`/api/products/${id}/feature`, { method: 'PATCH' })
      .then(res => res.json())
      .then(featured => {
        setProducts(products.map(p => ({ ...p, isFeatured: p.id === featured.id })));
      });
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to permanently delete this product?')) {
      fetch(`/api/products/${id}`, { method: 'DELETE' })
        .then(() => setProducts(products.filter(p => p.id !== id)));
    }
  };

  const filteredProducts = filterCategory === 'all' 
    ? products 
    : products.filter(p => p.category === filterCategory);

  return (
    <div className="admin-layout" style={{ display: 'flex', minHeight: '80vh', backgroundColor: '#f5f6fa' }}>
      
      {/* SIDEBAR */}
      <aside className="admin-sidebar" style={{ width: '250px', backgroundColor: '#ffffff', borderRight: '1px solid var(--color-border)', padding: '30px 20px' }}>
        <h2 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '40px', color: 'var(--color-black)', letterSpacing: '0.05em' }}>Inventory Admin</h2>
        
        <ul className="admin-nav-list" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
          <li style={{ marginBottom: '10px' }}>
            <button 
              onClick={() => setActiveTab('manage')}
              style={{ width: '100%', textAlign: 'left', padding: '12px 15px', display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: activeTab === 'manage' ? '#f0f0f0' : 'transparent', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '14px', fontWeight: activeTab === 'manage' ? 600 : 400 }}
            >
              <List size={18} /> Manage Inventory
            </button>
          </li>
          <li style={{ marginBottom: '10px' }}>
            <button 
              onClick={() => setActiveTab('add')}
              style={{ width: '100%', textAlign: 'left', padding: '12px 15px', display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: activeTab === 'add' ? '#f0f0f0' : 'transparent', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '14px', fontWeight: activeTab === 'add' ? 600 : 400 }}
            >
              <PlusCircle size={18} /> Add New Product
            </button>
          </li>
          {activeTab === 'edit' && (
            <li>
              <button 
                style={{ width: '100%', textAlign: 'left', padding: '12px 15px', display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: '#f0f0f0', border: 'none', borderRadius: '6px', fontSize: '14px', fontWeight: 600 }}
              >
                <Edit2 size={18} /> Editing Product
              </button>
            </li>
          )}
        </ul>
      </aside>

      {/* MAIN CONTENT */}
      <main className="admin-main" style={{ flex: 1, padding: '40px 60px' }}>
        
        {activeTab === 'manage' && (
          <div>
            <div className="admin-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
              <h1 style={{ fontSize: '24px', margin: 0 }}>Inventory Dashboard</h1>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <span style={{ fontSize: '14px', color: 'var(--color-text-light)' }}>Filter by Category:</span>
                <select 
                  value={filterCategory} 
                  onChange={(e) => setFilterCategory(e.target.value)}
                  style={{ padding: '8px 15px', borderRadius: '4px', border: '1px solid var(--color-border)', outline: 'none' }}
                >
                  <option value="all">All Categories</option>
                  {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </div>
            </div>

            <div style={{ backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.02)', overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '600px' }}>
                <thead style={{ backgroundColor: '#fafafa', borderBottom: '1px solid var(--color-border)' }}>
                  <tr>
                    <th style={{ padding: '15px 20px', fontSize: '12px', textTransform: 'uppercase', color: 'var(--color-text-light)', fontWeight: 600 }}>Product</th>
                    <th style={{ padding: '15px 20px', fontSize: '12px', textTransform: 'uppercase', color: 'var(--color-text-light)', fontWeight: 600 }}>Category</th>
                    <th style={{ padding: '15px 20px', fontSize: '12px', textTransform: 'uppercase', color: 'var(--color-text-light)', fontWeight: 600 }}>Price</th>
                    <th style={{ padding: '15px 20px', fontSize: '12px', textTransform: 'uppercase', color: 'var(--color-text-light)', fontWeight: 600, textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredProducts.length === 0 ? (
                    <tr>
                      <td colSpan="4" style={{ padding: '40px', textAlign: 'center', color: 'var(--color-text-light)' }}>No products found in this category.</td>
                    </tr>
                  ) : (
                    filteredProducts.slice().reverse().map(p => (
                      <tr key={p.id} style={{ borderBottom: '1px solid var(--color-border)' }}>
                        <td style={{ padding: '15px 20px', display: 'flex', alignItems: 'center', gap: '15px' }}>
                          <img src={p.img || p.images?.[0]} alt={p.title} style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '4px' }} />
                          <span style={{ fontSize: '14px', fontWeight: 500 }}>{p.title}</span>
                        </td>
                        <td style={{ padding: '15px 20px', fontSize: '14px', color: 'var(--color-text-light)' }}>
                          {categories.find(c => c.id === p.category)?.name || p.category}
                        </td>
                        <td style={{ padding: '15px 20px', fontSize: '14px', fontWeight: 500 }}>₹{p.price}</td>
                        <td style={{ padding: '15px 20px', textAlign: 'right' }}>
                          <button onClick={() => handleFeature(p.id)} title={p.isFeatured ? "Featured Product" : "Set as Featured on Home"} style={{ display: 'inline-flex', padding: '6px', color: p.isFeatured ? '#f39c12' : 'var(--color-text-light)', background: 'none', border: 'none', cursor: 'pointer', marginRight: '5px' }}>
                            <Star size={16} fill={p.isFeatured ? '#f39c12' : 'none'} />
                          </button>
                          <Link to={`/product/${p.id}`} title="View Product Page" style={{ display: 'inline-flex', padding: '6px', color: 'var(--color-text-light)', marginRight: '5px' }}>
                            <ExternalLink size={16} />
                          </Link>
                          <button onClick={() => startEdit(p)} title="Edit Product" style={{ display: 'inline-flex', padding: '6px', color: '#3498db', background: 'none', border: 'none', cursor: 'pointer', marginRight: '5px' }}>
                            <Edit2 size={16} />
                          </button>
                          <button onClick={() => handleDelete(p.id)} title="Delete Product" style={{ display: 'inline-flex', padding: '6px', color: '#e74c3c', background: 'none', border: 'none', cursor: 'pointer' }}>
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ADD TAB */}
        {activeTab === 'add' && (
          <div style={{ maxWidth: '600px' }}>
            <h1 style={{ fontSize: '24px', marginBottom: '30px' }}>Add Product to Inventory</h1>
            <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.02)' }}>
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 500, marginBottom: '8px' }}>Product Title</label>
                  <input type="text" name="title" value={formData.title} onChange={handleChange} required placeholder="e.g. Gorgeous Red Saree" style={{ width: '100%', padding: '12px', borderRadius: '4px', border: '1px solid var(--color-border)', outline: 'none' }} />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 500, marginBottom: '8px' }}>Category</label>
                    <select name="category" value={formData.category} onChange={handleChange} style={{ width: '100%', padding: '12px', borderRadius: '4px', border: '1px solid var(--color-border)', outline: 'none', backgroundColor: 'transparent' }}>
                      {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 500, marginBottom: '8px' }}>Price (₹)</label>
                    <input type="number" name="price" value={formData.price} onChange={handleChange} required placeholder="e.g. 1999" style={{ width: '100%', padding: '12px', borderRadius: '4px', border: '1px solid var(--color-border)', outline: 'none' }} />
                  </div>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 500, marginBottom: '8px' }}>Product Photos Upload (Select Multiple)</label>
                  <input type="file" id="file-upload" accept="image/*" multiple onChange={handleFileChange} required style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid var(--color-border)', outline: 'none' }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 500, marginBottom: '8px' }}>Description</label>
                  <textarea name="description" value={formData.description} onChange={handleChange} rows="4" placeholder="Describe the material, design, and feel..." style={{ width: '100%', padding: '12px', borderRadius: '4px', border: '1px solid var(--color-border)', outline: 'none', resize: 'vertical' }}></textarea>
                </div>
                <button type="submit" className="btn" style={{ padding: '14px', fontSize: '14px', marginTop: '10px' }}>
                  Save Product to Database
                </button>
              </form>
            </div>
          </div>
        )}

        {/* EDIT TAB */}
        {activeTab === 'edit' && (
          <div style={{ maxWidth: '800px' }}>
            <h1 style={{ fontSize: '24px', marginBottom: '30px' }}>Editing Product</h1>
            <div style={{ backgroundColor: 'white', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.02)' }}>
              <form onSubmit={handleEditSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 500, marginBottom: '8px' }}>Product Title</label>
                  <input type="text" name="title" value={editFormData.title} onChange={handleEditChange} required style={{ width: '100%', padding: '12px', borderRadius: '4px', border: '1px solid var(--color-border)', outline: 'none' }} />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 500, marginBottom: '8px' }}>Category</label>
                    <select name="category" value={editFormData.category} onChange={handleEditChange} style={{ width: '100%', padding: '12px', borderRadius: '4px', border: '1px solid var(--color-border)', outline: 'none', backgroundColor: 'transparent' }}>
                      {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 500, marginBottom: '8px' }}>Price (₹)</label>
                    <input type="number" name="price" value={editFormData.price} onChange={handleEditChange} required style={{ width: '100%', padding: '12px', borderRadius: '4px', border: '1px solid var(--color-border)', outline: 'none' }} />
                  </div>
                </div>

                {/* IMAGE REORDERING VISUALIZER */}
                <div style={{ backgroundColor: '#f9f9f9', padding: '20px', borderRadius: '4px', border: '1px solid var(--color-border)' }}>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '15px' }}>Existing Photos (Reorder & Delete)</label>
                  <div style={{ display: 'flex', gap: '15px', overflowX: 'auto', paddingBottom: '10px' }}>
                    
                    {editExistingImages.length === 0 && <span style={{ fontSize: '13px', color: '#999' }}>No existing images.</span>}

                    {editExistingImages.map((imgUrl, idx) => (
                      <div key={idx} style={{ position: 'relative', minWidth: '120px', width: '120px', backgroundColor: '#fff', borderRadius: '6px', overflow: 'hidden', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
                        <div style={{ position: 'absolute', top: '5px', left: '5px', backgroundColor: 'rgba(0,0,0,0.6)', color: 'white', padding: '2px 6px', fontSize: '10px', borderRadius: '4px', zIndex: 10 }}>
                          {idx === 0 ? 'PRIMARY' : `#${idx+1}`}
                        </div>
                        <button type="button" onClick={() => removeImage(idx)} style={{ position: 'absolute', top: '5px', right: '5px', backgroundColor: 'rgba(255,0,0,0.8)', color: 'white', border: 'none', padding: '4px', borderRadius: '50%', cursor: 'pointer', zIndex: 10 }}>
                          <X size={12} />
                        </button>

                        <img src={imgUrl} alt={`Thumb ${idx}`} style={{ width: '100%', height: '140px', objectFit: 'cover' }} />
                        
                        <div style={{ display: 'flex', borderTop: '1px solid #eee' }}>
                          <button type="button" onClick={() => moveImageLeft(idx)} disabled={idx === 0} style={{ flex: 1, padding: '8px', border: 'none', backgroundColor: '#fafafa', cursor: idx === 0 ? 'default' : 'pointer', color: idx === 0 ? '#ddd' : '#333' }}>
                            <ArrowLeft size={14} style={{ margin: '0 auto' }} />
                          </button>
                          <div style={{ width: '1px', backgroundColor: '#eee' }}></div>
                          <button type="button" onClick={() => moveImageRight(idx)} disabled={idx === editExistingImages.length - 1} style={{ flex: 1, padding: '8px', border: 'none', backgroundColor: '#fafafa', cursor: idx === editExistingImages.length - 1 ? 'default' : 'pointer', color: idx === editExistingImages.length - 1 ? '#ddd' : '#333' }}>
                            <ArrowRight size={14} style={{ margin: '0 auto' }} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 500, marginBottom: '8px' }}>Append New Photos (Optional)</label>
                  <input type="file" accept="image/*" multiple onChange={handleEditFileChange} style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid var(--color-border)', outline: 'none' }} />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 500, marginBottom: '8px' }}>Description</label>
                  <textarea name="description" value={editFormData.description} onChange={handleEditChange} rows="4" style={{ width: '100%', padding: '12px', borderRadius: '4px', border: '1px solid var(--color-border)', outline: 'none', resize: 'vertical' }}></textarea>
                </div>
                
                <div style={{ display: 'flex', gap: '15px' }}>
                  <button type="button" onClick={() => setActiveTab('manage')} style={{ flex: 1, padding: '14px', fontSize: '14px', marginTop: '10px', backgroundColor: '#f0f0f0', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 600 }}>Cancel</button>
                  <button type="submit" className="btn" style={{ flex: 2, padding: '14px', fontSize: '14px', marginTop: '10px' }}>Save Changes</button>
                </div>
              </form>
            </div>
          </div>
        )}

      </main>
    </div>
  );
};

export default Admin;
