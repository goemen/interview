# Coding Interview - Product Store Implementation Guide

## Overview

Welcome! This project is a React-based product store with a mock API backend using MSW (Mock Service Worker). Your task is to complete the implementation of the core features by filling in the TODOs throughout the codebase.

**Time Estimate:** 60-90 minutes  
**Tech Stack:** React 19, TypeScript, Vite, MSW (Mock Service Worker)

---

## 🎯 Your Tasks

There are **2 main TODOs** to complete:

1. **TODO 1**: Implement data fetching logic in `useProducts` hook
2. **TODO 2**: Build the product list UI with filters, sorting, and cart integration

---

## 📋 TODO 1: Implement Data Fetching (`useProducts` hook)

**File:** `src/hooks/useProducts.ts`

### Current State
```tsx
export function useProducts(filters?: ProductFilters) {
  const [data, setData] = useState<ProductsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  // TODO 1: Implement data fetching logic here
  
  return { data, loading, error };
}
```

### Requirements

1. **Use `useEffect` to fetch data** when the component mounts or when `filters` change
2. **Build query string** from the `filters` parameter
3. **Make API request** to `/api/products` with query parameters
4. **Update state** appropriately:
   - Set `loading` to `true` before fetching
   - Set `data` with the response
   - Set `error` if request fails
   - Set `loading` to `false` after completion

### API Endpoint

**URL:** `/api/products`

**Query Parameters:**
- `category` - Filter by category (e.g., "electronics", "furniture", "stationery")
- `minPrice` - Minimum price filter (number)
- `maxPrice` - Maximum price filter (number)
- `inStock` - Filter by stock status ("true" or "false")
- `sortBy` - Sort field ("price", "name", or "rating")
- `order` - Sort order ("asc" or "desc")
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 5)

**Response Format:**
```typescript
{
  data: Product[],
  meta: {
    total: number,
    page: number,
    limit: number,
    totalPages: number
  }
}
```

### Example Implementation Pattern

```tsx
useEffect(() => {
  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);

      // Build query string
      const params = new URLSearchParams();
      if (filters?.category) params.append('category', filters.category);
      // ... add other filters
      
      const queryString = params.toString();
      const url = `/api/products${queryString ? `?${queryString}` : ''}`;

      // Fetch data
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const result = await response.json();
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('An error occurred'));
    } finally {
      setLoading(false);
    }
  };

  fetchProducts();
}, [/* dependencies */]);
```

### Testing Your Implementation

**Test in browser console:**
```javascript
// Should return all products (page 1, 5 items)
fetch('/api/products').then(r => r.json()).then(console.log)

// Filter by category
fetch('/api/products?category=electronics').then(r => r.json()).then(console.log)

// Sort by price descending
fetch('/api/products?sortBy=price&order=desc').then(r => r.json()).then(console.log)

// Pagination
fetch('/api/products?page=2&limit=5').then(r => r.json()).then(console.log)
```

### Acceptance Criteria

- ✅ Data loads when component mounts
- ✅ Loading state shows while fetching
- ✅ Error state handles failed requests
- ✅ Hook re-fetches when filters change
- ✅ Query string properly constructed from filters
- ✅ All filter parameters work correctly

---

## 📋 TODO 2: Build Product List UI

**File:** `src/components/ProductList.tsx`

### Current State
```tsx
export function ProductList() {
  const { data, loading, error } = useProducts();

  // TODO 2: Implement the UI for displaying the list of products here
  
  return <>{"Display the list of products here and filtering here"}</>;
}
```

### Requirements

#### 2.1 Display States
1. **Loading State** - Show a loading indicator while `loading === true`
2. **Error State** - Display error message if `error` is present
3. **Empty State** - Handle when `data?.data` is empty
4. **Products Display** - Show products in a grid or list format

#### 2.2 Product Information to Display
For each product, show:
- Product image (`product.imageUrl`)
- Product name (`product.name`)
- Description (`product.description`)
- Price (`product.price`)
- Rating (`product.rating`)
- Stock status (`product.inStock` and `product.stock`)
- Category (`product.category`)

#### 2.3 Filtering UI
Implement controls to filter products:
- **Category dropdown** - Filter by electronics, furniture, stationery, or all
- **Price range** - Min/max price inputs
- **Stock status toggle** - Show in-stock, out-of-stock, or all

#### 2.4 Sorting UI
Implement controls to sort products:
- **Sort by dropdown** - Options: None, Name, Price, Rating
- **Order toggle** - Ascending ↑ or Descending ↓

#### 2.5 Pagination
Implement pagination controls:
- **Previous/Next buttons**
- **Page indicator** - "Page X of Y"
- **Item count display** - "Showing 1-5 of 20 products"

#### 2.6 Cart Integration
Add "Add to Cart" button for each product:
```tsx
import { useCart } from "../contexts/CartContext";

const { addToCart } = useCart();

<button onClick={() => addToCart(product, 1)}>
  Add to Cart
</button>
```

### Example UI Structure

```tsx
export function ProductList() {
  const [filters, setFilters] = useState<ProductFilters>({
    page: 1,
    limit: 5,
    order: 'asc',
  });

  const { data, loading, error } = useProducts(filters);
  const { addToCart } = useCart();

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  if (!data?.data.length) return <div>No products found</div>;

  return (
    <div>
      {/* Filters Section */}
      <div className="filters">
        <select onChange={(e) => setFilters({...filters, category: e.target.value})}>
          <option value="">All Categories</option>
          <option value="electronics">Electronics</option>
          {/* ... */}
        </select>
      </div>

      {/* Products Grid */}
      <div className="products-grid">
        {data.data.map(product => (
          <div key={product.id} className="product-card">
            <img src={product.imageUrl} alt={product.name} />
            <h3>{product.name}</h3>
            <p>${product.price}</p>
            <button onClick={() => addToCart(product, 1)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="pagination">
        <button onClick={() => setFilters({...filters, page: filters.page - 1})}>
          Previous
        </button>
        <span>Page {data.meta.page} of {data.meta.totalPages}</span>
        <button onClick={() => setFilters({...filters, page: filters.page + 1})}>
          Next
        </button>
      </div>
    </div>
  );
}
```

### Acceptance Criteria

- ✅ Products display in a grid/list layout
- ✅ All product information is visible
- ✅ Loading state shows while fetching
- ✅ Error state displays errors
- ✅ Category filter works
- ✅ Price range filter works
- ✅ Stock status filter works
- ✅ Sorting by name/price/rating works
- ✅ Sort order (asc/desc) toggles
- ✅ Pagination controls work
- ✅ "Add to Cart" buttons work
- ✅ Cart count updates in header when products added

---

## 🛠️ Available Resources

### Type Definitions

**Product Interface** (`src/types/product.ts`):
```typescript
interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  stock: number;
  rating: number;
  description: string;
  imageUrl: string;
  inStock: boolean;
}
```

**ProductFilters Interface**:
```typescript
interface ProductFilters {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  sortBy?: 'price' | 'name' | 'rating';
  order?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}
```

### Cart Context API

**Import:**
```tsx
import { useCart } from '../contexts/CartContext';
```

**Available Methods:**
```typescript
const {
  items,              // CartItem[] - All items in cart
  addToCart,          // (product: Product, quantity?: number) => void
  removeFromCart,     // (productId: number) => void
  updateQuantity,     // (productId: number, quantity: number) => void
  clearCart,          // () => void
  getCartTotal,       // () => number - Total price
  getCartItemCount    // () => number - Total items count
} = useCart();
```

**Example Usage:**
```tsx
// Add product to cart
addToCart(product, 1);

// Get cart count for display
const itemCount = getCartItemCount(); // Used in Header
```

### Mock Data

The mock API includes **20 products** across 3 categories:
- **Electronics**: Mouse, Keyboard, Hub, Headphones, Webcam, SSD, Flash Drive
- **Furniture**: Desk Lamp, Office Chair, Standing Desk, Monitor Stand, Desk Organizer, Laptop Stand, Cable Box
- **Stationery**: Notebooks, Gel Pens, Sticky Notes, Highlighters, Whiteboard Markers, Paper Clips

---

## 🧪 Testing Your Work

### 1. Start the Development Server
```bash
npm run dev
```
Visit: http://localhost:5173/

### 2. Manual Testing Checklist

**Data Fetching:**
- [ ] Products load on initial page load
- [ ] Loading spinner appears during fetch
- [ ] Products display after loading completes

**Filtering:**
- [ ] Category filter shows only selected category
- [ ] Price filters work (min and max)
- [ ] Stock filter shows in-stock/out-of-stock correctly
- [ ] Multiple filters work together

**Sorting:**
- [ ] Sort by name (A-Z and Z-A)
- [ ] Sort by price (low to high and high to low)
- [ ] Sort by rating (low to high and high to low)

**Pagination:**
- [ ] Page 1 shows products 1-5
- [ ] Page 2 shows products 6-10
- [ ] Previous button disabled on page 1
- [ ] Next button disabled on last page
- [ ] Page indicator shows correct page numbers

**Cart:**
- [ ] Clicking "Add to Cart" increases cart count in header
- [ ] Cart badge shows correct count
- [ ] Cart badge appears when count > 0
- [ ] Multiple products can be added

### 3. Browser DevTools Testing

Open DevTools Network tab and verify:
- [ ] Requests to `/api/products` are intercepted by MSW
- [ ] Query parameters are correctly appended to URL
- [ ] Response status is 200
- [ ] Response contains correct filtered/sorted data

### 4. Console Testing

Test API directly in browser console:
```javascript
// Test basic fetch
fetch('/api/products').then(r => r.json()).then(console.log)

// Test category filter
fetch('/api/products?category=electronics').then(r => r.json()).then(console.log)

// Test sorting
fetch('/api/products?sortBy=price&order=desc').then(r => r.json()).then(console.log)

// Test pagination
fetch('/api/products?page=2&limit=5').then(r => r.json()).then(console.log)

// Test multiple filters
fetch('/api/products?category=electronics&minPrice=50&maxPrice=200&sortBy=price').then(r => r.json()).then(console.log)
```

---

## 💡 Tips & Best Practices

### State Management
- Use `useState` for filter state in `ProductList`
- Reset page to 1 when filters change
- Properly type all state with TypeScript

### Error Handling
- Handle network errors gracefully
- Display user-friendly error messages
- Provide retry mechanisms if needed

### User Experience
- Disable buttons when appropriate (e.g., Previous on page 1)
- Show loading states for better feedback
- Disable "Add to Cart" for out-of-stock items
- Use semantic HTML elements

### Code Quality
- Use TypeScript types properly
- Extract reusable components if needed
- Keep components focused and readable
- Add comments for complex logic

### Performance
- Memoize expensive computations if needed
- Avoid unnecessary re-renders
- Use proper dependency arrays in `useEffect`

---

## 📚 Additional Documentation

- **Cart API Reference**: See `CART_API.md` for detailed cart usage examples
- **MSW Documentation**: https://mswjs.io/docs/
- **React Documentation**: https://react.dev/

---

## ✅ Completion Checklist

Before submitting, ensure:

- [ ] TODO 1: `useProducts` hook fetches data correctly
- [ ] TODO 1: All filter parameters are implemented
- [ ] TODO 1: Loading and error states work
- [ ] TODO 2: Products display in a clear layout
- [ ] TODO 2: All product information is visible
- [ ] TODO 2: Category filter implemented
- [ ] TODO 2: Price range filter implemented
- [ ] TODO 2: Stock status filter implemented
- [ ] TODO 2: Sorting by name/price/rating implemented
- [ ] TODO 2: Sort order toggle implemented
- [ ] TODO 2: Pagination implemented
- [ ] TODO 2: "Add to Cart" buttons work
- [ ] Header cart count updates correctly
- [ ] No TypeScript errors
- [ ] No console errors
- [ ] Code is clean and readable

---

## 🆘 Need Help?

### Common Issues

**Q: Products not loading?**  
A: Check that MSW is initialized in `main.tsx` and the dev server is running.

**Q: Filters not working?**  
A: Verify you're passing filters to `useProducts()` and updating the filters state when UI changes.

**Q: Cart count not updating?**  
A: Make sure you've imported and used `useCart()` hook correctly.

**Q: TypeScript errors?**  
A: Check that you're using the correct type imports from `../types/product`.

### Debug Commands

```bash
# Check if MSW is running
# You should see "[MSW] Mocking enabled" in console

# View all available scripts
npm run

# Check for errors
npm run lint
```

---

## 🎓 Evaluation Criteria

Your implementation will be evaluated on:

1. **Functionality** (40%)
   - All features work as specified
   - Edge cases handled properly
   - No bugs or errors

2. **Code Quality** (30%)
   - Clean, readable code
   - Proper TypeScript usage
   - Good component structure
   - Appropriate state management

3. **User Experience** (20%)
   - Intuitive UI
   - Responsive design
   - Good loading states
   - Clear error messages

4. **Best Practices** (10%)
   - React hooks used correctly
   - Proper error handling
   - Performance considerations
   - Accessibility basics

---

Good luck! 🚀
