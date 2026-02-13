import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Login from './components/Login'
import Home from './components/Home'
import Cart from './components/Cart'
import Product from './components/Product'
import NotFound from './components/NotFound'
import ProtectedRoute from './components/ProtectedRoute'
import ProductItemDetails from './components/ProductItemDetails'
import CartProvider from './context/CartProvider'

function App() {
  return (
    <BrowserRouter>
        <Routes>
          <Route path='/login' element={<Login />} />
            <Route element={<ProtectedRoute />}>
              <Route path='/' element={<Home />} />
              <Route path='/product' element={<Product />} />

              <Route element={<CartProvider />}>
                <Route path='/products/:id' element={<ProductItemDetails />} />
                <Route path='/cart' element={<Cart />} />
              </Route>
            </Route>

          <Route path='*' element={<NotFound />} />
        </Routes>
    </BrowserRouter>
  )
}
export default App