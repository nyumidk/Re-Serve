import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Card from '../components/Card';
import Button from '../components/Button';
import { useNavigate } from 'react-router-dom';
import { createListing } from '../services/firestoreService';
import { useAuth } from '../hooks/useAuth';

const DonatePage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '', // Changed from 'name' to 'title'
    quantity: '',
    unit: 'kg (Kilograms)',
    category: 'Bakery',
    expiry: '',
    address: '',
    instructions: ''
  });

  const handleCategorySelect = (cat) => {
    setFormData({ ...formData, category: cat });
  };

  const handleUseCurrentLocation = () => {
    setFormData({ ...formData, address: '123 Tech Lane, San Francisco, CA 94105' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    const listingData = {
      ...formData,
      donorId: user?.uid,
      donorName: user?.displayName || 'Anonymous Donor',
      status: 'available',
      // No real image upload as per user request, using a category icon or placeholder instead
      image: '', 
      distance: (Math.random() * 5).toFixed(1)
    };

    const { id, error } = await createListing(listingData);
    
    setLoading(false);
    if (error) {
      alert('Error saving donation: ' + error);
    } else {
      alert('Donation confirmed! Thank you for your contribution.');
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-reserve-cream">
      <Navbar />
      
      <main className="flex-grow max-w-4xl mx-auto px-4 py-12 md:py-20 w-full relative">
        
        {/* Header */}
        <div className="mb-10 text-center md:text-left relative">
          <p className="text-xs font-bold tracking-[0.2em] text-reserve-orange mb-3 uppercase">Donor Flow</p>
          <h1 className="text-4xl md:text-5xl font-serif text-reserve-dark mb-4">Share Your Harvest</h1>
          <p className="text-reserve-gray text-lg max-w-2xl leading-relaxed">
            Turn surplus into sustenance. Every donation helps bridge the gap in our community's nutritional ecosystem.
          </p>
        </div>

        {/* Form Container */}
        <Card className="p-6 md:p-12 mb-12 shadow-lg border-0 bg-white">
          <form className="space-y-12" onSubmit={handleSubmit}>
            
            {/* Section 1 */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <span className="w-6 h-6 rounded-full bg-reserve-green text-white flex items-center justify-center text-xs font-bold">1</span>
                <h3 className="text-xl font-bold text-reserve-dark">Item Essentials</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-xs font-bold text-reserve-gray tracking-wider uppercase mb-2">Food Item Name</label>
                  <input 
                    type="text" 
                    placeholder="e.g., Artisan Sourdough Bread" 
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-reserve-dark focus:ring-2 focus:ring-reserve-green focus:border-transparent outline-none transition-all"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                  />
                </div>
                <div className="flex gap-4">
                  <div className="flex-1">
                    <label className="block text-xs font-bold text-reserve-gray tracking-wider uppercase mb-2">Quantity</label>
                    <input 
                      type="number" 
                      placeholder="0" 
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-reserve-dark focus:ring-2 focus:ring-reserve-green focus:border-transparent outline-none transition-all"
                      value={formData.quantity}
                      onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                      required
                    />
                  </div>
                  <div className="flex-1">
                    <label className="block text-xs font-bold text-reserve-gray tracking-wider uppercase mb-2 opacity-0">Unit</label>
                    <select 
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-reserve-dark focus:ring-2 focus:ring-reserve-green focus:border-transparent outline-none transition-all appearance-none cursor-pointer"
                      value={formData.unit}
                      onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                    >
                      <option>kg (Kilograms)</option>
                      <option>lbs (Pounds)</option>
                      <option>Units</option>
                      <option>Boxes</option>
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-reserve-gray tracking-wider uppercase mb-3">Category Selection</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {['Bakery', 'Veggies', 'Prepared', 'Grains'].map(cat => (
                    <button 
                      type="button" 
                      key={cat} 
                      onClick={() => handleCategorySelect(cat)}
                      className={`flex flex-col items-center justify-center p-4 rounded-xl border transition-all ${
                        formData.category === cat 
                        ? 'bg-reserve-green/10 border-reserve-green shadow-sm' 
                        : 'border-gray-200 bg-white hover:bg-reserve-green/5 hover:border-reserve-green'
                      }`}
                    >
                      <span className="text-2xl mb-2">{cat === 'Bakery' ? '🥐' : cat === 'Veggies' ? '🥬' : cat === 'Prepared' ? '🍲' : '🌾'}</span>
                      <span className={`text-sm font-bold ${formData.category === cat ? 'text-reserve-green' : 'text-reserve-dark'}`}>{cat}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <hr className="border-gray-100" />

            {/* Section 2 */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <span className="w-6 h-6 rounded-full bg-reserve-green text-white flex items-center justify-center text-xs font-bold">2</span>
                <h3 className="text-xl font-bold text-reserve-dark">Logistics & Safety</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div>
                  <label className="block text-xs font-bold text-reserve-gray tracking-wider uppercase mb-2">Fresh Until</label>
                  <input 
                    type="datetime-local" 
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-reserve-dark focus:ring-2 focus:ring-reserve-green focus:border-transparent outline-none transition-all"
                    value={formData.expiry}
                    onChange={(e) => setFormData({ ...formData, expiry: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-reserve-gray tracking-wider uppercase mb-2">Pickup Address</label>
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      placeholder="Street, City, Zip" 
                      className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-reserve-dark focus:ring-2 focus:ring-reserve-green focus:border-transparent outline-none transition-all"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      required
                    />
                    <Button 
                      variant="primary" 
                      type="button" 
                      size="sm" 
                      className="px-4 whitespace-nowrap bg-reserve-green text-white rounded-xl flex items-center gap-1"
                      onClick={handleUseCurrentLocation}
                    >
                       <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                       USE CURRENT
                    </Button>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-reserve-gray tracking-wider uppercase mb-2">Special Instructions (Optional)</label>
                <textarea 
                  rows="3" 
                  placeholder="e.g., Please buzz apartment 4B, or leave in the designated cooler box at the gate." 
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-reserve-dark focus:ring-2 focus:ring-reserve-green focus:border-transparent outline-none transition-all resize-none"
                  value={formData.instructions}
                  onChange={(e) => setFormData({ ...formData, instructions: e.target.value })}
                ></textarea>
              </div>
            </div>

            <div className="flex flex-col items-center pt-6">
              <Button 
                variant="primary" 
                size="lg" 
                className="w-full md:w-auto md:px-16" 
                type="submit"
                disabled={loading}
                icon={() => loading ? (
                  <div className="h-5 w-5 mr-2 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                ) : (
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                )}
              >
                {loading ? 'Confirming...' : 'Confirm Donation'}
              </Button>
            </div>
          </form>
        </Card>
      </main>
    </div>
  );
};

export default DonatePage;
