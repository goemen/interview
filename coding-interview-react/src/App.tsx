import { Header } from './components/Header'
import { ProductList } from './components/ProductList'
import './App.css'
import { CartProvider } from './contexts/CartContext'

function App() {
  return (
    <CartProvider>
      <div>
        <Header />
        <ProductList />
      </div>
    </CartProvider>
  )
}

export default App

