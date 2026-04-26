import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setInvoiceData } from './store/actions';
import InvoiceTab from './components/InvoiceTab';
import ProductsTab from './components/ProductsTab';
import CustomerTab from './components/CustomerTab';
import DashboardOverview from './components/DashboardOverview';
import './App.css';

const App = () => {
  const [activeTab, setActiveTab] = useState('invoice');
  const [processingMessage, setProcessingMessage] = useState('');
  const [isUploadDisabled, setIsUploadDisabled] = useState(false);
  const dispatch = useDispatch();
  const invoice = useSelector(state => state.invoice);
  const customer = useSelector(state => state.customer);
  const products = useSelector(state => state.products);
  
  const hasData = invoice || (products && products.length > 0) || customer;
  
  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);

    setProcessingMessage('Processing your file, please wait...');
    setIsUploadDisabled(true);
    setTimeout(() => setProcessingMessage('Our AI system is working on it!'), 4000);
    setTimeout(() => setProcessingMessage('Just SWIPE across tabs to see fields'), 8000);
    setTimeout(() => setProcessingMessage('Your output is on its way!'), 12000);
    setTimeout(() => setProcessingMessage('Hold tight!'), 16000);

    try {
      const response = await fetch('http://127.0.0.1:8000/process-invoice/', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) throw new Error('Failed to process invoice');

      const data = await response.json();
      dispatch(setInvoiceData(data));
      setProcessingMessage('Completed Extraction!');

    } catch (error) {
      console.error('Error processing invoice:', error);
      alert('Failed to process invoice');
      setProcessingMessage('');
      setIsUploadDisabled(false);
    }
  };

  const tabs = [
    { id: 'invoice', label: 'Invoice' },
    { id: 'products', label: 'Products' },
    { id: 'customer', label: 'Customer' },
  ];

  return (
    <div className="min-h-screen bg-secondary-50">
      {/* Top Header */}
      <header className="bg-white border-b border-secondary-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-lg">I</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-secondary-900">Invoice Dashboard</h1>
              <p className="text-sm text-secondary-500">AI-Powered Extraction</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            {hasData && (
              <span className="px-3 py-1 bg-success-50 text-success-700 rounded-full text-sm font-medium border border-success-200">
                Data Loaded
              </span>
            )}
          </div>
        </div>
      </header>

      {/* Main Dashboard Layout */}
      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-[1600px] mx-auto">
          
          {/* LEFT SIDEBAR - Upload Section */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-card p-6 sticky top-6">
              <h2 className="text-lg font-bold text-secondary-900 mb-4">
                Upload Invoice
              </h2>
              
              <div className="border-2 border-dashed border-secondary-300 rounded-xl p-6 text-center">
                <div className="w-14 h-14 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary-600 font-bold text-xl">+</span>
                </div>
                <p className="text-sm text-secondary-600 mb-4">
                  Drop your invoice here or click to browse
                </p>
                <p className="text-xs text-secondary-400 mb-4">
                  Supports PDF, PNG, JPG, Excel
                </p>
                
                <label className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium text-sm text-white cursor-pointer ${
                  isUploadDisabled 
                    ? 'bg-secondary-400 cursor-not-allowed' 
                    : 'bg-primary-600'
                }`}>
                  Choose File
                  <input 
                    type="file" 
                    onChange={handleFileUpload} 
                    disabled={isUploadDisabled} 
                    className="hidden"
                    accept=".pdf,.png,.jpg,.jpeg,.xlsx,.xls"
                  />
                </label>
              </div>

              {/* Processing Status */}
              {processingMessage && (
                <div className={`mt-4 p-4 rounded-xl border ${
                  processingMessage === 'Completed Extraction!' 
                    ? 'bg-success-50 border-success-200' 
                    : 'bg-primary-50 border-primary-200'
                }`}>
                  <div className="flex items-center gap-3">
                    {processingMessage !== 'Completed Extraction!' && (
                      <div className="w-5 h-5 border-2 border-primary-600 border-t-transparent rounded-full animate-spin"></div>
                    )}
                    {processingMessage === 'Completed Extraction!' && (
                      <span className="text-success-500 font-bold">✓</span>
                    )}
                    <span className={`text-sm font-medium ${
                      processingMessage === 'Completed Extraction!' ? 'text-success-700' : 'text-primary-700'
                    }`}>
                      {processingMessage}
                    </span>
                  </div>
                </div>
              )}

              {/* Quick Stats */}
              {hasData && (
                <div className="mt-6 pt-6 border-t border-secondary-200">
                  <h3 className="text-sm font-semibold text-secondary-700 mb-3">Quick Stats</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-secondary-50 rounded-lg">
                      <span className="text-sm text-secondary-600">Products</span>
                      <span className="font-semibold text-secondary-900">{products?.length || 0}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-secondary-50 rounded-lg">
                      <span className="text-sm text-secondary-600">Total Amount</span>
                      <span className="font-semibold text-secondary-900">
                        ${invoice?.TotalAmount?.toFixed(2) || '0.00'}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* MIDDLE - Dashboard Overview */}
          <div className="lg:col-span-5">
            <DashboardOverview />
          </div>

          {/* RIGHT SIDE - Data Tables */}
          <div className="lg:col-span-4">
            <div className="bg-white rounded-2xl shadow-card h-full">
              {/* Tab Navigation */}
              <div className="flex border-b border-secondary-200">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex-1 py-4 px-3 text-sm font-medium border-b-2 ${
                      activeTab === tab.id
                        ? 'border-primary-600 text-primary-600 bg-primary-50/50'
                        : 'border-transparent text-secondary-600'
                    }`}
                  >
                    <span className="hidden sm:inline">{tab.label}</span>
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="p-5">
                {activeTab === 'invoice' && <InvoiceTab />}
                {activeTab === 'products' && <ProductsTab />}
                {activeTab === 'customer' && <CustomerTab />}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default App;