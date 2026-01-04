import { useState } from 'react';
import { motion } from 'framer-motion';
import { materials } from '../data/materials';

/**
 * SchedulePickup Page Component
 * 
 * A form page where users can schedule a pickup for their recyclable waste.
 * 
 * Form Fields:
 * - Name (text input)
 * - Address (textarea)
 * - Phone number (text input)
 * - Material type (dropdown from materials data)
 * - Quantity in kg (number input)
 * - Preferred pickup time (datetime-local input)
 * 
 * On submit: Shows success message (in real app, would send to backend)
 */

const SchedulePickup = () => {
  // Form state management
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    phone: '',
    materialType: '',
    quantity: '',
    preferredTime: ''
  });

  // Success message state
  const [submitted, setSubmitted] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // In a real app, this would send data to a backend API
    console.log('Pickup Scheduled:', formData);
    
    // Show success message
    setSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({
        name: '',
        address: '',
        phone: '',
        materialType: '',
        quantity: '',
        preferredTime: ''
      });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary-50 to-white py-12 px-4">
      <div className="max-w-3xl mx-auto">
        
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            📦 Schedule a Pickup
          </h1>
          <p className="text-lg text-gray-600">
            Fill in the details below and we'll connect you with a nearby kabariwala
          </p>
        </motion.div>

        {/* Success Message */}
        {submitted && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg text-center"
          >
            <p className="font-semibold text-lg">✅ Pickup Scheduled Successfully!</p>
            <p className="text-sm mt-1">A kabariwala will contact you soon.</p>
          </motion.div>
        )}

        {/* Pickup Form */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl shadow-xl p-8 space-y-6"
        >
          
          {/* Name Field */}
          <div>
            <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
              Full Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition"
            />
          </div>

          {/* Address Field */}
          <div>
            <label htmlFor="address" className="block text-sm font-semibold text-gray-700 mb-2">
              Pickup Address *
            </label>
            <textarea
              id="address"
              name="address"
              required
              value={formData.address}
              onChange={handleChange}
              placeholder="Enter complete address with pincode"
              rows="3"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition resize-none"
            />
          </div>

          {/* Phone Number Field */}
          <div>
            <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
              Phone Number *
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              required
              value={formData.phone}
              onChange={handleChange}
              placeholder="+91 98765 43210"
              pattern="[+]?[0-9\s]+"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition"
            />
          </div>

          {/* Material Type Dropdown */}
          <div>
            <label htmlFor="materialType" className="block text-sm font-semibold text-gray-700 mb-2">
              Material Type *
            </label>
            <select
              id="materialType"
              name="materialType"
              required
              value={formData.materialType}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition bg-white"
            >
              <option value="">Select material type</option>
              {materials.map(material => (
                <option key={material.id} value={material.name}>
                  {material.icon} {material.name} - ₹{material.price}/{material.unit}
                </option>
              ))}
            </select>
          </div>

          {/* Quantity Field */}
          <div>
            <label htmlFor="quantity" className="block text-sm font-semibold text-gray-700 mb-2">
              Quantity (in kg) *
            </label>
            <input
              type="number"
              id="quantity"
              name="quantity"
              required
              min="1"
              step="0.5"
              value={formData.quantity}
              onChange={handleChange}
              placeholder="Enter quantity in kilograms"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition"
            />
          </div>

          {/* Preferred Time Field */}
          <div>
            <label htmlFor="preferredTime" className="block text-sm font-semibold text-gray-700 mb-2">
              Preferred Pickup Time *
            </label>
            <input
              type="datetime-local"
              id="preferredTime"
              name="preferredTime"
              required
              value={formData.preferredTime}
              onChange={handleChange}
              min={new Date().toISOString().slice(0, 16)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition"
            />
          </div>

          {/* Estimated Price Display */}
          {formData.materialType && formData.quantity && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="bg-primary-50 border border-primary-200 rounded-lg p-4"
            >
              <p className="text-sm text-gray-700 mb-1">Estimated Amount:</p>
              <p className="text-3xl font-bold text-primary-600">
                ₹{(materials.find(m => m.name === formData.materialType)?.price * formData.quantity).toFixed(2)}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                * Final amount may vary based on quality and actual weight
              </p>
            </motion.div>
          )}

          {/* Submit Button */}
          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-primary-600 text-white py-4 rounded-lg font-bold text-lg hover:bg-primary-700 transition-colors shadow-lg"
          >
            Schedule Pickup
          </motion.button>

          {/* Help Text */}
          <p className="text-sm text-gray-500 text-center">
            Need help? Call us at <span className="font-semibold text-primary-600">1800-123-4567</span>
          </p>
        </motion.form>
      </div>
    </div>
  );
};

export default SchedulePickup;
