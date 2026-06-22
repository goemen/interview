import { useState } from 'react';
import { type ProductsResponse, type ProductFilters } from '../types/product';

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
