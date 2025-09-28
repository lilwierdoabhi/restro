import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Star, Clock, Utensils } from 'lucide-react';
import { Navigation } from './Navigation';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface MenuPageProps {
  onNavigate: (page: string) => void;
}

export function MenuPage({ onNavigate }: MenuPageProps) {
  const [activeCategory, setActiveCategory] = useState('appetizers');

  const categories = [
    { id: 'appetizers', name: 'Appetizers', icon: '🥗' },
    { id: 'soups', name: 'Soups', icon: '🍲' },
    { id: 'mains', name: 'Main Courses', icon: '🥩' },
    { id: 'pasta', name: 'Pasta & Pizza', icon: '🍝' },
    { id: 'desserts', name: 'Desserts', icon: '🍰' },
    { id: 'beverages', name: 'Beverages', icon: '🥤' }
  ];

  const menuItems = {
    appetizers: [
      {
        name: 'Caesar Salad',
        description: 'Crispy romaine lettuce, parmesan cheese, croutons, and our signature caesar dressing',
        price: '$12.00',
        rating: 4.8,
        prepTime: '10 min',
        image: 'https://images.unsplash.com/photo-1739436776460-35f309e3f887?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYWVzYXIlMjBzYWxhZCUyMGZyZXNofGVufDF8fHx8MTc1ODk4MjYzMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        isPopular: true,
        isVegetarian: true
      },
      {
        name: 'Fresh Garden Salad',
        description: 'Mixed greens, cherry tomatoes, cucumber, and balsamic vinaigrette',
        price: '$10.00',
        rating: 4.6,
        prepTime: '8 min',
        image: 'https://images.unsplash.com/photo-1620019989479-d52fcedd99fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHNhbGFkJTIwYm93bHxlbnwxfHx8fDE3NTkwMDYyMjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        isVegetarian: true,
        isVegan: true
      }
    ],
    soups: [
      {
        name: 'Tomato Basil Soup',
        description: 'Rich tomato soup with fresh basil, served with garlic bread',
        price: '$8.00',
        rating: 4.7,
        prepTime: '12 min',
        image: 'https://images.unsplash.com/photo-1692776407523-8f3c4678ad36?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0b21hdG8lMjBzb3VwJTIwYm93bHxlbnwxfHx8fDE3NTg5NzM3MTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        isVegetarian: true
      }
    ],
    mains: [
      {
        name: 'Grilled Ribeye Steak',
        description: 'Premium ribeye steak grilled to perfection, served with roasted vegetables and mashed potatoes',
        price: '$45.00',
        rating: 4.9,
        prepTime: '25 min',
        image: 'https://images.unsplash.com/photo-1744116432674-e6ff2b6d9544?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmlsbGVkJTIwc3RlYWslMjBwbGF0ZXxlbnwxfHx8fDE3NTkwOTM3OTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        isPopular: true,
        isChef: true
      },
      {
        name: 'Grilled Chicken Breast',
        description: 'Herb-marinated chicken breast with quinoa and seasonal vegetables',
        price: '$28.00',
        rating: 4.6,
        prepTime: '20 min',
        image: 'https://images.unsplash.com/photo-1753775290395-09e3cb0b6f70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlja2VuJTIwYnJlYXN0JTIwZ3JpbGxlZHxlbnwxfHx8fDE3NTkwOTM5ODJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        isHealthy: true
      },
      {
        name: 'Seafood Platter',
        description: 'Fresh salmon, prawns, and scallops with lemon butter sauce',
        price: '$42.00',
        rating: 4.8,
        prepTime: '30 min',
        image: 'https://images.unsplash.com/photo-1519351635902-7c60d09cb2ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWFmb29kJTIwcGxhdHRlcnxlbnwxfHx8fDE3NTkwOTM4MDF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        isPopular: true
      }
    ],
    pasta: [
      {
        name: 'Truffle Pasta',
        description: 'House-made pasta with black truffle cream sauce and parmesan',
        price: '$32.00',
        rating: 4.9,
        prepTime: '18 min',
        image: 'https://images.unsplash.com/photo-1667473775795-41f69ae72c44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3VybWV0JTIwcGFzdGElMjBkaXNofGVufDF8fHx8MTc1OTA0MTQzOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        isChef: true,
        isVegetarian: true
      },
      {
        name: 'Margherita Pizza',
        description: 'Wood-fired pizza with fresh mozzarella, tomatoes, and basil',
        price: '$22.00',
        rating: 4.7,
        prepTime: '15 min',
        image: 'https://images.unsplash.com/photo-1702716059239-385baacdabdc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaXp6YSUyMG1hcmdoZXJpdGElMjBzbGljZXxlbnwxfHx8fDE3NTkwOTM5ODV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        isVegetarian: true
      }
    ],
    desserts: [
      {
        name: 'Chocolate Delight',
        description: 'Rich chocolate cake with raspberry coulis and vanilla ice cream',
        price: '$15.00',
        rating: 4.8,
        prepTime: '5 min',
        image: 'https://images.unsplash.com/photo-1650147880857-95b822f65ff9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNzZXJ0JTIwY2FrZSUyMHNsaWNlfGVufDF8fHx8MTc1OTA5MzgwNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        isPopular: true
      }
    ],
    beverages: [
      {
        name: 'Signature Cocktails',
        description: 'House-crafted cocktails with premium spirits',
        price: '$12.00',
        rating: 4.6,
        prepTime: '5 min',
        image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400&h=300&fit=crop',
        isPopular: true
      },
      {
        name: 'Fresh Juices',
        description: 'Freshly squeezed seasonal fruit juices',
        price: '$6.00',
        rating: 4.5,
        prepTime: '3 min',
        image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&h=300&fit=crop',
        isHealthy: true
      }
    ]
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation currentPage="menu" onNavigate={onNavigate} />

      {/* Hero Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl font-bold text-gray-900 mb-6">Our Menu</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Explore our carefully curated menu featuring fresh, locally sourced ingredients 
              and expertly crafted dishes for every taste.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="py-8 px-4 bg-white border-b border-gray-200 sticky top-16 z-30">
        <div className="max-w-7xl mx-auto">
          <div className="flex overflow-x-auto space-x-4 pb-2">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={activeCategory === category.id ? "default" : "ghost"}
                className={`flex-shrink-0 ${
                  activeCategory === category.id
                    ? 'bg-gradient-to-r from-orange-400 to-red-500 text-white'
                    : 'text-gray-600 hover:text-orange-500'
                }`}
                onClick={() => setActiveCategory(category.id)}
              >
                <span className="mr-2">{category.icon}</span>
                {category.name}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Items */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-8 capitalize">
              {categories.find(cat => cat.id === activeCategory)?.name}
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {menuItems[activeCategory as keyof typeof menuItems]?.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300 h-full">
                    <div className="relative">
                      <ImageWithFallback
                        src={item.image}
                        alt={item.name}
                        className="w-full h-48 object-cover"
                      />
                      <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                        {item.isPopular && (
                          <Badge className="bg-red-500 text-white">
                            🔥 Popular
                          </Badge>
                        )}
                        {item.isChef && (
                          <Badge className="bg-purple-500 text-white">
                            👨‍🍳 Chef's Special
                          </Badge>
                        )}
                        {item.isVegetarian && (
                          <Badge className="bg-green-500 text-white">
                            🌱 Vegetarian
                          </Badge>
                        )}
                        {item.isVegan && (
                          <Badge className="bg-green-600 text-white">
                            🌿 Vegan
                          </Badge>
                        )}
                        {item.isHealthy && (
                          <Badge className="bg-blue-500 text-white">
                            💚 Healthy
                          </Badge>
                        )}
                      </div>
                      
                      <div className="absolute top-4 right-4 bg-white rounded-full px-2 py-1 flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">{item.rating}</span>
                      </div>
                    </div>
                    
                    <CardContent className="p-6 flex-1 flex flex-col">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-xl font-semibold text-gray-900">{item.name}</h3>
                        <span className="text-xl font-bold text-orange-500">{item.price}</span>
                      </div>
                      
                      <p className="text-gray-600 text-sm mb-4 flex-1">{item.description}</p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-gray-500 text-sm">
                          <Clock className="w-4 h-4 mr-1" />
                          {item.prepTime}
                        </div>
                        
                        <Button 
                          size="sm" 
                          className="bg-gradient-to-r from-orange-400 to-red-500 hover:from-orange-500 hover:to-red-600 text-white"
                        >
                          Add to Cart
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Special Offers */}
      <section className="py-20 px-4 bg-gradient-to-r from-orange-400 to-red-500">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold text-white mb-4">
              Special Dinner Menu
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Book our exclusive 3-course dinner menu with wine pairing for a memorable evening
            </p>
            <Button 
              size="lg" 
              className="bg-white text-orange-500 hover:bg-gray-100 px-8"
              onClick={() => onNavigate('contact')}
            >
              Make Reservation
            </Button>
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