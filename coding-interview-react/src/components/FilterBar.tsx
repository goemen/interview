import { memo } from "react";
import type { ProductFilters } from "../types/product";

export const PAGE_SIZE_OPTIONS = [10, 25, 50];

export interface FilterBarProps {
  categories: string[];
  category: string;
  minPrice: string;
  maxPrice: string;
  inStockOnly: boolean;
  minRating: number;
  sortBy: ProductFilters["sortBy"];
  order: ProductFilters["order"];
  limit: number;
  onCategory: (v: string) => void;
  onMinPrice: (v: string) => void;
  onMaxPrice: (v: string) => void;
  onInStock: (v: boolean) => void;
  onMinRating: (v: number) => void;
  onSortBy: (v: ProductFilters["sortBy"]) => void;
  onOrder: (v: ProductFilters["order"]) => void;
  onLimit: (v: number) => void;
}

const inputStyle = {
  padding: "6px 10px",
  fontSize: "13px",
  fontFamily: "var(--sans)",
  color: "var(--text-h)",
  background: "var(--bg)",
  border: "1px solid var(--border)",
  borderRadius: "6px",
  width: "100%",
};

const labelStyle = {
  display: "flex" as const,
  flexDirection: "column" as const,
  gap: "4px",
  fontSize: "12px",
  color: "var(--text)",
};

// The sort fields available to the user, mapped to the values the API expects
const SORT_OPTIONS: { label: string; value: NonNullable<ProductFilters["sortBy"]> }[] = [
  { label: "Name",        value: "name"   },
  { label: "Price",       value: "price"  },
  { label: "Star rating", value: "rating" },
  { label: "Category",    value: "category" },
];

// Component for controlling the filters and sort order applied to the product list
export const FilterBar = memo(function FilterBar({
  categories,
  category,
  minPrice,
  maxPrice,
  inStockOnly,
  minRating,
  sortBy,
  order,
  limit,
  onCategory,
  onMinPrice,
  onMaxPrice,
  onInStock,
  onMinRating,
  onSortBy,
  onOrder,
  onLimit,
}: FilterBarProps) {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap" as const,
        gap: "12px",
        padding: "16px 24px",
        borderBottom: "1px solid var(--border)",
        alignItems: "flex-end",
      }}
    >
      {/* Category dropdown — options built from unique categories in the data */}
      <label style={labelStyle}>
        Category
        <select value={category} onChange={(e) => onCategory(e.target.value)} style={inputStyle}>
          <option value="">All</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </label>

      {/* Min price input */}
      <label style={labelStyle}>
        Min price
        <input
          type="number"
          min={0}
          placeholder="0"
          value={minPrice}
          onChange={(e) => onMinPrice(e.target.value)}
          style={{ ...inputStyle, width: "80px" }}
        />
      </label>

      {/* Max price input */}
      <label style={labelStyle}>
        Max price
        <input
          type="number"
          min={0}
          placeholder="Any"
          value={maxPrice}
          onChange={(e) => onMaxPrice(e.target.value)}
          style={{ ...inputStyle, width: "80px" }}
        />
      </label>

      {/* Min rating — "X stars & up" logic; 0 means no filter applied */}
      <label style={labelStyle}>
        Min rating
        <select
          value={minRating}
          onChange={(e) => onMinRating(Number(e.target.value))}
          style={{ ...inputStyle, width: "110px" }}
        >
          <option value={0}>Any</option>
          {[1, 2, 3, 4, 5].map((star) => (
            <option key={star} value={star}>{star}★ & up</option>
          ))}
        </select>
      </label>

      {/* Sort field — what to sort by */}
      <label style={labelStyle}>
        Sort by
        <select
          value={sortBy ?? ""}
          onChange={(e) => onSortBy((e.target.value as ProductFilters["sortBy"]) || undefined)}
          style={{ ...inputStyle, width: "120px" }}
        >
          <option value="">Default</option>
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </label>

      {/* Sort direction — only shown when a sort field is selected */}
      {sortBy && (
        <label style={labelStyle}>
          Order
          <select
            value={order ?? "asc"}
            onChange={(e) => onOrder(e.target.value as ProductFilters["order"])}
            style={{ ...inputStyle, width: "90px" }}
          >
            <option value="asc">Asc</option>
            <option value="desc">Desc</option>
          </select>
        </label>
      )}

      {/* In-stock checkbox — hides out-of-stock products when checked */}
      <label style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", color: "var(--text)", paddingBottom: "6px", cursor: "pointer" }}>
        <input
          type="checkbox"
          checked={inStockOnly}
          onChange={(e) => onInStock(e.target.checked)}
        />
        In stock only
      </label>

      {/* Per-page selector — marginLeft auto pushes it to the far right */}
      <label style={{ ...labelStyle, marginLeft: "auto" }}>
        Per page
        <select
          value={limit}
          onChange={(e) => onLimit(Number(e.target.value))}
          style={{ ...inputStyle, width: "80px" }}
        >
          {PAGE_SIZE_OPTIONS.map((n) => (
            <option key={n} value={n}>{n}</option>
          ))}
        </select>
      </label>
    </div>
  );
});
