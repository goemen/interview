import { useState } from "react";
import { useProducts } from "../hooks/useProducts";
import { ProductCard } from "./ProductCard";
import { FilterBar } from "./FilterBar";
import type { Product, ProductFilters } from "../types/product";

import { PAGE_SIZE_OPTIONS } from './FilterBar';

// Renders the product grid, or an empty state if no results came back.
function ProductGrid({ products }: { products: Product[] }) {
  if (products.length === 0) {
    return (
      <p style={{ padding: "48px 24px", textAlign: "center", color: "var(--text)", fontSize: "14px" }}>
        No products match your filters.
      </p>
    );
  }

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "20px", padding: "24px" }}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}


// Pagination controls — renders page buttons between prev/next arrows.
// Receives meta from the API response so it always reflects the true page count.
function Pagination({
  page,
  totalPages,
  onPage,
}: {
  page: number;
  totalPages: number;
  onPage: (p: number) => void;
}) {
  if (totalPages <= 1) return null;

  const buttonStyle = (active: boolean, disabled: boolean) => ({
    padding: "6px 11px",
    fontSize: "13px",
    fontFamily: "var(--sans)",
    borderRadius: "6px",
    border: "1px solid var(--border)",
    background: active ? "var(--accent)" : "var(--bg)",
    color: active ? "#fff" : disabled ? "var(--text)" : "var(--text-h)",
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.4 : 1,
  });

  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "6px", padding: "0 24px 24px" }}>
      {/* Previous page */}
      <button
        style={buttonStyle(false, page === 1)}
        disabled={page === 1}
        onClick={() => onPage(page - 1)}
      >
        ←
      </button>

      {/* Page number buttons */}
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
        <button
          key={p}
          style={buttonStyle(p === page, false)}
          onClick={() => onPage(p)}
        >
          {p}
        </button>
      ))}

      {/* Next page */}
      <button
        style={buttonStyle(false, page === totalPages)}
        disabled={page === totalPages}
        onClick={() => onPage(page + 1)}
      >
        →
      </button>
    </div>
  );
}

export function ProductList() {
  // Filter state
  const [category, setCategory]       = useState("");
  const [minPrice, setMinPrice]       = useState("");
  const [maxPrice, setMaxPrice]       = useState("");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [minRating, setMinRating]     = useState(0);
  const [sortBy, setSortBy]           = useState<ProductFilters["sortBy"]>(undefined);
  const [order, setOrder]             = useState<ProductFilters["order"]>("asc");
  // Page resets to 1 whenever a filter changes — handled in each setter below
  const [page, setPage]               = useState(1);
  // Default to the first option (10); resets page to 1 when changed
  const [limit, setLimit]             = useState(PAGE_SIZE_OPTIONS[0]);

  // Wrap each filter setter so changing any filter resets to page 1,
  // preventing the user from landing on a page that no longer exists.
  const handleFilter = <T,>(setter: (v: T) => void) => (v: T) => {
    setter(v);
    setPage(1);
  };

  const { data, loading, error } = useProducts({
    category:  category || undefined,
    minPrice:  minPrice ? parseFloat(minPrice) : undefined,
    maxPrice:  maxPrice ? parseFloat(maxPrice) : undefined,
    inStock:   inStockOnly || undefined,
    minRating: minRating > 0 ? minRating : undefined,
    sortBy,
    order:     sortBy ? order : undefined,
    page,
    limit,
  });

  const categories = data?.data
    ? [...new Set(data.data.map((p) => p.category))].sort()
    : [];

  if (loading) {
    return <div style={{ padding: "24px", color: "var(--text)" }}>Loading products...</div>;
  }

  if (error) {
    return <div style={{ padding: "24px", color: "red" }}>Failed to load products: {error.message}</div>;
  }

  if (!data) {
    return <div style={{ padding: "24px", color: "var(--text)" }}>No products found.</div>;
  }

  const { total, totalPages } = data.meta;

  return (
    <div>
      <FilterBar
        categories={categories}
        category={category}
        minPrice={minPrice}
        maxPrice={maxPrice}
        inStockOnly={inStockOnly}
        minRating={minRating}
        sortBy={sortBy}
        order={order}
        onCategory={handleFilter(setCategory)}
        onMinPrice={handleFilter(setMinPrice)}
        onMaxPrice={handleFilter(setMaxPrice)}
        onInStock={handleFilter(setInStockOnly)}
        onMinRating={handleFilter(setMinRating)}
        onSortBy={handleFilter(setSortBy)}
        onOrder={handleFilter(setOrder)}
        limit={limit}
        onLimit={handleFilter(setLimit)}
      />

      {/* Result count from the API meta */}
      <p style={{ margin: 0, padding: "0 24px 12px", fontSize: "13px", color: "var(--text)" }}>
        {total} {total === 1 ? "product" : "products"} found
      </p>

      <ProductGrid products={data.data} />

      <Pagination page={page} totalPages={totalPages} onPage={setPage} />
    </div>
  );
}
