import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import MainLayout from "./components/layout/MainLayout";

import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductDetails from "./pages/ProductDetails";
import CalculatorBundles from "./pages/CalculatorBundles";
import CartWishlist from "./pages/CartWishlist";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/calculator" element={<CalculatorBundles />} />
          <Route path="/cart" element={<CartWishlist />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;