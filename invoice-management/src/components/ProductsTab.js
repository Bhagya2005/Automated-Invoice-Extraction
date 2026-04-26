import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateProduct, deleteProduct } from '../store/actions';

const ProductsTab = () => {
  const products = useSelector(state => state.products);
  const dispatch = useDispatch();
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});

  const handleEdit = (index, product) => {
    setEditingId(index);
    setEditForm(product);
  };

  const handleSave = (index) => {
    dispatch(updateProduct(index, editForm));
    setEditingId(null);
  };

  const handleDelete = (index) => {
    dispatch(deleteProduct(index));
  };

  const formatCurrency = (value) => {
    if (value === undefined || value === null) return '-';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(value);
  };

  const calculateTotal = () => {
    return products?.reduce((sum, product) => sum + (product.PriceWithTax || 0), 0) || 0;
  };

  if (!products || products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mb-4">
          <span className="text-secondary-400 font-bold text-2xl">P</span>
        </div>
        <h3 className="text-lg font-semibold text-secondary-700 mb-1">No Products</h3>
        <p className="text-secondary-500 text-sm">
          Upload an invoice to view products
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Products Count */}
      <div className="flex items-center justify-between">
        <span className="text-sm text-secondary-500">{products.length} items</span>
        <span className="text-sm font-semibold text-secondary-900">
          Total: {formatCurrency(calculateTotal())}
        </span>
      </div>

      {/* Compact Products List */}
      <div className="space-y-2 max-h-[400px] overflow-y-auto">
        {products.map((product, index) => (
          <div key={index} className="bg-secondary-50 rounded-xl p-3 border border-secondary-100">
            {editingId === index ? (
              <div className="space-y-2">
                <input
                  type="text"
                  value={editForm.Name}
                  onChange={(e) => setEditForm({...editForm, Name: e.target.value})}
                  className="w-full px-3 py-2 border border-secondary-300 rounded-lg text-sm"
                  placeholder="Product name"
                />
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="number"
                    value={editForm.Quantity}
                    onChange={(e) => setEditForm({...editForm, Quantity: Number(e.target.value)})}
                    className="px-2 py-1 border border-secondary-300 rounded text-sm"
                    placeholder="Qty"
                  />
                  <input
                    type="number"
                    value={editForm.UnitPrice}
                    onChange={(e) => setEditForm({...editForm, UnitPrice: Number(e.target.value)})}
                    className="px-2 py-1 border border-secondary-300 rounded text-sm"
                    placeholder="Price"
                  />
                  <button
                    onClick={() => handleSave(index)}
                    className="px-3 py-1 bg-success-500 text-white text-sm rounded-lg"
                  >
                    Save
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-secondary-900 text-sm truncate">{product.Name}</p>
                  <p className="text-xs text-secondary-500">
                    Qty: {product.Quantity} × {formatCurrency(product.UnitPrice)}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-semibold text-secondary-900 text-sm">
                    {formatCurrency(product.PriceWithTax)}
                  </span>
                  <div className="flex gap-1">
                    <button
                      onClick={() => handleEdit(index, product)}
                      className="px-2 py-1 text-primary-600 text-xs border border-primary-200 rounded"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(index)}
                      className="px-2 py-1 text-danger-600 text-xs border border-danger-200 rounded"
                    >
                      Del
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Total Summary */}
      <div className="bg-primary-50 rounded-xl p-4 border border-primary-100">
        <div className="flex items-center justify-between">
          <span className="font-medium text-secondary-700">Total Value</span>
          <span className="text-xl font-bold text-primary-700">{formatCurrency(calculateTotal())}</span>
        </div>
      </div>
    </div>
  );
};

export default ProductsTab;
