import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import MaterialCard from '../components/MaterialCard';
import { materials } from '../data/materials';

/**
 * Home Page Component
 * 
 * The landing page that explains:
 * 1. The Problem: Waste management challenges in India
 * 2. The Solution: How Eco Setu connects households with kabariwala
 * 3. The Impact: Environmental and social benefits
 * 4. Fair Prices: Display of recyclable materials with pricing
 */

const Home = () => {
  // Animation variants for staggered children
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Welcome to <span className="text-primary-600">Eco Setu</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8">
            Connecting households with local kabariwala for a cleaner, greener India 🌱
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/schedule">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors shadow-lg"
              >
                Schedule Pickup
              </motion.button>
            </Link>
            <Link to="/dashboard">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-white text-primary-600 border-2 border-primary-600 rounded-lg font-semibold hover:bg-primary-50 transition-colors"
              >
                View Dashboard
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* The Problem Section */}
      <section className="py-16 px-4 bg-white">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          <motion.h2 
            variants={itemVariants}
            className="text-4xl font-bold text-center mb-12 text-gray-900"
          >
            😟 The Problem
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-8">
            <motion.div variants={itemVariants} className="text-center p-6">
              <div className="text-5xl mb-4">🗑️</div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Waste Accumulation</h3>
              <p className="text-gray-600">
                Households struggle to dispose of recyclable waste properly, leading to accumulation and pollution.
              </p>
            </motion.div>
            <motion.div variants={itemVariants} className="text-center p-6">
              <div className="text-5xl mb-4">🤷</div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Lack of Transparency</h3>
              <p className="text-gray-600">
                Unfair pricing and difficulty finding reliable scrap collectors create frustration.
              </p>
            </motion.div>
            <motion.div variants={itemVariants} className="text-center p-6">
              <div className="text-5xl mb-4">⏰</div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">Time Consuming</h3>
              <p className="text-gray-600">
                Finding and coordinating with kabariwala is inconvenient and unpredictable.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* The Solution Section */}
      <section className="py-16 px-4 bg-primary-50">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          <motion.h2 
            variants={itemVariants}
            className="text-4xl font-bold text-center mb-12 text-gray-900"
          >
            ✅ Our Solution
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div variants={itemVariants}>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">
                A Digital Bridge for Recycling
              </h3>
              <p className="text-gray-700 mb-4 leading-relaxed">
                Eco Setu is a platform that makes recycling easy, transparent, and efficient by connecting households directly with nearby scrap collectors (kabariwala).
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <span className="text-2xl">📱</span>
                  <span className="text-gray-700">Simple online scheduling - book pickups in minutes</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-2xl">💰</span>
                  <span className="text-gray-700">Fair, transparent pricing - know the rates upfront</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-2xl">🚚</span>
                  <span className="text-gray-700">Doorstep pickup - convenient and hassle-free</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-2xl">🤝</span>
                  <span className="text-gray-700">Empowering kabariwala with organized work</span>
                </li>
              </ul>
            </motion.div>
            <motion.div 
              variants={itemVariants}
              className="bg-white p-8 rounded-2xl shadow-xl"
            >
              <div className="text-center">
                <div className="text-6xl mb-4">♻️</div>
                <h4 className="text-xl font-bold mb-4 text-gray-900">How It Works</h4>
                <div className="space-y-4 text-left">
                  <div className="flex items-center gap-3">
                    <div className="bg-primary-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold">1</div>
                    <p className="text-gray-700">Check material prices</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="bg-primary-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold">2</div>
                    <p className="text-gray-700">Schedule a pickup</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="bg-primary-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold">3</div>
                    <p className="text-gray-700">Kabariwala collects at your doorstep</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="bg-primary-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold">4</div>
                    <p className="text-gray-700">Get paid fairly</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* The Impact Section */}
      <section className="py-16 px-4 bg-white">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          <motion.h2 
            variants={itemVariants}
            className="text-4xl font-bold text-center mb-12 text-gray-900"
          >
            🌍 The Impact
          </motion.h2>
          <div className="grid md:grid-cols-4 gap-6">
            <motion.div variants={itemVariants} className="bg-green-100 p-6 rounded-xl text-center">
              <div className="text-4xl mb-3">🌳</div>
              <h4 className="text-2xl font-bold text-gray-900 mb-2">Cleaner</h4>
              <p className="text-gray-700">Reduced waste in landfills and streets</p>
            </motion.div>
            <motion.div variants={itemVariants} className="bg-blue-100 p-6 rounded-xl text-center">
              <div className="text-4xl mb-3">💚</div>
              <h4 className="text-2xl font-bold text-gray-900 mb-2">Greener</h4>
              <p className="text-gray-700">Lower carbon footprint through recycling</p>
            </motion.div>
            <motion.div variants={itemVariants} className="bg-yellow-100 p-6 rounded-xl text-center">
              <div className="text-4xl mb-3">🤝</div>
              <h4 className="text-2xl font-bold text-gray-900 mb-2">Fairer</h4>
              <p className="text-gray-700">Transparent pricing for everyone</p>
            </motion.div>
            <motion.div variants={itemVariants} className="bg-purple-100 p-6 rounded-xl text-center">
              <div className="text-4xl mb-3">📈</div>
              <h4 className="text-2xl font-bold text-gray-900 mb-2">Better</h4>
              <p className="text-gray-700">Empowering local communities</p>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Fair Prices Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4 text-gray-900">💰 Fair & Transparent Prices</h2>
            <p className="text-xl text-gray-600">Know the value of your recyclables</p>
          </motion.div>
          
          {/* Materials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {materials.map((material, index) => (
              <MaterialCard key={material.id} material={material} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4 bg-primary-600">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Make a Difference?
          </h2>
          <p className="text-xl text-white mb-8 opacity-90">
            Join thousands of households making recycling easy and sustainable
          </p>
          <Link to="/schedule">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 bg-white text-primary-600 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors shadow-xl"
            >
              Schedule Your First Pickup
            </motion.button>
          </Link>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;
