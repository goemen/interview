import { useProducts } from "../hooks/useProducts";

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

  return (<>

    {"Display the list of products here and filtering here"}
  </>)
}
