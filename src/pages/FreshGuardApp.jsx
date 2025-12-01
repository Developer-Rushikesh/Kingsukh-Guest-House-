import React, { useState, useEffect, useCallback } from 'react';
import { Camera, Package, TrendingUp, Settings, Plus, Search, Trash2, CheckCircle, AlertTriangle, ShoppingCart, Download, Upload, X } from 'lucide-react';

// Utility Functions
const getDaysUntilExpiry = (expiryDate) => {
  const today = new Date();
  const expiry = new Date(expiryDate);
  today.setHours(0, 0, 0, 0);
  expiry.setHours(0, 0, 0, 0);
  const timeDiff = expiry.getTime() - today.getTime();
  return Math.ceil(timeDiff / (1000 * 3600 * 24));
};

const getExpiryStatus = (daysLeft) => {
  if (daysLeft < 0) return { status: 'expired', class: 'expired' };
  if (daysLeft === 0) return { status: 'today', class: 'urgent' };
  if (daysLeft <= 2) return { status: 'urgent', class: 'urgent' };
  if (daysLeft <= 4) return { status: 'warning', class: 'warning' };
  if (daysLeft <= 7) return { status: 'fresh', class: 'fresh' };
  return { status: 'fresh', class: 'fresh' };
};

const getCategoryIcon = (category) => {
  const icons = {
    fruits: '🍎', vegetables: '🥕', dairy: '🥛',
    meat: '🥩', bakery: '🍞', frozen: '🧊',
    canned: '🥫', beverages: '🥤', snacks: '🍿'
  };
  return icons[category] || '📦';
};

// Toast Notification Component
const Toast = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const bgColors = {
    success: 'bg-gradient-to-r from-emerald-500 to-teal-500',
    error: 'bg-gradient-to-r from-red-500 to-pink-500',
    info: 'bg-gradient-to-r from-blue-500 to-cyan-500'
  };

  return (
    <div className={`fixed top-4 right-4 ${bgColors[type] || bgColors.info} text-white px-6 py-3 rounded-xl shadow-2xl flex items-center gap-3 animate-slideIn z-50`}>
      <span className="font-semibold">{message}</span>
      <button onClick={onClose} className="hover:bg-white/20 rounded-full p-1">
        <X size={16} />
      </button>
    </div>
  );
};

// Metric Card Component
const MetricCard = ({ title, value, icon: Icon, change }) => (
  <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
    <div className="flex justify-between items-start mb-4">
      <span className="text-sm font-semibold text-gray-600 uppercase tracking-wider">{title}</span>
      <Icon className="text-purple-600" size={32} />
    </div>
    <div className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
      {value}
    </div>
    <div className="text-sm text-gray-500">{change}</div>
  </div>
);

// Product Row Component
const ProductRow = ({ product, onConsume, onRemove, formatCurrency, formatDate }) => {
  const daysLeft = getDaysUntilExpiry(product.expiryDate);
  const { status, class: statusClass } = getExpiryStatus(daysLeft);
  
  const statusText = {
    expired: 'Expired',
    today: 'Today!',
    urgent: 'Urgent',
    warning: 'Soon',
    fresh: 'Fresh'
  }[status];

  const statusColors = {
    fresh: 'bg-gradient-to-r from-emerald-100 to-green-100 text-emerald-700',
    warning: 'bg-gradient-to-r from-yellow-100 to-amber-100 text-amber-700',
    urgent: 'bg-gradient-to-r from-red-100 to-pink-100 text-red-700',
    expired: 'bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700'
  };

  return (
    <div className="grid grid-cols-7 gap-4 items-center p-4 border-b border-gray-100 hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 transition-all duration-200">
      <div className="col-span-2 flex items-center gap-2 font-semibold text-gray-800">
        <span className="text-2xl">{getCategoryIcon(product.category)}</span>
        {product.name}
      </div>
      <div className="text-sm">
        <span className="inline-block px-3 py-1 bg-gray-100 rounded-full text-gray-600">
          {product.category}
        </span>
      </div>
      <div className="text-gray-600">{formatDate(product.expiryDate)}</div>
      <div className="text-gray-600">{product.quantity}</div>
      <div>
        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase ${statusColors[statusClass]}`}>
          {statusText}
        </span>
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => onConsume(product.id)}
          className="p-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-lg hover:shadow-lg transition-all"
          title="Mark as consumed"
        >
          <CheckCircle size={16} />
        </button>
        <button
          onClick={() => onRemove(product.id)}
          className="p-2 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-lg hover:shadow-lg transition-all"
          title="Remove"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
};

// Main App Component
export default function FreshGuardApp() {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [inventory, setInventory] = useState([]);
  const [settings, setSettings] = useState({
    alertDays: 2,
    currency: 'USD',
    dateFormat: 'MM/DD/YYYY',
    notificationMethod: 'browser',
    aiPrediction: 'enabled',
    shoppingSuggestions: 'enabled'
  });
  const [toast, setToast] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Form state
  const [formData, setFormData] = useState({
    productName: '',
    category: 'fruits',
    purchaseDate: new Date().toISOString().split('T')[0],
    expiryDate: '',
    quantity: 1,
    price: 0
  });

  // Load data from memory on mount
  useEffect(() => {
    // Initialize with sample data
    const sampleData = [
      { id: 1, name: 'Organic Bananas', category: 'fruits', purchaseDate: '2025-10-30', expiryDate: '2025-10-31', quantity: 6, price: 3.50, consumed: false },
      { id: 2, name: 'Fresh Milk', category: 'dairy', purchaseDate: '2025-10-30', expiryDate: '2025-11-01', quantity: 2, price: 4.20, consumed: false },
      { id: 3, name: 'Whole Wheat Bread', category: 'bakery', purchaseDate: '2025-10-30', expiryDate: '2025-11-02', quantity: 1, price: 2.80, consumed: false },
      { id: 4, name: 'Gala Apples', category: 'fruits', purchaseDate: '2025-10-30', expiryDate: '2025-11-04', quantity: 8, price: 5.60, consumed: false },
      { id: 5, name: 'Greek Yogurt', category: 'dairy', purchaseDate: '2025-10-30', expiryDate: '2025-11-06', quantity: 4, price: 6.40, consumed: false },
      { id: 6, name: 'Baby Spinach', category: 'vegetables', purchaseDate: '2025-10-30', expiryDate: '2025-11-03', quantity: 2, price: 3.20, consumed: false },
      { id: 7, name: 'Chicken Breast', category: 'meat', purchaseDate: '2025-10-30', expiryDate: '2025-11-02', quantity: 2, price: 12.50, consumed: false }
    ];
    setInventory(sampleData);
  }, []);

  const showToast = useCallback((message, type = 'info') => {
    setToast({ message, type });
  }, []);

  const formatCurrency = (amount) => {
    const symbols = { USD: '$', EUR: '€', GBP: '£', JPY: '¥', INR: '₹' };
    return `${symbols[settings.currency] || '$'}${amount.toFixed(2)}`;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US');
  };

  const addProduct = () => {
    if (!formData.productName || !formData.expiryDate) {
      showToast('Please fill in product name and expiry date', 'error');
      return;
    }

    const newProduct = {
      id: Date.now(),
      name: formData.productName,
      category: formData.category,
      purchaseDate: formData.purchaseDate,
      expiryDate: formData.expiryDate,
      quantity: parseInt(formData.quantity),
      price: parseFloat(formData.price),
      consumed: false,
      addedDate: new Date().toISOString()
    };

    setInventory([...inventory, newProduct]);
    setFormData({
      productName: '',
      category: 'fruits',
      purchaseDate: new Date().toISOString().split('T')[0],
      expiryDate: '',
      quantity: 1,
      price: 0
    });
    showToast(`${newProduct.name} added successfully!`, 'success');
  };

  const removeProduct = (id) => {
    const product = inventory.find(item => item.id === id);
    if (product && window.confirm(`Remove ${product.name} from inventory?`)) {
      setInventory(inventory.filter(item => item.id !== id));
      showToast(`${product.name} removed from inventory`, 'success');
    }
  };

  const markAsConsumed = (id) => {
    const product = inventory.find(item => item.id === id);
    if (product) {
      setInventory(inventory.map(item => 
        item.id === id ? { ...item, consumed: true, consumedDate: new Date().toISOString() } : item
      ));
      showToast(`${product.name} marked as consumed`, 'success');
    }
  };

  const exportData = () => {
    const exportData = {
      inventory,
      settings,
      exportDate: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `freshguard-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Data exported successfully!', 'success');
  };

  const clearAllData = () => {
    if (window.confirm('Are you sure you want to clear all data? This cannot be undone.')) {
      setInventory([]);
      showToast('All data cleared successfully!', 'success');
    }
  };

  // Calculate metrics
  const activeItems = inventory.filter(item => !item.consumed);
  const totalItems = activeItems.length;
  const expiringSoon = activeItems.filter(item => {
    const daysLeft = getDaysUntilExpiry(item.expiryDate);
    return daysLeft <= settings.alertDays && daysLeft >= 0;
  }).length;
  const freshItems = activeItems.filter(item => getDaysUntilExpiry(item.expiryDate) > 4).length;
  const wasteValue = activeItems.filter(item => getDaysUntilExpiry(item.expiryDate) < 0)
    .reduce((sum, item) => sum + (item.price * item.quantity), 0);

  // Filtered inventory
  const filteredInventory = activeItems
    .filter(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => new Date(a.expiryDate) - new Date(b.expiryDate));

  // Urgent alerts
  const urgentItems = activeItems.filter(item => getDaysUntilExpiry(item.expiryDate) <= settings.alertDays);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-500 to-red-500">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      
      {/* Header */}
      <header className="bg-white/10 backdrop-blur-xl border-b border-white/20 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="text-3xl">🚀</div>
              <h1 className="text-2xl font-bold text-white">FreshGuard AI</h1>
            </div>
            <nav className="flex gap-2 bg-white/10 backdrop-blur-lg rounded-full p-1">
              {[
                { id: 'dashboard', icon: TrendingUp, label: 'Dashboard' },
                { id: 'inventory', icon: Package, label: 'Inventory' },
                { id: 'settings', icon: Settings, label: 'Settings' }
              ].map(({ id, icon: Icon, label }) => (
                <button
                  key={id}
                  onClick={() => setActiveSection(id)}
                  className={`flex items-center gap-2 px-6 py-2 rounded-full font-semibold transition-all ${
                    activeSection === id
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                      : 'text-white/80 hover:bg-white/10'
                  }`}
                >
                  <Icon size={18} />
                  {label}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Dashboard Section */}
        {activeSection === 'dashboard' && (
          <div className="space-y-6 animate-fadeIn">
            {/* Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <MetricCard title="Total Items" value={totalItems} icon={Package} change="in your kitchen" />
              <MetricCard title="Expiring Soon" value={expiringSoon} icon={AlertTriangle} change="within 2 days" />
              <MetricCard title="Fresh Items" value={freshItems} icon={CheckCircle} change="4+ days left" />
              <MetricCard title="Waste Value" value={formatCurrency(wasteValue)} icon={TrendingUp} change="expired items" />
            </div>

            {/* Urgent Alerts */}
            {urgentItems.length > 0 && (
              <div className="bg-gradient-to-r from-red-100 to-pink-100 border-2 border-red-300 rounded-2xl p-6 animate-pulse">
                <h3 className="text-xl font-bold text-red-700 mb-4 flex items-center gap-2">
                  <AlertTriangle size={24} />
                  Urgent Alerts
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {urgentItems.map(item => {
                    const daysLeft = getDaysUntilExpiry(item.expiryDate);
                    const urgencyText = daysLeft < 0 ? 'Expired!' : daysLeft === 0 ? 'Expires today!' : `${daysLeft} day${daysLeft !== 1 ? 's' : ''} left`;
                    return (
                      <div key={item.id} className="bg-white/70 p-4 rounded-lg border-l-4 border-red-500">
                        <div className="font-semibold text-gray-800 flex items-center gap-2">
                          <span>{getCategoryIcon(item.category)}</span>
                          {item.name}
                        </div>
                        <div className="text-sm text-red-600 mt-1">{urgencyText}</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Inventory Section */}
        {activeSection === 'inventory' && (
          <div className="space-y-6 animate-fadeIn">
            <h2 className="text-3xl font-bold text-white flex items-center gap-3">
              <Package size={32} />
              Smart Inventory Management
            </h2>

            {/* Add Product Form */}
            <div className="bg-white/95 backdrop-blur-xl rounded-2xl p-6 shadow-xl">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <input
                  type="text"
                  placeholder="Product Name"
                  value={formData.productName}
                  onChange={(e) => setFormData({ ...formData, productName: e.target.value })}
                  className="px-4 py-3 border-2 border-purple-200 rounded-xl focus:border-purple-500 focus:outline-none focus:ring-4 focus:ring-purple-100 transition-all"
                />
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="px-4 py-3 border-2 border-purple-200 rounded-xl focus:border-purple-500 focus:outline-none focus:ring-4 focus:ring-purple-100 transition-all"
                >
                  <option value="fruits">🍎 Fruits</option>
                  <option value="vegetables">🥕 Vegetables</option>
                  <option value="dairy">🥛 Dairy</option>
                  <option value="meat">🥩 Meat & Poultry</option>
                  <option value="bakery">🍞 Bakery</option>
                  <option value="frozen">🧊 Frozen</option>
                  <option value="canned">🥫 Canned Goods</option>
                  <option value="beverages">🥤 Beverages</option>
                  <option value="snacks">🍿 Snacks</option>
                </select>
                <input
                  type="date"
                  value={formData.expiryDate}
                  onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                  className="px-4 py-3 border-2 border-purple-200 rounded-xl focus:border-purple-500 focus:outline-none focus:ring-4 focus:ring-purple-100 transition-all"
                />
                <input
                  type="number"
                  placeholder="Quantity"
                  value={formData.quantity}
                  onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                  className="px-4 py-3 border-2 border-purple-200 rounded-xl focus:border-purple-500 focus:outline-none focus:ring-4 focus:ring-purple-100 transition-all"
                  min="1"
                />
                <input
                  type="number"
                  placeholder="Price"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  className="px-4 py-3 border-2 border-purple-200 rounded-xl focus:border-purple-500 focus:outline-none focus:ring-4 focus:ring-purple-100 transition-all"
                  min="0"
                  step="0.01"
                />
                <button
                  onClick={addProduct}
                  className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-xl hover:shadow-xl transition-all flex items-center justify-center gap-2"
                >
                  <Plus size={20} />
                  Add Product
                </button>
              </div>
            </div>

            {/* Search */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="🔍 Search your inventory..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white/90 backdrop-blur-lg rounded-xl border-2 border-white/50 focus:border-purple-500 focus:outline-none focus:ring-4 focus:ring-purple-100 transition-all"
              />
            </div>

            {/* Inventory Table */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="grid grid-cols-7 gap-4 items-center p-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold">
                <div className="col-span-2">Product</div>
                <div>Category</div>
                <div>Expiry</div>
                <div>Quantity</div>
                <div>Status</div>
                <div>Actions</div>
              </div>
              <div>
                {filteredInventory.length === 0 ? (
                  <div className="text-center py-16 text-gray-400">
                    <Package size={64} className="mx-auto mb-4 opacity-50" />
                    <h3 className="text-xl font-semibold mb-2">No items in inventory</h3>
                    <p>Add your first grocery item to get started!</p>
                  </div>
                ) : (
                  filteredInventory.map(product => (
                    <ProductRow
                      key={product.id}
                      product={product}
                      onConsume={markAsConsumed}
                      onRemove={removeProduct}
                      formatCurrency={formatCurrency}
                      formatDate={formatDate}
                    />
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* Settings Section */}
        {activeSection === 'settings' && (
          <div className="space-y-6 animate-fadeIn">
            <h2 className="text-3xl font-bold text-white flex items-center gap-3">
              <Settings size={32} />
              Smart Settings
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Alert Preferences */}
              <div className="bg-white/95 backdrop-blur-xl rounded-2xl p-6 shadow-xl">
                <h3 className="text-xl font-bold mb-4 text-gray-800">🚨 Alert Preferences</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Days before expiry to alert (max 7 days)</label>
                    <input
                      type="number"
                      value={settings.alertDays}
                      onChange={(e) => setSettings({ ...settings, alertDays: parseInt(e.target.value) })}
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none"
                      min="1"
                      max="7"
                    />
                    <p className="text-xs text-gray-500 mt-1">Track items expiring within the week</p>
                  </div>
                </div>
              </div>

              {/* Currency & Display */}
              <div className="bg-white/95 backdrop-blur-xl rounded-2xl p-6 shadow-xl">
                <h3 className="text-xl font-bold mb-4 text-gray-800">💱 Currency & Display</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Currency</label>
                    <select
                      value={settings.currency}
                      onChange={(e) => setSettings({ ...settings, currency: e.target.value })}
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none"
                    >
                      <option value="USD">$ USD</option>
                      <option value="EUR">€ EUR</option>
                      <option value="GBP">£ GBP</option>
                      <option value="JPY">¥ JPY</option>
                      <option value="INR">₹ INR</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Data Management */}
              <div className="bg-white/95 backdrop-blur-xl rounded-2xl p-6 shadow-xl md:col-span-2">
                <h3 className="text-xl font-bold mb-4 text-gray-800">📊 Data Management</h3>
                <div className="flex flex-wrap gap-4">
                  <button
                    onClick={exportData}
                    className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-xl hover:shadow-xl transition-all flex items-center gap-2"
                  >
                    <Download size={20} />
                    Export Data
                  </button>
                  <button
                    onClick={clearAllData}
                    className="px-6 py-3 bg-gradient-to-r from-red-500 to-pink-500 text-white font-semibold rounded-xl hover:shadow-xl transition-all flex items-center gap-2"
                  >
                    <Trash2 size={20} />
                    Clear All Data
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideIn {
          from { transform: translateX(400px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
        .animate-slideIn {
          animation: slideIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}