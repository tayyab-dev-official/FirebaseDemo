import { StrictMode, lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import { LoadingFallback } from "./components/LoadingFallback";
// Public Pages
const Home = lazy(() => import("./app-pages/Home"));
const About = lazy(() => import("./app-pages/About"));
const Browse = lazy(() => import("./app-pages/Market"));
const ProductDetail = lazy(() => import("./app-pages/ProductDetail"));
const Contact = lazy(() => import("./app-pages/Contact"));
const TrackOrder = lazy(() => import("./app-pages/TrackOrder"));
const HelpCenter = lazy(() => import("./app-pages/HelpCenter"));
const DeliveryInfo = lazy(() => import("./app-pages/DeliveryInfo"));
const TermsOfService = lazy(() => import("./app-pages/TermsOfService"));
const PrivacyPolicy = lazy(() => import("./app-pages/PrivacyPolicy"));

// Seller Pages
const SellerLayout = lazy(() => import("./app-components/SellerLayout"));
const SellerDashboard = lazy(
  () => import("./app-pages/Seller/SellerDashboard")
);
const SellerProducts = lazy(() => import("./app-pages/Seller/SellerProducts"));
const SellerProductDetail = lazy(
  () => import("./app-pages/Seller/SellerProductDetail")
);
const SellerProductDetails = lazy(
  () => import("./app-pages/Seller/SellerProductPages/SellerProductDetails")
);
const SellerProductPricing = lazy(
  () => import("./app-pages/Seller/SellerProductPages/SellerProductPricing")
);
const SellerProductPhotos = lazy(
  () => import("./app-pages/Seller/SellerProductPages/SellerProductPhotos")
);
const SellerProductReviews = lazy(
  () => import("./app-pages/Seller/SellerProductPages/SellerProductReviews")
);
const Income = lazy(() => import("./app-pages/Seller/Income"));
const Reviews = lazy(() => import("./app-pages/Seller/Reviews"));

// App Components (loaded immediately as they're critical)
import Layout from "./app-components/Layout";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <Suspense fallback={<LoadingFallback />}>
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
      </Suspense>
    </BrowserRouter>
  </StrictMode>
);
