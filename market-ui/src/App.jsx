import { BrowserRouter, Routes, Route } from "react-router-dom";

import Register from "./pages/Register";
import Login from "./pages/Login";
import Home from "./pages/Home";

// Orders
import NewOrder from "./pages/orders/NewOrder";
import OrderHistory from "./pages/orders/OrderHistory";

// Products
import AddProduct from "./pages/products/AddProduct";
import ProductList from "./pages/products/AddProductList";

// Reports
import DailySales from "./pages/reports/DailySales";
import MonthlySales from "./pages/reports/MonthlySales";

// Profile
import Profile from "./pages/Profile";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Authentication */}
        <Route path="/" element={<Register />} />
        <Route path="/login" element={<Login />} />

        {/* Home */}
        <Route path="/home" element={<Home />} />

        {/* Orders */}
        <Route path="/orders/new" element={<NewOrder />} />
        <Route path="/orders/history" element={<OrderHistory />} />

        {/* Products */}
        <Route path="/products/add" element={<AddProduct />} />
        <Route path="/products/list" element={<ProductList />} />

        {/* Reports */}
        <Route path="/reports/daily" element={<DailySales />} />
        <Route path="/reports/monthly" element={<MonthlySales />} />

        {/* Profile */}
        <Route path="/profile" element={<Profile />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;