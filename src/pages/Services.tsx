import React from 'react';
import { motion } from 'framer-motion';
import { Palette, Shirt, Scissors, Printer, Award, Clock } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      icon: Printer,
      title: 'Screen Printing',
      description: 'High-quality screen printing for vibrant, long-lasting designs on various fabrics.',
      features: ['Bulk orders', 'Multiple colors', 'Durable prints', 'Cost-effective'],
      price: 'From KSh 300'
    },
    {
      icon: Shirt,
      title: 'Embroidery',
      description: 'Professional embroidery services for a premium, textured finish on your garments.',
      features: ['Logo embroidery', 'Text embroidery', 'Premium finish', 'Professional look'],
      price: 'From KSh 500'
    },
    {
      icon: Palette,
      title: 'Heat Transfer',
      description: 'Digital heat transfer for detailed designs and small quantity orders.',
      features: ['Full color', 'Photo quality', 'Quick turnaround', 'Small quantities'],
      price: 'From KSh 400'
    },
    {
      icon: Scissors,
      title: 'Vinyl Cutting',
      description: 'Precision vinyl cutting for clean, professional lettering and simple graphics.',
      features: ['Crisp lines', 'Solid colors', 'Durable vinyl', 'Perfect for text'],
      price: 'From KSh 250'
    },
    {
      icon: Award,
      title: 'Sublimation',
      description: 'Sublimation printing for full-color, all-over designs on polyester garments.',
      features: ['Full coverage', 'Vibrant colors', 'No texture', 'Polyester only'],
      price: 'From KSh 600'
    },
    {
      icon: Clock,
      title: 'Rush Orders',
      description: 'Express service for urgent orders with guaranteed delivery within 24-48 hours.',
      features: ['24-48 hour delivery', 'Priority processing', 'Quality guaranteed', 'Express pricing'],
      price: '50% surcharge'
    }
  ];

  const processSteps = [
    {
      step: '01',
      title: 'Consultation',
      description: 'Discuss your requirements, design preferences, and get expert recommendations.'
    },
    {
      step: '02',
      title: 'Design & Quote',
      description: 'Receive detailed quote and design mockup for your approval before production.'
    },
    {
      step: '03',
      title: 'Production',
      description: 'Your order goes into production using the best techniques for your project.'
    },
    {
      step: '04',
      title: 'Quality Check',
      description: 'Every item is inspected to ensure it meets our high quality standards.'
    },
    {
      step: '05',
      title: 'Delivery',
      description: 'Fast and secure delivery to your location or pickup from our facility.'
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-black to-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Our <span className="text-primary-500">Services</span>
            </h1>
            <p className="text-xl max-w-3xl mx-auto text-gray-300">
              Professional printing and embroidery services to bring your designs to life
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Complete Printing Solutions
            </h2>
            <p className="text-xl text-gray-600">
              Choose from our range of professional printing and customization services
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
              >
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mb-4">
                  <service.icon className="w-8 h-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                
                <div className="mb-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Features:</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center">
                        <div className="w-1.5 h-1.5 bg-primary-600 rounded-full mr-2"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-primary-600">{service.price}</span>
                  <button className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800 transition-colors text-sm">
                    Learn More
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Process
            </h2>
            <p className="text-xl text-gray-600">
              From concept to completion, we ensure a smooth experience
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-lg">{step.step}</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-600 text-sm">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Transparent Pricing
            </h2>
            <p className="text-xl text-gray-600">
              No hidden costs, just honest pricing for quality work
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-white border border-gray-200 rounded-lg p-8 text-center"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4">Small Orders</h3>
              <p className="text-gray-600 mb-6">Perfect for personal projects or small businesses</p>
              <div className="text-3xl font-bold text-primary-600 mb-4">1-50 pieces</div>
              <ul className="text-left text-gray-600 space-y-2 mb-6">
                <li>• Free design consultation</li>
                <li>• Digital mockup included</li>
                <li>• 5-7 day turnaround</li>
                <li>• Quality guarantee</li>
              </ul>
              <button className="w-full bg-primary-600 text-white py-3 rounded hover:bg-primary-700 transition-colors">
                Get Quote
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="bg-primary-600 text-white rounded-lg p-8 text-center transform scale-105"
            >
              <h3 className="text-xl font-bold mb-4">Medium Orders</h3>
              <p className="text-gray-200 mb-6">Great for events, teams, and growing businesses</p>
              <div className="text-3xl font-bold mb-4">51-200 pieces</div>
              <ul className="text-left text-gray-200 space-y-2 mb-6">
                <li>• Volume discounts apply</li>
                <li>• Rush order available</li>
                <li>• Free delivery in Nairobi</li>
                <li>• Dedicated account manager</li>
              </ul>
              <button className="w-full bg-white text-primary-600 py-3 rounded hover:bg-gray-100 transition-colors font-semibold">
                Get Quote
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="bg-white border border-gray-200 rounded-lg p-8 text-center"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4">Bulk Orders</h3>
              <p className="text-gray-600 mb-6">Enterprise solutions for large organizations</p>
              <div className="text-3xl font-bold text-primary-600 mb-4">200+ pieces</div>
              <ul className="text-left text-gray-600 space-y-2 mb-6">
                <li>• Maximum volume discounts</li>
                <li>• Custom packaging options</li>
                <li>• Extended payment terms</li>
                <li>• Priority production slot</li>
              </ul>
              <button className="w-full bg-primary-600 text-white py-3 rounded hover:bg-primary-700 transition-colors">
                Get Quote
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto text-gray-300">
              Contact us today for a free consultation and quote. Our team is ready to help bring your vision to life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-md font-semibold text-lg transition-colors">
                Get Free Quote
              </button>
              <button className="border-2 border-white text-white hover:bg-white hover:text-black px-8 py-3 rounded-md font-semibold text-lg transition-colors">
                Call Us Now
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;
