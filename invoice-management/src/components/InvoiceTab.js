import React from 'react';
import { useSelector } from 'react-redux';

const InvoiceTab = () => {
  const invoice = useSelector(state => state.invoice);

  const formatCurrency = (value) => {
    if (value === undefined || value === null) return '-';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(value);
  };

  if (!invoice) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="w-16 h-16 bg-secondary-100 rounded-full flex items-center justify-center mb-4">
          <span className="text-secondary-400 font-bold text-2xl">I</span>
        </div>
        <h3 className="text-lg font-semibold text-secondary-700 mb-1">No Invoice Data</h3>
        <p className="text-secondary-500 text-sm">
          Upload an invoice to view details
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Compact Table View */}
      <div className="overflow-hidden rounded-xl border border-secondary-200">
        <table className="w-full text-sm">
          <tbody className="divide-y divide-secondary-100">
            <tr className="bg-secondary-50/50">
              <td className="px-4 py-3 font-medium text-secondary-600 w-1/3">Serial Number</td>
              <td className="px-4 py-3 font-semibold text-secondary-900">{invoice.SerialNumber || '-'}</td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-medium text-secondary-600">Customer</td>
              <td className="px-4 py-3 font-semibold text-secondary-900">{invoice.CustomerName || '-'}</td>
            </tr>
            <tr className="bg-secondary-50/50">
              <td className="px-4 py-3 font-medium text-secondary-600">Date</td>
              <td className="px-4 py-3 font-semibold text-secondary-900">{invoice.Date || '-'}</td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-medium text-secondary-600">Quantity</td>
              <td className="px-4 py-3 font-semibold text-secondary-900">{invoice.Quantity || '-'}</td>
            </tr>
            <tr className="bg-secondary-50/50">
              <td className="px-4 py-3 font-medium text-secondary-600">Total Tax</td>
              <td className="px-4 py-3 font-semibold text-primary-600">{formatCurrency(invoice.TotalTax)}</td>
            </tr>
            <tr className="bg-primary-50">
              <td className="px-4 py-3 font-bold text-primary-700">Total Amount</td>
              <td className="px-4 py-3 font-bold text-primary-700 text-lg">{formatCurrency(invoice.TotalAmount)}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InvoiceTab;