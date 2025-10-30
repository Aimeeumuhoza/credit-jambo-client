import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import DashboardRoutes from "./Routes/DashboardRoutes";
import Login from './pages/Login';
import Signup from './pages/SignUp';
import MyLoans from "./pages/MyLoans";
// import ForgotPassword from './pages/ForgotPassword';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        {/* <Route path="/forgot-password" element={<ForgotPassword />} /> */}
        <Route path="/dashboard/*" element={<DashboardRoutes />} />
        <Route path="/myLoans" element={<MyLoans />} />

      </Routes>
    </Router>
  );
}

export default App;
