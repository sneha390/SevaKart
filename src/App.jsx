import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './components/landingPage';
import FoodDonationApp from './components/dashboard';
import SignUp from './components/signup';
import Login from './components/login';
import OrderFood from './components/OrderFood';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<FoodDonationApp />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<Login />} />
        <Route path="/order" element={<OrderFood />} />
      </Routes>
    </Router>
  );
}

export default App;
