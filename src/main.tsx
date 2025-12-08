import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
// import App from './App.tsx'

// app-pages
import Home from "./app-pages/Home";
import About from "./app-pages/About";
import Browse from "./app-pages/Market";
import ProductDetail from "./app-pages/ProductDetail";
import Contact from "./app-pages/Contact";
import TrackOrder from "./app-pages/TrackOrder";
import HelpCenter from "./app-pages/HelpCenter";
import DeliveryInfo from "./app-pages/DeliveryInfo";
import TermsOfService from "./app-pages/TermsOfService";
import PrivacyPolicy from "./app-pages/PrivacyPolicy";
// Seller-pages
import SellerLayout from "./app-components/SellerLayout";
import SellerDashboard from "./app-pages/Seller/SellerDashboard";
import SellerProducts from "./app-pages/Seller/SellerProducts";
import SellerProductDetail from "./app-pages/Seller/SellerProductDetail";
import SellerProductDetails from "./app-pages/Seller/SellerProductPages/SellerProductDetails";
import SellerProductPricing from "./app-pages/Seller/SellerProductPages/SellerProductPricing";
import SellerProductPhotos from "./app-pages/Seller/SellerProductPages/SellerProductPhotos";
import SellerProductReviews from "./app-pages/Seller/SellerProductPages/SellerProductReviews";
import Income from "./app-pages/Seller/Income";
import Reviews from "./app-pages/Seller/Reviews";

// Admin-pages (placeholder imports - create these as needed)
// import AdminLayout from "./app-components/AdminLayout";
// import AdminDashboard from "./app-pages/Admin/Dashboard";
// import AdminUsers from "./app-pages/Admin/Users";
// import AdminSettings from "./app-pages/Admin/Settings";

// Delivery-pages (placeholder imports - create these as needed)
// import DeliveryLayout from "./app-components/DeliveryLayout";
// import DeliveryDashboard from "./app-pages/Delivery/Dashboard";
// import DeliveryOrders from "./app-pages/Delivery/Orders";
// import DeliveryHistory from "./app-pages/Delivery/History";

// app-components
import Layout from "./app-components/Layout";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <Routes>
        <Route path="/" element={<Layout />}>
          {/* Public Routes */}
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="market" element={<Browse />} />
          <Route path="market/:id" element={<ProductDetail />} />
          <Route path="contact" element={<Contact />} />
          <Route path="track-order" element={<TrackOrder />} />
          <Route path="help-center" element={<HelpCenter />} />
          <Route path="delivery-info" element={<DeliveryInfo />} />
          <Route path="terms" element={<TermsOfService />} />
          <Route path="privacy" element={<PrivacyPolicy />} />

          {/* Seller Routes */}
          <Route path="seller" element={<SellerLayout />}>
            <Route index element={<SellerDashboard />} />
            <Route path="income" element={<Income />} />
            <Route path="products" element={<SellerProducts />} />
            <Route path="products/:id" element={<SellerProductDetail />}>
              <Route index element={<SellerProductDetails />} />
              <Route path="pricing" element={<SellerProductPricing />} />
              <Route path="photos" element={<SellerProductPhotos />} />
              <Route path="reviews" element={<SellerProductReviews />} />
            </Route>
            <Route path="reviews" element={<Reviews />} />
          </Route>

          {/* Admin Routes - Uncomment when AdminLayout component is created */}
          {/* <Route path="admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route> */}

          {/* Delivery Routes - Uncomment when DeliveryLayout component is created */}
          {/* <Route path="delivery" element={<DeliveryLayout />}>
            <Route index element={<DeliveryDashboard />} />
            <Route path="orders" element={<DeliveryOrders />} />
            <Route path="history" element={<DeliveryHistory />} />
          </Route> */}
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
