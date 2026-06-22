# Cart Context API Reference

## Overview
The CartContext provides global state management for the shopping cart functionality.

## Usage

### 1. Import the hook
```tsx
import { useCart } from '../contexts/CartContext';
```

### 2. Use in your component
```tsx
function ProductList() {
  const { 
    items,              // Array of cart items
    addToCart,          // Function to add product to cart
    removeFromCart,     // Function to remove product from cart
    updateQuantity,     // Function to update product quantity
    clearCart,          // Function to clear all cart items
    getCartTotal,       // Function to get total price
    getCartItemCount    // Function to get total item count
  } = useCart();

  // Example: Add product to cart
  const handleAddToCart = (product: Product) => {
    addToCart(product, 1); // product, quantity
  };

  return (
    <button onClick={() => handleAddToCart(product)}>
      Add to Cart
    </button>
  );
}
```

## API Reference

### `items: CartItem[]`
Array of items currently in the cart. Each item has:
- `product: Product` - The product object
- `quantity: number` - Quantity of this product in cart

### `addToCart(product: Product, quantity?: number): void`
Adds a product to the cart. If the product already exists, increases quantity.
- Default quantity is 1

### `removeFromCart(productId: number): void`
Removes a product completely from the cart by product ID.

### `updateQuantity(productId: number, quantity: number): void`
Updates the quantity of a product in the cart.
- If quantity is 0 or less, removes the product from cart

### `clearCart(): void`
Removes all items from the cart.

### `getCartTotal(): number`
Returns the total price of all items in the cart.

### `getCartItemCount(): number`
Returns the total number of items in the cart (sum of all quantities).

## Example: Product Card with Add to Cart

```tsx
import { useCart } from '../contexts/CartContext';
import { Product } from '../types/product';

function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <div>
      <h3>{product.name}</h3>
      <p>${product.price}</p>
      <button 
        onClick={() => addToCart(product, 1)}
        disabled={!product.inStock}
      >
        {product.inStock ? 'Add to Cart' : 'Out of Stock'}
      </button>
    </div>
  );
}
```

## Example: Cart Summary

```tsx
function CartSummary() {
  const { items, getCartTotal, getCartItemCount } = useCart();

  return (
    <div>
      <h2>Cart ({getCartItemCount()} items)</h2>
      <ul>
        {items.map(item => (
          <li key={item.product.id}>
            {item.product.name} x {item.quantity} = ${item.product.price * item.quantity}
          </li>
        ))}
      </ul>
      <p>Total: ${getCartTotal().toFixed(2)}</p>
    </div>
  );
}
```
