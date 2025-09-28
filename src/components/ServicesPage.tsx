import React from 'react';
import { motion } from 'motion/react';
import { Utensils, Truck, Users, ChefHat, Calendar, Gift } from 'lucide-react';
import { Navigation } from './Navigation';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ServicesPageProps {
  onNavigate: (page: string) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const services = [
    {
      icon: Utensils,
      title: 'Dine In Experience',
      description: 'Enjoy our elegant dining room with exceptional service and ambiance. Perfect for romantic dinners, business meetings, or family celebrations.',
      features: ['Premium seating', 'Live music weekends', 'Wine sommelier', 'Personalized service'],
      image: 'https://images.unsplash.com/photo-1728891715962-ffee8c61e38e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXN0YXVyYW50JTIwaW50ZXJpb3IlMjBlbGVnYW50fGVufDF8fHx8MTc1OTA0Mzc4N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      icon: Truck,
      title: 'Delivery & Takeaway',
      description: 'Enjoy our signature dishes from the comfort of your home. Fast, reliable delivery service available throughout the city.',
      features: ['30-min delivery', 'Hot food guarantee', 'Online ordering', 'Contactless delivery'],
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop'
    },
    {
      icon: Users,
      title: 'Private Events',
      description: 'Host your special occasions in our private dining areas. Customized menus and dedicated service for memorable celebrations.',
      features: ['Private dining rooms', 'Custom menus', 'Event planning', 'AV equipment'],
      image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=600&h=400&fit=crop'
    },
    {
      icon: ChefHat,
      title: 'Catering Services',
      description: 'Professional catering for corporate events, weddings, and parties. Our chefs bring restaurant-quality food to your venue.',
      features: ['On-site cooking', 'Full-service catering', 'Custom packages', 'Professional staff'],
      image: 'https://images.unsplash.com/photo-1555244162-803834f70033?w=600&h=400&fit=crop'
    },
    {
      icon: Calendar,
      title: 'Cooking Classes',
      description: 'Learn from our expert chefs in hands-on cooking classes. Perfect for team building or personal skill development.',
      features: ['Expert instruction', 'Small class sizes', 'Take-home recipes', 'Group discounts'],
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=400&fit=crop'
    },
    {
      icon: Gift,
      title: 'Gift Cards',
      description: 'Give the gift of exceptional dining. Perfect for any occasion, our gift cards never expire and can be used for any service.',
      features: ['Digital delivery', 'Custom amounts', 'No expiration', 'Easy redemption'],
      image: 'https://images.unsplash.com/photo-1549887534-1541e9326642?w=600&h=400&fit=crop'
    }
  ];

  const packages = [
    {
      name: 'Business Lunch',
      price: '$35/person',
      description: 'Perfect for corporate meetings and business lunches',
      features: ['3-course meal', 'Coffee/tea included', 'Private seating', '90-minute booking']
    },
    {
      name: 'Date Night',
      price: '$85/couple',
      description: 'Romantic dinner package for two with wine pairing',
      features: ['5-course tasting menu', 'Wine pairing', 'Candlelit table', 'Complimentary dessert']
    },
    {
      name: 'Family Celebration',
      price: '$45/person',
      description: 'Special occasions with family and friends',
      features: ['Custom menu', 'Group seating', 'Birthday cake option', 'Kids menu available']
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation currentPage="services" onNavigate={onNavigate} />

      {/* Hero Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl font-bold text-gray-900 mb-6">Our Services</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              From intimate dining experiences to large celebrations, we offer comprehensive services 
              to make every occasion memorable and delicious.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300 h-full">
                  <div className="relative">
                    <ImageWithFallback
                      src={service.image}
                      alt={service.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-4 left-4 w-12 h-12 bg-gradient-to-r from-orange-400 to-red-500 rounded-full flex items-center justify-center">
                      <service.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  
                  <CardContent className="p-6 flex-1 flex flex-col">
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                    <p className="text-gray-600 mb-4 flex-1">{service.description}</p>
                    
                    <ul className="space-y-2 mb-6">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm text-gray-600">
                          <div className="w-2 h-2 bg-orange-400 rounded-full mr-3"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                    
                    <Button 
                      className="w-full bg-gradient-to-r from-orange-400 to-red-500 hover:from-orange-500 hover:to-red-600 text-white"
                      onClick={() => onNavigate('contact')}
                    >
                      Learn More
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Special Packages */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Special Packages</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose from our carefully curated packages designed for different occasions
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-8 text-center h-full hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-0">
                    <h3 className="text-2xl font-semibold text-gray-900 mb-2">{pkg.name}</h3>
                    <div className="text-3xl font-bold text-orange-500 mb-4">{pkg.price}</div>
                    <p className="text-gray-600 mb-6">{pkg.description}</p>
                    
                    <ul className="space-y-3 mb-8">
                      {pkg.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center justify-center text-sm text-gray-600">
                          <div className="w-2 h-2 bg-orange-400 rounded-full mr-3"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                    
                    <Button 
                      className="w-full bg-gradient-to-r from-orange-400 to-red-500 hover:from-orange-500 hover:to-red-600 text-white"
                      onClick={() => onNavigate('contact')}
                    >
                      Book Now
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Simple steps to enjoy our services
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '1', title: 'Choose Service', description: 'Select the service that best fits your needs' },
              { step: '2', title: 'Make Booking', description: 'Contact us or book online with your preferred date and time' },
              { step: '3', title: 'Customize', description: 'Work with our team to customize your experience' },
              { step: '4', title: 'Enjoy', description: 'Relax and enjoy our exceptional service and cuisine' }
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-orange-400 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-xl font-bold">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-orange-400 to-red-500">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold text-white mb-4">
              Ready to Experience Our Services?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Contact us today to discuss your requirements and let us create something special for you
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-white text-orange-500 hover:bg-gray-100 px-8"
                onClick={() => onNavigate('contact')}
              >
                Contact Us
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-white text-white hover:bg-white/10 px-8"
                onClick={() => onNavigate('menu')}
              >
                View Menu
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-8 h-8 bg-gradient-to-r from-orange-400 to-red-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm">🍽️</span>
                </div>
                <span className="text-xl font-bold">Tastevine</span>
              </div>
              <p className="text-gray-400 leading-relaxed">
                Experience culinary excellence with our carefully crafted dishes made from the finest ingredients.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><button onClick={() => onNavigate('home')} className="hover:text-white transition-colors">Home</button></li>
                <li><button onClick={() => onNavigate('about')} className="hover:text-white transition-colors">About</button></li>
                <li><button onClick={() => onNavigate('menu')} className="hover:text-white transition-colors">Menu</button></li>
                <li><button onClick={() => onNavigate('services')} className="hover:text-white transition-colors">Services</button></li>
                <li><button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors">Contact</button></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Dine In</li>
                <li>Take Away</li>
                <li>Delivery</li>
                <li>Catering</li>
                <li>Private Events</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Contact Info</h4>
              <ul className="space-y-2 text-gray-400">
                <li>123 Food Street, City</li>
                <li>Phone: (555) 123-4567</li>
                <li>Email: info@tastevine.com</li>
                <li>Hours: 11 AM - 11 PM</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Tastevine Restaurant. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}