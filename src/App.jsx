// src/App.jsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./components/Home";
import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";
import Navbar from "./components/Navbar";
import ProductDetails from "./components/ProductDetails";
import Wishlist from "./components/Wishlist";
import Messages from "./components/Messages";
import PaymentPage from "./components/PaymanetPage";
import AddressForm from "./components/AddressForm";
import Confirmation from "./components/Confirmation";
import Transactions from "./components/Transactions";
import SellerTransactions from "./components/SellerTransactions";
import PostAd from "./components/PostAd";
import Footer from "./components/Footer";
import "./css/App.css";
import CategoryPage from "./components/CategoryPage";

function PrivateRoute({ children }) {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" />;
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <Navbar />
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products/:id" element={<ProductDetails />} />
            <Route path="/messages" element={<Messages />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
            <Route path="/checkout/:id" element={<PrivateRoute><AddressForm /></PrivateRoute>} />
            <Route path="/payment/:id" element={<PrivateRoute><PaymentPage /></PrivateRoute>} />
            <Route path="/confirmation/:id" element={<PrivateRoute><Confirmation /></PrivateRoute>} />
            <Route path="/transactions" element={<PrivateRoute><Transactions /></PrivateRoute>} />
            <Route path="/seller-transactions" element={<PrivateRoute><SellerTransactions /></PrivateRoute>} />
            <Route path="/post-ad" element={<PrivateRoute><PostAd /></PrivateRoute>} />
            <Route path="/categories/:id" element={<CategoryPage/>} />
          </Routes>
        </div>
        <Footer /> {/* ✅ Footer outside Routes */}
      </div>
    </BrowserRouter>
  );
}

