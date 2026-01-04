import { useState } from 'react';
import { motion } from 'framer-motion';
import { pickupRequests, statusColors } from '../data/pickupRequests';

/**
 * KabariwalaDashboard Page Component
 * 
 * A dashboard for scrap collectors (kabariwala) to view all pickup requests.
 * 
 * Features:
 * - Display all pickup requests in a clean card layout
 * - Filter by status (All, Pending, In Progress, Completed)
 * - Show customer details, material info, and pickup time
 * - Color-coded status badges
 * - Statistics summary at the top
 */

const KabariwalaDashboard = () => {
  // State for filtering requests by status
  const [filter, setFilter] = useState('all');

  // Filter requests based on selected status
  const filteredRequests = filter === 'all' 
    ? pickupRequests 
    : pickupRequests.filter(req => req.status === filter);

  // Calculate statistics
  const stats = {
    total: pickupRequests.length,
    pending: pickupRequests.filter(r => r.status === 'pending').length,
    inProgress: pickupRequests.filter(r => r.status === 'in-progress').length,
    completed: pickupRequests.filter(r => r.status === 'completed').length
  };

  // Filter options
  const filterOptions = [
    { value: 'all', label: 'All Requests', count: stats.total },
    { value: 'pending', label: 'Pending', count: stats.pending },
    { value: 'in-progress', label: 'In Progress', count: stats.inProgress },
    { value: 'completed', label: 'Completed', count: stats.completed }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
            🚚 Kabariwala Dashboard
          </h1>
          <p className="text-lg text-gray-600">
            Manage your pickup requests efficiently
          </p>
        </motion.div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-white p-6 rounded-xl shadow-md"
          >
            <p className="text-gray-600 text-sm mb-1">Total Requests</p>
            <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-yellow-50 p-6 rounded-xl shadow-md"
          >
            <p className="text-yellow-700 text-sm mb-1">Pending</p>
            <p className="text-3xl font-bold text-yellow-700">{stats.pending}</p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-blue-50 p-6 rounded-xl shadow-md"
          >
            <p className="text-blue-700 text-sm mb-1">In Progress</p>
            <p className="text-3xl font-bold text-blue-700">{stats.inProgress}</p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="bg-green-50 p-6 rounded-xl shadow-md"
          >
            <p className="text-green-700 text-sm mb-1">Completed</p>
            <p className="text-3xl font-bold text-green-700">{stats.completed}</p>
          </motion.div>
        </div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex flex-wrap gap-3 mb-8"
        >
          {filterOptions.map(option => (
            <button
              key={option.value}
              onClick={() => setFilter(option.value)}
              className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                filter === option.value
                  ? 'bg-primary-600 text-white shadow-lg scale-105'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {option.label} ({option.count})
            </button>
          ))}
        </motion.div>

        {/* Pickup Requests List */}
        <div className="space-y-4">
          {filteredRequests.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-white rounded-xl shadow-md p-12 text-center"
            >
              <p className="text-2xl text-gray-400">📭</p>
              <p className="text-gray-600 mt-2">No requests found</p>
            </motion.div>
          ) : (
            filteredRequests.map((request, index) => (
              <motion.div
                key={request.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.01 }}
                className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-shadow"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  
                  {/* Left Section - Customer Info */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-1">
                          {request.name}
                        </h3>
                        <p className="text-sm text-gray-500">
                          Request #{request.id} • {request.createdAt}
                        </p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[request.status]}`}>
                        {request.status.replace('-', ' ').toUpperCase()}
                      </span>
                    </div>

                    <div className="space-y-2 text-gray-700">
                      <div className="flex items-start gap-2">
                        <span className="text-lg">📍</span>
                        <p className="text-sm">{request.address}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-lg">📞</span>
                        <p className="text-sm font-medium">{request.phone}</p>
                      </div>
                    </div>
                  </div>

                  {/* Right Section - Material & Pickup Info */}
                  <div className="md:w-80 bg-gray-50 rounded-lg p-4">
                    <div className="space-y-3">
                      <div>
                        <p className="text-xs text-gray-500 mb-1">Material Type</p>
                        <p className="text-lg font-bold text-primary-600">
                          {request.materialType}
                        </p>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Quantity</p>
                          <p className="text-lg font-bold text-gray-900">
                            {request.quantity} {request.unit}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Pickup Time</p>
                          <p className="text-sm font-semibold text-gray-900">
                            {new Date(request.preferredTime).toLocaleDateString('en-IN', {
                              month: 'short',
                              day: 'numeric'
                            })}
                          </p>
                          <p className="text-xs text-gray-600">
                            {new Date(request.preferredTime).toLocaleTimeString('en-IN', {
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </p>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-2 pt-2">
                        {request.status === 'pending' && (
                          <>
                            <button className="flex-1 bg-primary-600 text-white py-2 px-4 rounded-lg text-sm font-semibold hover:bg-primary-700 transition">
                              Accept
                            </button>
                            <button className="flex-1 bg-gray-200 text-gray-700 py-2 px-4 rounded-lg text-sm font-semibold hover:bg-gray-300 transition">
                              Decline
                            </button>
                          </>
                        )}
                        {request.status === 'in-progress' && (
                          <button className="w-full bg-green-600 text-white py-2 px-4 rounded-lg text-sm font-semibold hover:bg-green-700 transition">
                            Mark as Completed
                          </button>
                        )}
                        {request.status === 'completed' && (
                          <div className="w-full text-center py-2 text-green-600 font-semibold text-sm">
                            ✓ Completed
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default KabariwalaDashboard;
