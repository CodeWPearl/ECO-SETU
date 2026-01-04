import { motion } from 'framer-motion';

/**
 * MaterialCard Component
 * 
 * Displays a single recyclable material with its details.
 * Shows:
 * - Material icon/emoji
 * - Material name
 * - Category
 * - Price per kg
 * - Description
 * 
 * Props:
 * - material: Object containing material data
 * - index: Used for staggered animation delay
 */

const MaterialCard = ({ material, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      whileHover={{ scale: 1.03, y: -5 }}
      className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-shadow"
    >
      {/* Material Icon */}
      <div className={`w-16 h-16 rounded-full ${material.color} flex items-center justify-center text-3xl mb-4`}>
        {material.icon}
      </div>

      {/* Material Name and Category */}
      <h3 className="text-xl font-bold text-gray-800 mb-2">{material.name}</h3>
      <p className="text-sm text-gray-500 mb-3">{material.category}</p>

      {/* Price Display */}
      <div className="flex items-baseline gap-1 mb-3">
        <span className="text-3xl font-bold text-primary-600">₹{material.price}</span>
        <span className="text-gray-600">/{material.unit}</span>
      </div>

      {/* Description */}
      <p className="text-sm text-gray-600 leading-relaxed">
        {material.description}
      </p>
    </motion.div>
  );
};

export default MaterialCard;
