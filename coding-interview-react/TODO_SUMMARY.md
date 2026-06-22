# TODO Summary - Quick Reference

## Overview
This coding interview project has **2 main TODOs** for candidates to complete.

---

## TODO 1: Data Fetching Hook ⭐️⭐️⭐️

**File:** `src/hooks/useProducts.ts`  
**Difficulty:** Medium  
**Time:** 15-20 minutes

### What's Missing
The `useProducts` hook returns empty data. Candidates must implement:
- `useEffect` to fetch data from `/api/products`
- Query string construction from `filters` parameter
- State updates for `data`, `loading`, and `error`
- Re-fetch when filters change

### Key Points to Test
```tsx
export function useProducts(filters?: ProductFilters) {
  const [data, setData] = useState<ProductsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  // TODO 1: Implement data fetching logic here using fetch or axios
  // - Use the filters parameter to construct the query string for the API request
  // - Update the data, loading, and error states based on the API response
  // - Handle any potential errors that may occur during the fetch operation

  return { data, loading, error };
}
```

### Expected Implementation
- Build URLSearchParams from filters object
- Fetch from `/api/products?{queryString}`
- Handle loading state before/after fetch
- Handle errors with try/catch
- Update data state with response
- useEffect dependencies include all filter values

### API Reference
- **Endpoint:** `/api/products`
- **Filters:** `category`, `minPrice`, `maxPrice`, `inStock`, `sortBy`, `order`, `page`, `limit`
- **Response:** `{ data: Product[], meta: { total, page, limit, totalPages } }`

---

## TODO 2: Product List UI ⭐️⭐️⭐️⭐️⭐️

**File:** `src/components/ProductList.tsx`  
**Difficulty:** Medium-Hard  
**Time:** 40-60 minutes

### What's Missing
The component only shows placeholder text. Candidates must build:

1. **Display Logic**
   - Loading state UI
   - Error state UI
   - Products grid/list layout
   - Product cards with all info (image, name, price, rating, stock, category)

2. **Filter Controls**
   - Category dropdown (all, electronics, furniture, stationery)
   - Price range inputs (min/max)
   - Stock status toggle (all, in-stock, out-of-stock)

3. **Sorting Controls**
   - Sort by dropdown (none, name, price, rating)
   - Order toggle button (asc/desc)

4. **Pagination**
   - Previous/Next buttons
   - Page indicator (Page X of Y)
   - Item count (Showing 1-5 of 20)
   - Disabled states on boundaries

5. **Cart Integration**
   - "Add to Cart" button on each product
   - Use `useCart()` hook
   - Call `addToCart(product, 1)`
   - Disable button for out-of-stock items

### Key Points to Test
```tsx
export function ProductList() {
  const { data, loading, error } = useProducts();

  // TODO 2: Implement the UI for displaying the list of products here
  // - Display a loading indicator when the data is being fetched
  // - Display an error message if there was an error fetching the data
  // - Display the list of products in a user-friendly format (e.g., grid or list)
  // - Include relevant product information such as name, price, category, and rating
  // - Implement filtering options for the user to filter products by category, price range, and stock status
  // - Implement sorting options for the user to sort products by price, name, or rating
  // - Handle pagination if the API supports it, allowing users to navigate through multiple pages of products
  // - Add "Add to Cart" buttons for each product using: addToCart(product, quantity)

  return <>{"Display the list of products here and filtering here"}</>;
}
```

### Expected Implementation
- Manage filter state with `useState<ProductFilters>`
- Pass filters to `useProducts(filters)`
- Reset page to 1 when other filters change
- Render conditional UI based on loading/error/data states
- Build filter UI that updates state
- Build sort UI that updates state
- Build pagination UI that updates page
- Import and use `useCart()` hook
- Add click handlers to add products to cart

### Cart Integration Example
```tsx
import { useCart } from "../contexts/CartContext";

const { addToCart } = useCart();

<button onClick={() => addToCart(product, 1)} disabled={!product.inStock}>
  {product.inStock ? 'Add to Cart' : 'Out of Stock'}
</button>
```

---

## Additional TODOs (Optional/Already Connected)

### Header Component
**File:** `src/components/Header.tsx`  
**Status:** ⚠️ Has TODO comments but functionality is already implemented

The Header component has TODO comments about connecting to cart state, but the actual implementation using `useCart()` may or may not be complete depending on the version. Check if:
```tsx
const { getCartItemCount } = useCart();
const cartItemCount = getCartItemCount();
```
is present. If not, this is a bonus task.

---

## Testing Checklist

### Functionality Tests
- [ ] Products load on mount
- [ ] Loading spinner appears
- [ ] Products display after loading
- [ ] Category filter works
- [ ] Price min/max filter works
- [ ] Stock status filter works
- [ ] Sort by name/price/rating works
- [ ] Sort order toggle works
- [ ] Pagination Previous/Next works
- [ ] Page boundaries handled (disabled buttons)
- [ ] Add to Cart increases header count
- [ ] Out of stock items can't be added

### Code Quality
- [ ] No TypeScript errors
- [ ] No console errors/warnings
- [ ] Clean, readable code
- [ ] Proper component structure
- [ ] Good variable naming
- [ ] Comments where helpful

### User Experience
- [ ] Clear loading states
- [ ] Clear error messages
- [ ] Intuitive UI controls
- [ ] Responsive design (bonus)
- [ ] Accessible markup (bonus)

---

## Evaluation Rubric

### TODO 1: Data Fetching (30 points)
- **API Integration (10 pts)**: Correctly fetches from `/api/products`
- **Filter Implementation (10 pts)**: Query string built properly from filters
- **State Management (5 pts)**: Loading, error, data states updated correctly
- **Error Handling (5 pts)**: Try/catch and error state management

### TODO 2: Product List UI (70 points)
- **Display Logic (15 pts)**: Loading, error, empty, and data states
- **Product Cards (10 pts)**: All product info displayed clearly
- **Filtering (15 pts)**: Category, price, stock filters work
- **Sorting (10 pts)**: Sort by name/price/rating with order toggle
- **Pagination (10 pts)**: Previous/Next, page indicator, boundaries
- **Cart Integration (10 pts)**: Add to cart buttons work, count updates

### Bonus Points (10 points)
- **Code Quality**: Exceptional code organization and clarity
- **UI/UX**: Outstanding user interface and experience
- **Performance**: Optimization techniques used
- **Accessibility**: ARIA labels, keyboard navigation
- **Testing**: Wrote tests (if time permits)

---

## Common Issues & Hints

### Issue: "Products not loading"
**Hint:** Check browser console for errors. MSW should show "[MSW] Mocking enabled". Verify fetch URL is correct.

### Issue: "Filters don't work"
**Hint:** Make sure filters state is being passed to `useProducts(filters)` and state updates trigger re-render.

### Issue: "Cart count doesn't update"
**Hint:** Verify CartProvider wraps the app in `main.tsx` and `useCart()` is imported correctly.

### Issue: "TypeScript errors with types"
**Hint:** Import types with `type` keyword: `import { type Product } from '../types/product'`

### Issue: "Pagination broken"
**Hint:** Check `data.meta` for totalPages and ensure page boundaries are respected.

---

## Time Management Guide

**For a 90-minute interview:**
- 0-5 min: Read requirements, understand codebase
- 5-25 min: Implement TODO 1 (data fetching)
- 25-30 min: Test TODO 1, verify API works
- 30-70 min: Implement TODO 2 (UI, filters, sorting, pagination)
- 70-85 min: Implement cart integration
- 85-90 min: Final testing and cleanup

**For a 60-minute interview:**
- Skip price range filter
- Simplify pagination (just Previous/Next, no page count)
- Focus on core functionality first, polish later

---

## Quick Commands

```bash
# Start dev server
npm run dev

# Test in browser console
fetch('/api/products').then(r => r.json()).then(console.log)
fetch('/api/products?category=electronics').then(r => r.json()).then(console.log)

# Check for errors
npm run lint
```

---

## Files Overview

| File | Purpose | Status |
|------|---------|--------|
| `src/hooks/useProducts.ts` | Data fetching hook | ❌ TODO 1 |
| `src/components/ProductList.tsx` | Main product list UI | ❌ TODO 2 |
| `src/components/Header.tsx` | Cart button header | ✅ Pre-built |
| `src/contexts/CartContext.tsx` | Cart state management | ✅ Pre-built |
| `src/mocks/handlers.ts` | MSW API handlers | ✅ Pre-built |
| `src/mocks/data/products.ts` | Mock product data (20 items) | ✅ Pre-built |
| `src/types/product.ts` | TypeScript interfaces | ✅ Pre-built |

---

## Expected Output

When complete, the application should:
1. Display a grid of products with images, names, prices, ratings
2. Have working filter dropdowns and inputs
3. Have working sort controls
4. Have working pagination with proper disabled states
5. Allow adding products to cart
6. Show cart count in header badge
7. Handle loading and error states gracefully
8. Have no TypeScript or console errors
