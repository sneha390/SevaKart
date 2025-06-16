// import { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { 
//   Search, 
//   Filter, 
//   MapPin, 
//   Clock, 
//   Star, 
//   ShoppingCart,
//   ArrowLeft,
//   X,
//   Plus,
//   Minus,
//   AlertCircle
// } from 'lucide-react';
// import Navbar from './navbar';  

// export default function OrderFood() {
//   const navigate = useNavigate();
//   const [isLoggedIn, setIsLoggedIn] = useState(true);
//   const [searchQuery, setSearchQuery] = useState('');
//   const [selectedCategory, setSelectedCategory] = useState('all');
//   const [foodItems, setFoodItems] = useState([
//     {
//       id: 1,
//       name: 'Fresh Vegetables Bundle',
//       description: 'Assorted fresh vegetables from local farms',
//       price: 5.99,
//       image: 'https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
//       category: 'vegetables',
//       rating: 4.5,
//       available: 10
//     },
//     {
//       id: 2,
//       name: 'Bread Basket',
//       description: 'Freshly baked bread from local bakeries',
//       price: 3.99,
//       image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
//       category: 'bakery',
//       rating: 4.2,
//       available: 15
//     },
//     {
//       id: 3,
//       name: 'Fruit Medley',
//       description: 'Seasonal fruits from local orchards',
//       price: 6.99,
//       image: 'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
//       category: 'fruits',
//       rating: 4.8,
//       available: 8
//     },
//     {
//       id: 4,
//       name: 'Dairy Package',
//       description: 'Fresh dairy products from local farms',
//       price: 7.99,
//       image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
//       category: 'dairy',
//       rating: 4.3,
//       available: 12
//     },
//     {
//       id: 5,
//       name: 'Meat Selection',
//       description: 'Quality meat from local butchers',
//       price: 12.99,
//       image: 'https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
//       category: 'meat',
//       rating: 4.6,
//       available: 5
//     },
//     {
//       id: 6,
//       name: 'Pantry Essentials',
//       description: 'Basic pantry items for everyday needs',
//       price: 9.99,
//       image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
//       category: 'pantry',
//       rating: 4.0,
//       available: 20
//     }
//   ]);
//   const [cart, setCart] = useState([]);
//   const [categories, setCategories] = useState([
//     { id: 'all', name: 'All Categories' },
//     { id: 'fruits', name: 'Fruits' },
//     { id: 'vegetables', name: 'Vegetables' },
//     { id: 'dairy', name: 'Dairy' },
//     { id: 'meat', name: 'Meat' },
//     { id: 'grains', name: 'Grains' },
//     { id: 'pantry', name: 'Pantry' }
//   ]);
//   const [showRequestModal, setShowRequestModal] = useState(false);
//   const [requestForm, setRequestForm] = useState({
//     foodName: '',
//     description: '',
//     quantity: 1,
//     preferredPickupDate: '',
//     additionalNotes: ''
//   });

//   // Check if user is logged in
//   useEffect(() => {
//     // This is a placeholder - in a real app, you would check authentication status
//     const checkLoginStatus = () => {
//     //   const token = localStorage.getItem('authToken');
//       const token = true;
//       if (!token) {
//         // If not logged in, redirect to login page
//         navigate('/login', { state: { from: '/order' } });
//       } else {
//         setIsLoggedIn(true);
//       }
//     };
    
//     checkLoginStatus();
//   }, [navigate]);

//   const handleSearch = (e) => {
//     setSearchQuery(e.target.value);
//   };

//   const handleCategoryChange = (category) => {
//     setSelectedCategory(category);
//   };

//   const addToCart = (item) => {
//     setCart([...cart, item]);
//   };

//   const removeFromCart = (itemId) => {
//     setCart(cart.filter(item => item.id !== itemId));
//   };

//   const filteredItems = foodItems.filter(item => {
//     const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
//                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
//     const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
//     return matchesSearch && matchesCategory;
//   });

//   const cartTotal = cart.reduce((total, item) => total + item.price, 0);

//   // Add this new function to handle donation requests
//   const handleRequestDonation = (e) => {
//     e.preventDefault();
    
//     // Here you would typically send the request to your backend
//     console.log('Donation request submitted:', requestForm);
    
//     // Show success message (you could use a toast notification here)
//     alert('Your donation request has been submitted successfully!');
    
//     // Reset form and close modal
//     setRequestForm({
//       foodName: '',
//       description: '',
//       quantity: 1,
//       preferredPickupDate: '',
//       additionalNotes: ''
//     });
//     setShowRequestModal(false);
//   };

//   if (!isLoggedIn) {
//     return null; // Will redirect to login
//   }

//   return (
//     <div className="container-fluid mx-auto px-4 py-8">
//       <Navbar />
//       {/* Header with search and filter */}
//       <div className="container mx-auto px-4 py-8 mt-16">
//       <div className="flex flex-col md:flex-row justify-between items-center mb-8">
//         <h1 className="text-3xl font-bold mb-4 md:mb-0">Available Food Items</h1>
//         <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
//           <div className="relative flex-grow md:flex-grow-0">
//             <input
//               type="text"
//               placeholder="Search food items..."
//               className="w-full md:w-64 pl-10 pr-4 py-2 border rounded-lg"
//               value={searchQuery}
//               onChange={(e) => setSearchQuery(e.target.value)}
//             />
//             <Search className="absolute left-3 top-2.5 text-gray-400" size={20} />
//           </div>
//           <div className="relative">
//             <select
//               className="w-full md:w-48 pl-10 pr-4 py-2 border rounded-lg appearance-none"
//               value={selectedCategory}
//               onChange={(e) => setSelectedCategory(e.target.value)}
//             >
//               {categories.map((category) => (
//                 <option key={category.id} value={category.id}>
//                   {category.name}
//                 </option>
//               ))}
//             </select>
//             <Filter className="absolute left-3 top-2.5 text-gray-400" size={20} />
//           </div>
//           <button
//             onClick={() => setShowRequestModal(true)}
//             className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
//           >
//             Request Donation
//           </button>
//         </div>
//       </div>

//       {/* Request Donation Modal */}
//       {showRequestModal && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//           <div className="bg-white rounded-lg p-6 w-full max-w-md">
//             <div className="flex justify-between items-center mb-4">
//               <h2 className="text-2xl font-bold">Request Food Donation</h2>
//               <button
//                 onClick={() => setShowRequestModal(false)}
//                 className="text-gray-500 hover:text-gray-700"
//               >
//                 <X size={24} />
//               </button>
//             </div>
//             <form onSubmit={handleRequestDonation}>
//               <div className="mb-4">
//                 <label className="block text-gray-700 mb-2">Food Item Name</label>
//                 <input
//                   type="text"
//                   className="w-full p-2 border rounded-lg"
//                   value={requestForm.foodName}
//                   onChange={(e) => setRequestForm({...requestForm, foodName: e.target.value})}
//                   required
//                 />
//               </div>
//               <div className="mb-4">
//                 <label className="block text-gray-700 mb-2">Description</label>
//                 <textarea
//                   className="w-full p-2 border rounded-lg"
//                   rows="3"
//                   value={requestForm.description}
//                   onChange={(e) => setRequestForm({...requestForm, description: e.target.value})}
//                   required
//                 />
//               </div>
//               <div className="mb-4">
//                 <label className="block text-gray-700 mb-2">Quantity</label>
//                 <div className="flex items-center">
//                   <button
//                     type="button"
//                     onClick={() => setRequestForm({...requestForm, quantity: Math.max(1, requestForm.quantity - 1)})}
//                     className="p-2 border rounded-l-lg"
//                   >
//                     <Minus size={16} />
//                   </button>
//                   <input
//                     type="number"
//                     className="w-20 p-2 border-t border-b text-center"
//                     value={requestForm.quantity}
//                     onChange={(e) => setRequestForm({...requestForm, quantity: Math.max(1, parseInt(e.target.value) || 1)})}
//                     min="1"
//                   />
//                   <button
//                     type="button"
//                     onClick={() => setRequestForm({...requestForm, quantity: requestForm.quantity + 1})}
//                     className="p-2 border rounded-r-lg"
//                   >
//                     <Plus size={16} />
//                   </button>
//                 </div>
//               </div>
//               <div className="mb-4">
//                 <label className="block text-gray-700 mb-2">Preferred Pickup Date</label>
//                 <input
//                   type="date"
//                   className="w-full p-2 border rounded-lg"
//                   value={requestForm.preferredPickupDate}
//                   onChange={(e) => setRequestForm({...requestForm, preferredPickupDate: e.target.value})}
//                   required
//                 />
//               </div>
//               <div className="mb-6">
//                 <label className="block text-gray-700 mb-2">Additional Notes</label>
//                 <textarea
//                   className="w-full p-2 border rounded-lg"
//                   rows="3"
//                   value={requestForm.additionalNotes}
//                   onChange={(e) => setRequestForm({...requestForm, additionalNotes: e.target.value})}
//                   placeholder="Any special requirements or preferences..."
//                 />
//               </div>
//               <div className="flex justify-end gap-4">
//                 <button
//                   type="button"
//                   onClick={() => setShowRequestModal(false)}
//                   className="px-4 py-2 border rounded-lg hover:bg-gray-100"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
//                 >
//                   Submit Request
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {/* Food Items Grid */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//         {filteredItems.map(item => (
//           <div key={item.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
//             <div className="h-48 overflow-hidden">
//               <img 
//                 src={item.image} 
//                 alt={item.name} 
//                 className="w-full h-full object-cover"
//               />
//             </div>
//             <div className="p-4">
//               <div className="flex justify-between items-start">
//                 <h3 className="text-lg font-semibold text-gray-800">{item.name}</h3>
//                 <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded">
//                   ${item.price.toFixed(2)}
//                 </span>
//               </div>
//               <p className="text-gray-600 text-sm mt-1">{item.description}</p>
              
//               <div className="mt-3 flex items-center justify-between">
//                 <div className="flex items-center">
//                   <Star size={16} className="text-yellow-400 fill-current" />
//                   <span className="ml-1 text-sm text-gray-600">{item.rating}</span>
//                 </div>
//                 <div className="flex items-center">
//                   <Clock size={16} className="text-gray-400" />
//                   <span className="ml-1 text-sm text-gray-600">{item.available} available</span>
//                 </div>
//               </div>
              
//               <button
//                 onClick={() => addToCart(item)}
//                 className="mt-4 w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition-colors"
//               >
//                 Add to Cart
//               </button>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Cart Sidebar */}
//       {cart.length > 0 && (
//         <div className="fixed bottom-0 left-0 right-0 bg-white shadow-lg border-t border-gray-200 p-4 md:static md:mt-8 md:rounded-lg md:shadow-md">
//           <h3 className="text-lg font-semibold text-gray-800 mb-4">Your Cart</h3>
//           <div className="space-y-3 max-h-60 overflow-y-auto">
//             {cart.map(item => (
//               <div key={item.id} className="flex items-center justify-between">
//                 <div className="flex items-center">
//                   <img 
//                     src={item.image} 
//                     alt={item.name} 
//                     className="w-12 h-12 rounded-md object-cover"
//                   />
//                   <div className="ml-3">
//                     <h4 className="text-sm font-medium text-gray-800">{item.name}</h4>
//                     <p className="text-sm text-gray-500">${item.price.toFixed(2)}</p>
//                   </div>
//                 </div>
//                 <button
//                   onClick={() => removeFromCart(item.id)}
//                   className="text-red-500 hover:text-red-700"
//                 >
//                   Remove
//                 </button>
//               </div>
//             ))}
//           </div>
//           <div className="mt-4 pt-4 border-t border-gray-200">
//             <div className="flex justify-between items-center mb-4">
//               <span className="text-gray-600">Total:</span>
//               <span className="text-lg font-semibold text-gray-800">${cartTotal.toFixed(2)}</span>
//             </div>
//             <button className="w-full bg-green-500 text-white py-3 rounded-lg hover:bg-green-600 transition-colors">
//               Proceed to Checkout
//             </button>
//           </div>
//         </div>
//       )}
//       </div>
//     </div>
//   );
// } 
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Search, 
  Filter, 
  MapPin, 
  Clock, 
  Star, 
  ShoppingCart,
  ArrowLeft,
  X,
  Plus,
  Minus,
  AlertCircle,
  User,
  Phone,
  MapPin as AddressIcon
} from 'lucide-react';

// Mock Navbar component since it's not available
const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 bg-white shadow-md z-40">
    <div className="container mx-auto px-4 py-3 flex justify-between items-center">
      <div className="flex items-center">
        <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white font-bold mr-2">
          SK
        </div>
        <span className="text-xl font-bold">SevaKart</span>
      </div>
      <div className="flex items-center space-x-4">
        <button className="text-green-600 border border-green-600 px-4 py-2 rounded-lg hover:bg-green-50">
          Log In
        </button>
        <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700">
          Sign Up
        </button>
      </div>
    </div>
  </nav>
);

export default function OrderFood() {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [foodItems, setFoodItems] = useState([
    {
      id: 1,
      name: 'Fresh Vegetables Bundle',
      description: 'Assorted fresh vegetables from local farms',
      price: 5.99,
      image: 'https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
      category: 'vegetables',
      rating: 4.5,
      available: 10
    },
    {
      id: 2,
      name: 'Bread Basket',
      description: 'Freshly baked bread from local bakeries',
      price: 3.99,
      image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
      category: 'bakery',
      rating: 4.2,
      available: 15
    },
    {
      id: 3,
      name: 'Fruit Medley',
      description: 'Seasonal fruits from local orchards',
      price: 6.99,
      image: 'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
      category: 'fruits',
      rating: 4.8,
      available: 8
    },
    {
      id: 4,
      name: 'Dairy Package',
      description: 'Fresh dairy products from local farms',
      price: 7.99,
      image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
      category: 'dairy',
      rating: 4.3,
      available: 12
    },
    {
      id: 5,
      name: 'Meat Selection',
      description: 'Quality meat from local butchers',
      price: 12.99,
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
      category: 'meat',
      rating: 4.6,
      available: 5
    },
    {
      id: 6,
      name: 'Pantry Essentials',
      description: 'Basic pantry items for everyday needs',
      price: 9.99,
      image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
      category: 'pantry',
      rating: 4.0,
      available: 20
    }
  ]);
  const [cart, setCart] = useState([]);
  const [categories, setCategories] = useState([
    { id: 'all', name: 'All Categories' },
    { id: 'fruits', name: 'Fruits' },
    { id: 'vegetables', name: 'Vegetables' },
    { id: 'dairy', name: 'Dairy' },
    { id: 'meat', name: 'Meat' },
    { id: 'grains', name: 'Grains' },
    { id: 'pantry', name: 'Pantry' }
  ]);
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [isProcessingOrder, setIsProcessingOrder] = useState(false);
  const [requestForm, setRequestForm] = useState({
    foodName: '',
    description: '',
    quantity: 1,
    preferredPickupDate: '',
    additionalNotes: ''
  });
  const [checkoutForm, setCheckoutForm] = useState({
    name: '',
    address: '',
    phone: ''
  });

  // Check if user is logged in
  useEffect(() => {
    const checkLoginStatus = () => {
      const token = true; // Mock authentication
      if (!token) {
        navigate('/login', { state: { from: '/order' } });
      } else {
        setIsLoggedIn(true);
      }
    };
    
    checkLoginStatus();
  }, [navigate]);

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };

  const addToCart = (item) => {
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    if (existingItem) {
      setCart(cart.map(cartItem => 
        cartItem.id === item.id 
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  const removeFromCart = (itemId) => {
    setCart(cart.filter(item => item.id !== itemId));
  };

  const updateCartQuantity = (itemId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(itemId);
    } else {
      setCart(cart.map(item => 
        item.id === itemId 
          ? { ...item, quantity: newQuantity }
          : item
      ));
    }
  };

  const filteredItems = foodItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

  const handleRequestDonation = (e) => {
    e.preventDefault();
    console.log('Donation request submitted:', requestForm);
    alert('Your donation request has been submitted successfully!');
    setRequestForm({
      foodName: '',
      description: '',
      quantity: 1,
      preferredPickupDate: '',
      additionalNotes: ''
    });
    setShowRequestModal(false);
  };

  const handleCheckout = async (e) => {
    e.preventDefault();
    setIsProcessingOrder(true);

    try {
      // Generate random order ID
      const orderId = Math.floor(Math.random() * 1000000000).toString();
      
      // Prepare API payload
      const payload = {
        orderId: orderId,
        customerDetails: {
          name: checkoutForm.name,
          address: checkoutForm.address,
          phone: checkoutForm.phone
        },
        deliveryType: 'FoodOrder',
        cartItems: cart,
        totalAmount: cartTotal
      };

      // Make API call
      const response = await fetch('http://localhost:5000/api/deliveries/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        const result = await response.json();
        alert(`Order placed successfully! Order ID: ${orderId}`);
        
        // Clear cart and form
        setCart([]);
        setCheckoutForm({ name: '', address: '', phone: '' });
        setShowCheckoutModal(false);
      } else {
        throw new Error('Failed to place order');
      }
    } catch (error) {
      console.error('Error placing order:', error);
      alert('Failed to place order. Please try again.');
    } finally {
      setIsProcessingOrder(false);
    }
  };

  if (!isLoggedIn) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="flex pt-16">
        {/* Main Content */}
        <div className="flex-1 p-8 mr-80">
          {/* Header with search and filter */}
          <div className="flex flex-col md:flex-row justify-between items-center mb-8">
            <h1 className="text-3xl font-bold mb-4 md:mb-0">Available Food Items</h1>
            <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
              <div className="relative flex-grow md:flex-grow-0">
                <input
                  type="text"
                  placeholder="Search food items..."
                  className="w-full md:w-64 pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  value={searchQuery}
                  onChange={handleSearch}
                />
                <Search className="absolute left-3 top-2.5 text-gray-400" size={20} />
              </div>
              <div className="relative">
                <select
                  className="w-full md:w-48 pl-10 pr-4 py-2 border rounded-lg appearance-none focus:outline-none focus:ring-2 focus:ring-green-500"
                  value={selectedCategory}
                  onChange={(e) => handleCategoryChange(e.target.value)}
                >
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
                <Filter className="absolute left-3 top-2.5 text-gray-400" size={20} />
              </div>
              <button
                onClick={() => setShowRequestModal(true)}
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
              >
                Request Donation
              </button>
            </div>
          </div>

          {/* Food Items Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map(item => (
              <div key={item.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-48 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-start">
                    <h3 className="text-lg font-semibold text-gray-800">{item.name}</h3>
                    <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded">
                      ${item.price.toFixed(2)}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm mt-1">{item.description}</p>
                  
                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center">
                      <Star size={16} className="text-yellow-400 fill-current" />
                      <span className="ml-1 text-sm text-gray-600">{item.rating}</span>
                    </div>
                    <div className="flex items-center">
                      <Clock size={16} className="text-gray-400" />
                      <span className="ml-1 text-sm text-gray-600">{item.available} available</span>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => addToCart(item)}
                    className="mt-4 w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition-colors flex items-center justify-center gap-2"
                  >
                    <ShoppingCart size={16} />
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cart Sidebar */}
        <div className="fixed top-16 right-0 h-full w-80 bg-white shadow-lg border-l border-gray-200 overflow-y-auto">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-800 flex items-center gap-2">
                <ShoppingCart size={20} />
                Your Cart ({cartItemCount})
              </h3>
            </div>

            {cart.length === 0 ? (
              <div className="text-center py-8">
                <ShoppingCart size={48} className="mx-auto text-gray-300 mb-4" />
                <p className="text-gray-500">Your cart is empty</p>
                <p className="text-sm text-gray-400">Add some items to get started!</p>
              </div>
            ) : (
              <>
                <div className="space-y-4 mb-6">
                  {cart.map(item => (
                    <div key={item.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-16 h-16 rounded-md object-cover"
                      />
                      <div className="flex-1">
                        <h4 className="text-sm font-medium text-gray-800">{item.name}</h4>
                        <p className="text-sm text-gray-500">${item.price.toFixed(2)} each</p>
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                            className="w-6 h-6 flex items-center justify-center rounded-full border border-gray-300 hover:bg-gray-100"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="text-sm font-medium px-2">{item.quantity}</span>
                          <button
                            onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                            className="w-6 h-6 flex items-center justify-center rounded-full border border-gray-300 hover:bg-gray-100"
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold text-gray-800">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-xs text-red-500 hover:text-red-700 mt-1"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-lg font-semibold text-gray-800">Total:</span>
                    <span className="text-xl font-bold text-green-600">${cartTotal.toFixed(2)}</span>
                  </div>
                  <button 
                    onClick={() => setShowCheckoutModal(true)}
                    className="w-full bg-green-500 text-white py-3 rounded-lg hover:bg-green-600 transition-colors font-semibold"
                  >
                    Proceed to Checkout
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Request Donation Modal */}
      {showRequestModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">Request Food Donation</h2>
              <button
                onClick={() => setShowRequestModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleRequestDonation}>
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">Food Item Name</label>
                <input
                  type="text"
                  className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  value={requestForm.foodName}
                  onChange={(e) => setRequestForm({...requestForm, foodName: e.target.value})}
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">Description</label>
                <textarea
                  className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  rows="3"
                  value={requestForm.description}
                  onChange={(e) => setRequestForm({...requestForm, description: e.target.value})}
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">Quantity</label>
                <div className="flex items-center">
                  <button
                    type="button"
                    onClick={() => setRequestForm({...requestForm, quantity: Math.max(1, requestForm.quantity - 1)})}
                    className="p-2 border rounded-l-lg hover:bg-gray-100"
                  >
                    <Minus size={16} />
                  </button>
                  <input
                    type="number"
                    className="w-20 p-2 border-t border-b text-center focus:outline-none"
                    value={requestForm.quantity}
                    onChange={(e) => setRequestForm({...requestForm, quantity: Math.max(1, parseInt(e.target.value) || 1)})}
                    min="1"
                  />
                  <button
                    type="button"
                    onClick={() => setRequestForm({...requestForm, quantity: requestForm.quantity + 1})}
                    className="p-2 border rounded-r-lg hover:bg-gray-100"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">Preferred Pickup Date</label>
                <input
                  type="date"
                  className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  value={requestForm.preferredPickupDate}
                  onChange={(e) => setRequestForm({...requestForm, preferredPickupDate: e.target.value})}
                  required
                />
              </div>
              <div className="mb-6">
                <label className="block text-gray-700 mb-2">Additional Notes</label>
                <textarea
                  className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  rows="3"
                  value={requestForm.additionalNotes}
                  onChange={(e) => setRequestForm({...requestForm, additionalNotes: e.target.value})}
                  placeholder="Any special requirements or preferences..."
                />
              </div>
              <div className="flex justify-end gap-4">
                <button
                  type="button"
                  onClick={() => setShowRequestModal(false)}
                  className="px-4 py-2 border rounded-lg hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                >
                  Submit Request
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Checkout Modal */}
      {showCheckoutModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">Checkout</h2>
              <button
                onClick={() => setShowCheckoutModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X size={24} />
              </button>
            </div>
            
            {/* Order Summary */}
            <div className="mb-6 p-4 bg-gray-50 rounded-lg">
              <h3 className="font-semibold text-gray-800 mb-2">Order Summary</h3>
              <div className="space-y-1 text-sm">
                {cart.map(item => (
                  <div key={item.id} className="flex justify-between">
                    <span>{item.name} x{item.quantity}</span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-200 mt-2 pt-2 flex justify-between font-semibold">
                <span>Total:</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
            </div>

            <form onSubmit={handleCheckout}>
              <div className="mb-4">
                <label className="block text-gray-700 mb-2 flex items-center gap-2">
                  <User size={16} />
                  Full Name
                </label>
                <input
                  type="text"
                  className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  value={checkoutForm.name}
                  onChange={(e) => setCheckoutForm({...checkoutForm, name: e.target.value})}
                  required
                  placeholder="Enter your full name"
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 mb-2 flex items-center gap-2">
                  <AddressIcon size={16} />
                  Delivery Address
                </label>
                <textarea
                  className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  rows="3"
                  value={checkoutForm.address}
                  onChange={(e) => setCheckoutForm({...checkoutForm, address: e.target.value})}
                  required
                  placeholder="Enter your complete delivery address"
                />
              </div>
              <div className="mb-6">
                <label className="block text-gray-700 mb-2 flex items-center gap-2">
                  <Phone size={16} />
                  Phone Number
                </label>
                <input
                  type="tel"
                  className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  value={checkoutForm.phone}
                  onChange={(e) => setCheckoutForm({...checkoutForm, phone: e.target.value})}
                  required
                  placeholder="Enter your phone number"
                />
              </div>
              <div className="flex justify-end gap-4">
                <button
                  type="button"
                  onClick={() => setShowCheckoutModal(false)}
                  className="px-4 py-2 border rounded-lg hover:bg-gray-100"
                  disabled={isProcessingOrder}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
                  disabled={isProcessingOrder}
                >
                  {isProcessingOrder ? 'Processing...' : 'Place Order'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}