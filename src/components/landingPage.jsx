import { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  MessageCircle, 
  MapPin, 
  Scan, 
  Calendar, 
  BarChart3, 
  Clock, 
  CheckCircle, 
  Menu, 
  X,
  Heart,
  Users,
  Shield,
  Leaf,
  ShoppingBag
} from 'lucide-react';
import { Link } from 'react-router-dom';
import landingImage from '../assets/landing.png';
import impactImage from '../assets/impact.png';
import Navbar from './navbar';
// Feature Card Component
const FeatureCard = ({ icon, color, title, description, delay }) => {
  return (
    <div 
      className={`bg-white p-6 rounded-xl shadow-md transition-all duration-500 hover:shadow-lg hover:-translate-y-1`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className={`h-12 w-12 rounded-full bg-${color}-100 flex items-center justify-center text-${color}-600 mb-4`}>
        {icon}
      </div>
      <h3 className="text-xl font-semibold text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
};

// Step Card Component
const StepCard = ({ number, title, description, delay }) => {
  return (
    <div 
      className="relative bg-white p-6 rounded-xl shadow-md transition-all duration-500 hover:shadow-lg hover:-translate-y-1"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="absolute -top-4 -left-4 h-12 w-12 rounded-full bg-green-500 flex items-center justify-center text-white font-bold text-xl">
        {number}
      </div>
      <div className="pt-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </div>
    </div>
  );
};

// Impact Item Component
const ImpactItem = ({ icon, color, title, description }) => {
  return (
    <div className="flex items-start">
      <div className={`h-10 w-10 rounded-full bg-${color}-100 flex items-center justify-center text-${color}-600 mt-1`}>
        {icon}
      </div>
      <div className="ml-4">
        <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </div>
    </div>
  );
};

export default function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [isVisible, setIsVisible] = useState({
    hero: false,
    features: false,
    howItWorks: true,
    impact: false,
    testimonials: false,
    orderFood: true
  });

  // Animation trigger on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setIsVisible(prev => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
      observer.observe(section);
    });

    return () => {
      sections.forEach(section => {
        observer.unobserve(section);
      });
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial(prev => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const testimonials = [
    {
      text: "FoodShare has transformed how we manage our daily bakery surplus. Instead of throwing away bread at the end of the day, we're now feeding the community!",
      author: "Maria Johnson",
      role: "Local Bakery Owner"
    },
    {
      text: "The analytics feature revealed patterns in our donations that helped us reduce waste by 40%. We now know exactly what to donate and when it's needed most.",
      author: "David Chen",
      role: "Restaurant Manager"
    },
    {
      text: "As a food bank coordinator, the real-time donation matching has been a game-changer. We get notified immediately when someone has items we urgently need.",
      author: "Sarah Williams",
      role: "Food Bank Coordinator"
    }
  ];

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* Navigation */}
      <Navbar />
      {/* Hero Section */}
      <section id="hero" className={`pt-24 pb-16 md:pt-32 md:pb-24 px-4 transition-all duration-1000 ${isVisible.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-center md:text-left">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
                <span className="text-green-500">Reduce Food Waste.</span> 
                <br />
                Feed Communities.
              </h1>
              <p className="mt-6 text-lg text-gray-600 max-w-lg mx-auto md:mx-0">
                The smart platform connecting food donors with recipients in real-time. Make a difference with every donation.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <button className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 flex items-center justify-center">
                  Get Started <ArrowRight size={16} className="ml-2" />
                </button>
                <button className="bg-white text-green-500 border border-green-500 px-6 py-3 rounded-lg hover:bg-green-50">
                  Watch Demo
                </button>
              </div>
              <div className="mt-8 flex flex-wrap gap-6 justify-center md:justify-start">
                <div className="flex items-center">
                  <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                    <CheckCircle size={20} />
                  </div>
                  <span className="ml-2 text-sm text-gray-600">Easy to use</span>
                </div>
                <div className="flex items-center">
                  <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                    <CheckCircle size={20} />
                  </div>
                  <span className="ml-2 text-sm text-gray-600">100% Free</span>
                </div>
                <div className="flex items-center">
                  <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                    <CheckCircle size={20} />
                  </div>
                  <span className="ml-2 text-sm text-gray-600">Real-time matching</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -top-10 -left-10 w-32 h-32 bg-yellow-100 rounded-full opacity-60 animate-pulse"></div>
              <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-green-100 rounded-full opacity-60 animate-pulse delay-300"></div>
              
              <div className="relative rounded-2xl shadow-xl overflow-hidden bg-white border-8 border-white">
                <img src={landingImage} alt="FoodShare App Dashboard" className="w-full" />
                
                {/* Floating UI elements for animation */}
                <div className="absolute top-10 right-10 bg-white rounded-lg p-2 shadow-lg animate-bounce">
                  <Calendar size={24} className="text-green-500" />
                </div>
                <div className="absolute bottom-10 left-10 bg-white rounded-lg p-2 shadow-lg animate-bounce delay-700">
                  <MessageCircle size={24} className="text-blue-500" />
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Stats bar */}
        <div className="max-w-7xl mx-auto mt-16 md:mt-24">
          <div className="bg-green-50 rounded-xl shadow-sm py-8 px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <p className="text-3xl font-bold text-green-600">5,000+</p>
                <p className="text-sm text-gray-600 mt-1">Food Donations</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-green-600">500+</p>
                <p className="text-sm text-gray-600 mt-1">Organizations</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-green-600">10,000+</p>
                <p className="text-sm text-gray-600 mt-1">People Fed</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-green-600">95%</p>
                <p className="text-sm text-gray-600 mt-1">Reduced Waste</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className={`py-16 md:py-24 px-4 bg-gray-50 transition-all duration-1000 ${isVisible.features ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Powerful Features</h2>
            <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need to make food donation efficient and impactful
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<MessageCircle size={24} />}
              color="blue"
              title="Real-Time Chat"
              description="Connect directly with donors and recipients to coordinate donations seamlessly."
              delay="0"
            />
            <FeatureCard 
              icon={<MapPin size={24} />}
              color="red"
              title="Crisis Mode"
              description="Activate geo-targeted alerts during emergencies to match urgent needs with local donors."
              delay="100"
            />
            <FeatureCard 
              icon={<BarChart3 size={24} />}
              color="purple"
              title="Smart Analytics"
              description="Visual dashboards and AI predictions to optimize your donation strategy."
              delay="200"
            />
            <FeatureCard 
              icon={<Calendar size={24} />}
              color="indigo"
              title="Smart Scheduling"
              description="Set recurring donations and automate pickups for consistent contribution."
              delay="300"
            />
            <FeatureCard 
              icon={<Scan size={24} />}
              color="orange"
              title="Inventory Scanner"
              description="Scan and categorize donations automatically with our AI-powered system."
              delay="400"
            />
            <FeatureCard 
              icon={<Clock size={24} />}
              color="yellow"
              title="Expiry Management"
              description="Prioritize near-expiry items to ensure zero wastage through fast redistribution."
              delay="500"
            />
          </div>
        </div>
      </section>
      
      {/* How It Works Section */}
      <section id="how-it-works" className={`py-16 md:py-24 px-4 transition-all duration-1000 ${isVisible.howItWorks ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">How It Works</h2>
            <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
              Making food donation simple and effective in three easy steps
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <StepCard 
              number="1"
              title="Register & Scan"
              description="Sign up and use our inventory scanner to quickly catalog your available food items."
              delay="0"
            />
            <StepCard 
              number="2"
              title="Get Matched"
              description="Our system automatically matches your donations with nearby recipients who need them most."
              delay="200"
            />
            <StepCard 
              number="3"
              title="Coordinate & Donate"
              description="Use the chat feature to arrange pickup or delivery and track your positive impact."
              delay="400"
            />
          </div>
          
          {/* App Screenshot */}
          <div className="mt-16 md:mt-24 relative">
            <div className="absolute -top-10 -left-10 w-32 h-32 bg-blue-100 rounded-full opacity-60 animate-pulse"></div>
            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-green-100 rounded-full opacity-60 animate-pulse delay-300"></div>
            
            <div className="bg-white shadow-xl rounded-xl overflow-hidden border-8 border-white relative z-10">
              {/* <img src="/api/placeholder/1200/500" alt="FoodShare App Interface" className="w-full" /> */}
              
              {/* Floating Feature Highlights */}
              <div className="absolute top-1/4 left-1/4 bg-white rounded-lg p-3 shadow-lg">
                <div className="flex items-center">
                  <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                    <MapPin size={16} />
                  </div>
                  <span className="ml-2 text-sm font-medium text-gray-800">Location Matching</span>
                </div>
              </div>
              
              <div className="absolute top-1/2 right-1/4 bg-white rounded-lg p-3 shadow-lg">
                <div className="flex items-center">
                  <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                    <MessageCircle size={16} />
                  </div>
                  <span className="ml-2 text-sm font-medium text-gray-800">Real-time Chat</span>
                </div>
              </div>
              
              <div className="absolute bottom-1/4 left-1/3 bg-white rounded-lg p-3 shadow-lg">
                <div className="flex items-center">
                  <div className="h-8 w-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
                    <Scan size={16} />
                  </div>
                  <span className="ml-2 text-sm font-medium text-gray-800">Smart Scanner</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Impact Section */}
      <section id="impact" className={`py-16 md:py-24 px-4 bg-green-50 transition-all duration-1000 ${isVisible.impact ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Make a Real Impact</h2>
              <p className="mt-4 text-xl text-gray-600">
                Join our mission to reduce food waste and feed communities in need
              </p>
              
              <div className="mt-8 space-y-6">
                <ImpactItem 
                  icon={<Heart size={24} />}
                  color="red"
                  title="Feed the Hungry"
                  description="Every donation helps provide meals to those who need it most in your local community."
                />
                <ImpactItem 
                  icon={<Leaf size={24} />}
                  color="green"
                  title="Reduce Food Waste"
                  description="Americans waste 30-40% of their food supply. Help reduce this environmental burden."
                />
                <ImpactItem 
                  icon={<Users size={24} />}
                  color="blue"
                  title="Build Community"
                  description="Create meaningful connections between donors and recipients in your area."
                />
                <ImpactItem 
                  icon={<Shield size={24} />}
                  color="indigo"
                  title="Tax Benefits"
                  description="Track your donations for potential tax deductions while making a difference."
                />
              </div>
              
              <div className="mt-8">
                <button className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600">
                  Join Our Community
                </button>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-white shadow-xl rounded-xl overflow-hidden p-6">
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-gray-800">Your Impact Dashboard</h3>
                  <p className="text-gray-600">Track the difference you're making</p>
                </div>
                
                <div className="space-y-6">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-600">Total Donations</p>
                    <div className="flex items-end justify-between">
                      <p className="text-3xl font-bold text-gray-800">156</p>
                      <p className="text-green-600 text-sm">+12% this month</p>
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-600">People Fed</p>
                    <div className="flex items-end justify-between">
                      <p className="text-3xl font-bold text-gray-800">320</p>
                      <p className="text-green-600 text-sm">+24% this month</p>
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-600">Carbon Footprint Reduced</p>
                    <div className="flex items-end justify-between">
                      <p className="text-3xl font-bold text-gray-800">185kg</p>
                      <p className="text-green-600 text-sm">CO₂ equivalent</p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-6 w-full h-48 bg-gray-100 rounded-lg flex items-center justify-center">
                  <img src={impactImage} alt="Impact graph" className="max-h-full" />
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -top-6 -right-6 h-12 w-12 bg-yellow-400 rounded-full opacity-80"></div>
              <div className="absolute -bottom-6 -left-6 h-12 w-12 bg-green-400 rounded-full opacity-80"></div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Testimonials Section */}
      <section id="testimonials" className={`py-16 md:py-24 px-4 transition-all duration-1000 ${isVisible.testimonials ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">What Our Users Say</h2>
            <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
              Join thousands of satisfied donors and recipients making a difference
            </p>
          </div>
          
          <div className="relative h-64 mb-12">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className={`absolute inset-0 transition-all duration-500 flex items-center justify-center ${
                  index === activeTestimonial 
                    ? 'opacity-100 translate-x-0' 
                    : index < activeTestimonial 
                      ? 'opacity-0 -translate-x-full' 
                      : 'opacity-0 translate-x-full'
                }`}
              >
                <div className="bg-white shadow-lg rounded-xl p-8 max-w-2xl text-center">
                  <p className="text-lg text-gray-600 italic">{testimonial.text}</p>
                  <div className="mt-6">
                    <p className="font-medium text-gray-800">{testimonial.author}</p>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="flex justify-center space-x-2">
            {testimonials.map((_, index) => (
              <button 
                key={index} 
                onClick={() => setActiveTestimonial(index)}
                className={`h-3 w-3 rounded-full ${
                  index === activeTestimonial ? 'bg-green-500' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
          
          {/* Partner logos */}
          <div className="mt-16">
            <p className="text-center text-gray-500 text-sm mb-6">TRUSTED BY ORGANIZATIONS ACROSS THE COUNTRY</p>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
              <div className="h-12 w-24 bg-gray-200 rounded flex items-center justify-center">Logo</div>
              <div className="h-12 w-24 bg-gray-200 rounded flex items-center justify-center">Logo</div>
              <div className="h-12 w-24 bg-gray-200 rounded flex items-center justify-center">Logo</div>
              <div className="h-12 w-24 bg-gray-200 rounded flex items-center justify-center">Logo</div>
              <div className="h-12 w-24 bg-gray-200 rounded flex items-center justify-center">Logo</div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Order Food Section */}
      <section id="order-food" className={`py-16 md:py-24 px-4 bg-white transition-all duration-1000 ${isVisible.orderFood ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Order Fresh Food</h2>
            <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
              Browse and order from our selection of fresh, quality food items
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <div className="bg-white shadow-xl rounded-xl overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" 
                  alt="Food ordering" 
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Fresh Food Marketplace</h3>
                  <p className="text-gray-600 mb-4">
                    Browse our selection of fresh produce, bakery items, dairy products, and more. All items are sourced from local suppliers and food donors.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <div className="flex items-center">
                      <CheckCircle size={20} className="text-green-500 mr-2" />
                      <span className="text-sm text-gray-600">Fresh produce</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle size={20} className="text-green-500 mr-2" />
                      <span className="text-sm text-gray-600">Local suppliers</span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle size={20} className="text-green-500 mr-2" />
                      <span className="text-sm text-gray-600">Affordable prices</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="order-1 md:order-2">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">How to Order</h3>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 mt-1">
                    <span className="font-bold">1</span>
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-semibold text-gray-800">Create an Account</h4>
                    <p className="text-gray-600">Sign up for a free account to access our food marketplace.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 mt-1">
                    <span className="font-bold">2</span>
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-semibold text-gray-800">Browse Available Items</h4>
                    <p className="text-gray-600">Explore our selection of fresh food items from local suppliers.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 mt-1">
                    <span className="font-bold">3</span>
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-semibold text-gray-800">Add to Cart & Checkout</h4>
                    <p className="text-gray-600">Select your items, add them to your cart, and complete your order.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 mt-1">
                    <span className="font-bold">4</span>
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-semibold text-gray-800">Pick Up Your Order</h4>
                    <p className="text-gray-600">Collect your order from our designated pickup locations.</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8">
                <Link to="/order" className="inline-flex items-center bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600">
                  Start Ordering <ShoppingBag size={18} className="ml-2" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-16 md:py-24 px-4 bg-green-500">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Ready to Make a Difference?</h2>
          <p className="mt-4 text-xl text-green-50 max-w-2xl mx-auto">
            Join thousands of donors and recipients who are reducing food waste and feeding communities
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/signup" className="bg-white text-green-500 px-6 py-3 rounded-lg hover:bg-green-50">
              Sign Up as Donor
            </Link>
            <Link to="/signup" className="bg-green-600 text-white border border-white px-6 py-3 rounded-lg hover:bg-green-700">
              Sign Up as Recipient
            </Link>
            <Link to="/order" className="bg-green-600 text-white border border-white px-6 py-3 rounded-lg hover:bg-green-700">
              Order Food
            </Link>
          </div>
          <p className="mt-6 text-green-100">No credit card required. Free for everyone.</p>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center">
                <div className="h-10 w-10 rounded-full bg-green-500 flex items-center justify-center">
                  <span className="text-white font-bold">FS</span>
                </div>
                <span className="ml-3 text-xl font-semibold text-white">FoodShare</span>
              </div>
              <p className="mt-4 text-gray-300">
                Connecting food donors with recipients. Fighting waste and hunger together.
              </p>
              <div className="mt-4 flex space-x-4">
                <a href="#" className="text-gray-300 hover:text-white">
                  <span className="sr-only">Facebook</span>
                  <div className="h-6 w-6 bg-gray-600 rounded"></div>
                </a>
                <a href="#" className="text-gray-300 hover:text-white">
                  <span className="sr-only">Instagram</span>
                  <div className="h-6 w-6 bg-gray-600 rounded"></div>
                </a>
                <a href="#" className="text-gray-300 hover:text-white">
                  <span className="sr-only">Twitter</span>
                  <div className="h-6 w-6 bg-gray-600 rounded"></div>
                </a>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-medium">Features</h3>
              <ul className="mt-4 space-y-2">
                <li><a href="#" className="text-gray-300 hover:text-white">Real-Time Chat</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white">Crisis Mode</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white">Smart Analytics</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white">Smart Scheduling</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white">Inventory Scanner</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-medium">Resources</h3>
              <ul className="mt-4 space-y-2">
                <li><a href="#" className="text-gray-300 hover:text-white">Blog</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white">Guides</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white">Help Center</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white">API Documentation</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white">Community Forum</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-medium">Company</h3>
              <ul className="mt-4 space-y-2">
                <li><a href="#" className="text-gray-300 hover:text-white">About Us</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white">Our Mission</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white">Careers</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white">Contact</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-gray-700 text-center">
            <p className="text-gray-300">© 2025 FoodShare. All rights reserved.</p>
          </div>
        </div>
      </footer> 

      </div>

  );
}
