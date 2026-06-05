import { Routes, Route } from 'react-router-dom';
import Products from './components/Products';
import ProductDetails from './components/ProductDetails';
import Cart from './components/Cart'

function App() {
  return (
    <Routes>
      <Route path="/"element={<Products />}/>
      <Route path="/product/:no" element={<ProductDetails />}/>
      <Route path='/Cart' element={<Cart/>}/>
    </Routes>
  );
}

export default App;