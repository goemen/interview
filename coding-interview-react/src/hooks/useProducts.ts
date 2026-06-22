import { useEffect, useState } from 'react';
import { type ProductsResponse, type ProductFilters } from '../types/product';

export function useProducts(filters?: ProductFilters) {
  const [data, setData] = useState<ProductsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  // TODO 1: Implement data fetching logic here using fetch or axios
  // - Use the filters parameter to construct the query string for the API request
  // - Update the data, loading, and error states based on the API response
  // - Handle any potential errors that may occur during the fetch operation
  useEffect(() => {
    // Build query string from whichever filter values are defined.
    // undefined values are skipped so the API only receives active filters.
    const params = new URLSearchParams();
    if (filters?.category)            params.set("category", filters.category);
    if (filters?.minPrice !== undefined) params.set("minPrice", String(filters.minPrice));
    if (filters?.maxPrice !== undefined) params.set("maxPrice", String(filters.maxPrice));
    if (filters?.inStock !== undefined)  params.set("inStock", String(filters.inStock));
    if (filters?.sortBy)              params.set("sortBy", filters.sortBy);
    if (filters?.order)               params.set("order", filters.order);
    if (filters?.page !== undefined)  params.set("page", String(filters.page));
    if (filters?.limit !== undefined) params.set("limit", String(filters.limit));
 
    const query = params.toString();
    const url = query ? `/api/products?${query}` : "/api/products";
 
    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed: ${res.status}`);
        return res.json();
      })
      .then((json) => setData(json))
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
 
  // Re-fetch whenever any individual filter value changes.
  // Spreading the fields rather than passing the filters object avoids
  // triggering a refetch when the parent re-renders with a new object reference.
  }, [
    filters?.category,
    filters?.minPrice,
    filters?.maxPrice,
    filters?.inStock,
    filters?.sortBy,
    filters?.order,
    filters?.page,
    filters?.limit,
  ]);
  return { data, loading, error };
}
