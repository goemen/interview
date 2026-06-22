import { http, HttpResponse } from 'msw';
import { mockProducts } from './data/products';
import { type ProductsResponse } from '../types/product';

export const handlers = [
  http.get('/api/products', ({ request }) => {
    const url = new URL(request.url);
    
    // Parse query parameters
    const category = url.searchParams.get('category');
    const minPrice = url.searchParams.get('minPrice');
    const maxPrice = url.searchParams.get('maxPrice');
    const inStockParam = url.searchParams.get('inStock');
    const sortBy = url.searchParams.get('sortBy') as 'price' | 'name' | 'rating' | null;
    const order = url.searchParams.get('order') as 'asc' | 'desc' | null || 'asc';
    const page = parseInt(url.searchParams.get('page') || '1', 10);
    const limit = parseInt(url.searchParams.get('limit') || '5', 10);

    let filteredProducts = [...mockProducts];

    // Apply filters
    if (category) {
      filteredProducts = filteredProducts.filter(
        (product) => product.category.toLowerCase() === category.toLowerCase()
      );
    }

    if (minPrice) {
      const min = parseFloat(minPrice);
      filteredProducts = filteredProducts.filter((product) => product.price >= min);
    }

    if (maxPrice) {
      const max = parseFloat(maxPrice);
      filteredProducts = filteredProducts.filter((product) => product.price <= max);
    }

    if (inStockParam !== null) {
      const inStock = inStockParam === 'true';
      filteredProducts = filteredProducts.filter((product) => product.inStock === inStock);
    }

    // Apply sorting
    if (sortBy) {
      filteredProducts.sort((a, b) => {
        let comparison = 0;
        
        switch (sortBy) {
          case 'price':
            comparison = a.price - b.price;
            break;
          case 'name':
            comparison = a.name.localeCompare(b.name);
            break;
          case 'rating':
            comparison = a.rating - b.rating;
            break;
          default:
            comparison = a.id - b.id;
        }

        return order === 'desc' ? -comparison : comparison;
      });
    }

    // Calculate pagination
    const total = filteredProducts.length;
    const totalPages = Math.ceil(total / limit);
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedProducts = filteredProducts.slice(startIndex, endIndex);

    const response: ProductsResponse = {
      data: paginatedProducts,
      meta: {
        total,
        page,
        limit,
        totalPages,
      },
    };

    return HttpResponse.json(response);
  }),
];
