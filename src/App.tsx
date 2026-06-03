import { Routes, Route } from "react-router-dom";
import Products from "./components/Products";
import ProductDetails from "./components/ProductDetails";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Products />} />
      <Route path="/product/:no" element={<ProductDetails />} />
      <Route path="/product/:title" element={<Products/>}/>

    </Routes>
  );
}

export default App;