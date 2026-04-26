import React from 'react';
import { useSelector } from 'react-redux';

const CustomerTab = () => {
  const customer = useSelector(state => state.customer);

  const formatCurrency = (value) => {
    if (value === undefined || value === null) return '-';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(value);
  };

  if (!customer) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mb-4">
          <span className="text-secondary-400 font-bold text-2xl">C</span>
        </div>
        <h3 className="text-lg font-semibold text-secondary-700 mb-1">No Customer Data</h3>
        <p className="text-secondary-500 text-sm">
          Upload an invoice to view customer info
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Customer Profile */}
      <div className="flex items-center gap-4 p-4 bg-primary-50 rounded-xl border border-primary-100">
        <div className="w-14 h-14 bg-primary-500 rounded-xl flex items-center justify-center text-white text-xl font-bold">
          {customer.CustomerName?.charAt(0)?.toUpperCase() || '?'}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-bold text-secondary-900 truncate">{customer.CustomerName}</p>
          <p className="text-sm text-secondary-500">Customer</p>
        </div>
      </div>

      {/* Customer Details Table */}
      <div className="overflow-hidden rounded-xl border border-secondary-200">
        <table className="w-full text-sm">
          <tbody className="divide-y divide-secondary-100">
            <tr className="bg-secondary-50/50">
              <td className="px-4 py-3 font-medium text-secondary-600 w-1/3">Phone</td>
              <td className="px-4 py-3 font-semibold text-secondary-900">{customer.PhoneNumber || '-'}</td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-medium text-secondary-600">Total Purchase</td>
              <td className="px-4 py-3 font-bold text-success-600">{formatCurrency(customer.TotalPurchaseAmount)}</td>
            </tr>
            <tr className="bg-secondary-50/50">
              <td className="px-4 py-3 font-medium text-secondary-600">Status</td>
              <td className="px-4 py-3">
                <span className="inline-flex items-center px-2 py-1 bg-success-50 text-success-700 rounded-full text-xs font-medium border border-success-200">
                  Active
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CustomerTab;
