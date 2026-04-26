import React from 'react';
import { useSelector } from 'react-redux';

const DashboardOverview = () => {
  const invoice = useSelector(state => state.invoice);
  const customer = useSelector(state => state.customer);
  const products = useSelector(state => state.products);

  const formatCurrency = (value) => {
    if (value === undefined || value === null) return '$0.00';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(value);
  };

  const calculateTotalQuantity = () => {
    return products?.reduce((sum, product) => sum + (product.Quantity || 0), 0) || 0;
  };

  const calculateTotalTax = () => {
    return products?.reduce((sum, product) => sum + (product.Tax || 0), 0) || 0;
  };

  const calculateTotalDiscount = () => {
    return products?.reduce((sum, product) => sum + (product.Discount || 0), 0) || 0;
  };

  const hasData = invoice || (products && products.length > 0) || customer;

  if (!hasData) {
    return (
      <div className="bg-white rounded-2xl shadow-card p-8 h-full">
        <div className="flex flex-col items-center justify-center h-full text-center py-12">
          <div className="w-24 h-24 bg-secondary-100 rounded-full flex items-center justify-center mb-6">
            <svg className="w-12 h-12 text-secondary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-secondary-700 mb-2">Dashboard Overview</h3>
          <p className="text-secondary-500 max-w-sm">
            Upload an invoice to see your dashboard with key metrics and insights.
          </p>
        </div>
      </div>
    );
  }

  const statsCards = [
    {
      title: 'Total Amount',
      value: formatCurrency(invoice?.TotalAmount || 0),
      color: 'primary',
      trend: '+12%'
    },
    {
      title: 'Total Products',
      value: products?.length || 0,
      color: 'success',
      trend: `${calculateTotalQuantity()} units`
    },
    {
      title: 'Total Tax',
      value: formatCurrency(invoice?.TotalTax || calculateTotalTax()),
      color: 'warning',
      trend: 'Tax amount'
    },
    {
      title: 'Discounts',
      value: formatCurrency(calculateTotalDiscount()),
      color: 'danger',
      trend: 'Savings'
    }
  ];

  const bgClasses = {
    primary: 'bg-primary-50 text-primary-700',
    success: 'bg-success-50 text-success-700',
    warning: 'bg-warning-50 text-warning-700',
    danger: 'bg-danger-50 text-danger-700'
  };

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        {statsCards.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-card p-5">
            <div>
              <p className="text-sm font-medium text-secondary-500 mb-1">{stat.title}</p>
              <p className="text-2xl font-bold text-secondary-900">{stat.value}</p>
              <p className={`text-xs mt-2 font-medium ${bgClasses[stat.color]} inline-block px-2 py-1 rounded-full`}>
                {stat.trend}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Invoice Summary Card */}
      {invoice && (
        <div className="bg-white rounded-xl shadow-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-secondary-900">
              Invoice Summary
            </h3>
            <span className="px-3 py-1 bg-success-50 text-success-700 rounded-full text-xs font-medium border border-success-200">
              Processed
            </span>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-secondary-50 rounded-xl">
              <p className="text-xs font-medium text-secondary-500 uppercase tracking-wide mb-1">Serial Number</p>
              <p className="text-lg font-semibold text-secondary-900">{invoice.SerialNumber || '-'}</p>
            </div>
            <div className="p-4 bg-secondary-50 rounded-xl">
              <p className="text-xs font-medium text-secondary-500 uppercase tracking-wide mb-1">Date</p>
              <p className="text-lg font-semibold text-secondary-900">{invoice.Date || '-'}</p>
            </div>
            <div className="p-4 bg-secondary-50 rounded-xl">
              <p className="text-xs font-medium text-secondary-500 uppercase tracking-wide mb-1">Customer</p>
              <p className="text-lg font-semibold text-secondary-900">{invoice.CustomerName || '-'}</p>
            </div>
            <div className="p-4 bg-secondary-50 rounded-xl">
              <p className="text-xs font-medium text-secondary-500 uppercase tracking-wide mb-1">Quantity</p>
              <p className="text-lg font-semibold text-secondary-900">{invoice.Quantity || calculateTotalQuantity()}</p>
            </div>
          </div>
        </div>
      )}

      {/* Customer Summary Card */}
      {customer && (
        <div className="bg-white rounded-xl shadow-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-secondary-900">
              Customer Info
            </h3>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-primary-500 rounded-xl flex items-center justify-center text-white text-2xl font-bold">
              {customer.CustomerName?.charAt(0)?.toUpperCase() || '?'}
            </div>
            <div className="flex-1">
              <p className="font-semibold text-secondary-900 text-lg">{customer.CustomerName}</p>
              <p className="text-secondary-500 text-sm">{customer.PhoneNumber || 'No phone number'}</p>
              <p className="text-primary-600 font-medium mt-1">
                Total Purchase: {formatCurrency(customer.TotalPurchaseAmount)}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Recent Products Preview */}
      {products && products.length > 0 && (
        <div className="bg-white rounded-xl shadow-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-secondary-900">
              Recent Products
            </h3>
            <span className="text-sm text-secondary-500">{products.length} items</span>
          </div>
          
          <div className="space-y-3">
            {products.slice(0, 3).map((product, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-secondary-50 rounded-xl">
                <div>
                  <p className="font-medium text-secondary-900 text-sm">{product.Name}</p>
                  <p className="text-xs text-secondary-500">Qty: {product.Quantity}</p>
                </div>
                <p className="font-semibold text-secondary-900">{formatCurrency(product.PriceWithTax)}</p>
              </div>
            ))}
            {products.length > 3 && (
              <p className="text-center text-sm text-secondary-500 pt-2">
                +{products.length - 3} more products
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardOverview;