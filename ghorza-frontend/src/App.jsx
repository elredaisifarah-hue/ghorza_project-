import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { useState } from "react";
import { CartProvider, useCart } from "./context/CartContext";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { VendorProvider } from "./context/VendorContext";
import { AdminProvider } from "./context/AdminContext";
import Footer from "./components/Footer";
import Logo from "./components/Logo";
import LandingPage from "./pages/LandingPage";
import Home from "./pages/Home";
import Categories from "./pages/Categories";
import BestSellers from "./pages/BestSellers";
import ProductDetails from "./pages/ProductDetails";
import StorePage from "./pages/StorePage";
import Cart from "./pages/Cart";
import MyOrders from "./pages/MyOrders";
import Login from "./pages/Login";
import Register from "./pages/Register";
import VendorLogin from "./pages/VendorLogin";
import VendorRegister from "./pages/VendorRegister";
import VendorDashboard from "./pages/VendorDashboard";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";

function NavBar() {
  const { totalItems } = useCart();
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav style={navStyles.nav} dir="rtl">
      <div style={navStyles.topRow}>
        <Link to="/" style={{ display: "flex", alignItems: "center", textDecoration: "none" }} onClick={closeMenu}>
          <Logo size={30} nameColor="#fff" />
        </Link>

        <button
          style={navStyles.hamburger}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="القائمة"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <div style={navStyles.desktopLinks} className="ghorza-nav-links">
          <Link to="/shop" style={navStyles.link}>المتجر</Link>
          <Link to="/categories" style={navStyles.link}>التصنيفات</Link>
          <div style={{ flex: 1 }}></div>
          {user ? (
            <>
              <span style={navStyles.welcome}>أهلاً، {user.name}</span>
              <Link to="/my-orders" style={navStyles.link}>طلباتي</Link>
            </>
          ) : (
            <Link to="/login" style={navStyles.link}>تسجيل الدخول</Link>
          )}
          <Link to="/cart" style={navStyles.cartLink}>
            🛒 السلة
            {totalItems > 0 && <span style={navStyles.badge}>{totalItems}</span>}
          </Link>
          {user && (
            <button style={navStyles.logoutBtn} onClick={logout}>خروج</button>
          )}
        </div>
      </div>

      {menuOpen && (
        <div style={navStyles.mobileMenu} className="ghorza-mobile-menu">
          <Link to="/shop" style={navStyles.mobileLink} onClick={closeMenu}>المتجر</Link>
          <Link to="/categories" style={navStyles.mobileLink} onClick={closeMenu}>التصنيفات</Link>
          {user ? (
            <>
              <span style={navStyles.mobileWelcome}>أهلاً، {user.name}</span>
              <Link to="/my-orders" style={navStyles.mobileLink} onClick={closeMenu}>طلباتي</Link>
            </>
          ) : (
            <Link to="/login" style={navStyles.mobileLink} onClick={closeMenu}>تسجيل الدخول</Link>
          )}
          <Link to="/cart" style={navStyles.mobileLink} onClick={closeMenu}>
            🛒 السلة {totalItems > 0 && `(${totalItems})`}
          </Link>
          {user && (
            <button style={navStyles.mobileLogout} onClick={() => { logout(); closeMenu(); }}>
              خروج
            </button>
          )}
        </div>
      )}
    </nav>
  );
}

function App() {
  return (
    <AdminProvider>
      <AuthProvider>
        <VendorProvider>
          <CartProvider>
            <BrowserRouter>
              <NavBar />
              <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/shop" element={<Home />} />
                <Route path="/categories" element={<Categories />} />
                <Route path="/bestsellers" element={<BestSellers />} />
                <Route path="/product/:id" element={<ProductDetails />} />
                <Route path="/store/:id" element={<StorePage />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/my-orders" element={<MyOrders />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/vendor/login" element={<VendorLogin />} />
                <Route path="/vendor/register" element={<VendorRegister />} />
                <Route path="/vendor/dashboard" element={<VendorDashboard />} />
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route path="/admin/dashboard" element={<AdminDashboard />} />
              </Routes>
              <Footer />
            </BrowserRouter>
          </CartProvider>
        </VendorProvider>
      </AuthProvider>
    </AdminProvider>
  );
}

const navStyles = {
  nav: {
    background: "#007a3d",
    padding: "12px 20px",
    fontFamily: "Tahoma, sans-serif",
  },
  topRow: {
    display: "flex",
    alignItems: "center",
    gap: 16,
    justifyContent: "space-between",
  },
  hamburger: {
    display: "none",
    background: "transparent",
    border: "none",
    color: "#fff",
    fontSize: 26,
    cursor: "pointer",
    padding: 0,
    lineHeight: 1,
  },
  desktopLinks: {
    display: "flex",
    alignItems: "center",
    gap: 20,
    flex: 1,
  },
  link: { color: "#fff", textDecoration: "none", fontSize: 15, fontWeight: "bold" },
  welcome: { color: "#fff", fontSize: 14 },
  logoutBtn: {
    background: "rgba(255,255,255,0.2)", color: "#fff", border: "none",
    padding: "6px 14px", borderRadius: 8, cursor: "pointer", fontSize: 13,
  },
  cartLink: {
    color: "#fff", textDecoration: "none", fontSize: 15, fontWeight: "bold",
    display: "flex", alignItems: "center", gap: 6,
  },
  badge: {
    background: "#c8102e", color: "#fff", borderRadius: "50%",
    width: 22, height: 22, display: "inline-flex",
    alignItems: "center", justifyContent: "center", fontSize: 12,
  },
  mobileMenu: {
    display: "flex",
    flexDirection: "column",
    gap: 4,
    marginTop: 12,
    paddingTop: 12,
    borderTop: "1px solid rgba(255,255,255,0.2)",
  },
  mobileLink: {
    color: "#fff", textDecoration: "none", fontSize: 16, fontWeight: "bold",
    padding: "10px 8px", borderRadius: 8,
  },
  mobileWelcome: { color: "#fff", fontSize: 14, padding: "10px 8px", opacity: 0.9 },
  mobileLogout: {
    background: "rgba(255,255,255,0.2)", color: "#fff", border: "none",
    padding: "10px", borderRadius: 8, cursor: "pointer", fontSize: 15,
    textAlign: "right", fontWeight: "bold",
  },
};

export default App;