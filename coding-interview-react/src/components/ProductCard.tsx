import React from 'react';
import type { Product } from '../types/product';
import { useCart } from "../contexts/CartContext";

interface ProductCardProps {
    product: Product;
}

// Claude generated visualization for star rating
function StarRating({ rating }: { rating: number }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill={star <= Math.round(rating) ? "var(--accent)" : "none"}
          stroke={star <= Math.round(rating) ? "var(--accent)" : "var(--border)"}
          strokeWidth="1.5"
        >
          <polygon points="7,1 8.8,5.2 13.4,5.6 10,8.6 11,13.2 7,10.8 3,13.2 4,8.6 0.6,5.6 5.2,5.2" />
        </svg>
      ))}
      <span style={{ fontSize: "12px", color: "var(--text)" }}>
        {rating.toFixed(1)}
      </span>
    </div>
  );
}

// Renders all information related to the product and displays it in a mobile friendly card
export function ProductCard({product}: ProductCardProps ) {
    const cart = useCart();
    return (
        <div
        style={{
            background: "var(--bg)",
            borderRadius: "12px",
            overflow: "hidden",
            border: "1px solid var(--border)",
            boxShadow: "none",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gridTemplateRows: "auto auto auto auto",
            transition: "box-shadow 0.2s ease, transform 0.2s ease",
            cursor: "pointer",
            fontFamily: "var(--sans)",
        }}
        >
            {/* Image */}
            <div
                style={{
                gridColumn: "1 / -1",
                position: "relative",
                aspectRatio: "4/3",
                overflow: "hidden",
                background: "var(--code-bg)",
                }}
            >
                <img
                src={product.imageUrl}
                alt={product.name}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                onError={(e) => {
                    (e.target as HTMLImageElement).src =
                    `https://placehold.co/400x300/e2e8f0/94a3b8?text=${encodeURIComponent(product.name)}`;
                }}
                />
                <span
                style={{
                    position: "absolute",
                    top: "10px",
                    left: "10px",
                    background: "var(--accent-bg)",
                    border: "1px solid var(--accent-border)",
                    borderRadius: "20px",
                    padding: "3px 10px",
                    fontSize: "11px",
                    fontWeight: 600,
                    color: "var(--accent)",
                    letterSpacing: "0.02em",
                    textTransform: "uppercase",
                }}
                >
                {product.category}
                </span>
                {!product.inStock && (
                <span
                    style={{
                    position: "absolute",
                    top: "10px",
                    right: "10px",
                    background: "rgba(239,68,68,0.9)",
                    borderRadius: "20px",
                    padding: "3px 10px",
                    fontSize: "11px",
                    fontWeight: 600,
                    color: "#fff",
                    }}
                >
                    Out of stock
                </span>
                )}
            </div>

            {/* Name */}
            <h3
                style={{
                gridColumn: "1 / -1",
                margin: 0,
                padding: "16px 16px 0",
                fontSize: "15px",
                fontWeight: 500,
                color: "var(--text-h)",
                fontFamily: "var(--heading)",
                lineHeight: 1.35,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
                }}
            >
                {product.name}
            </h3>

            {/* Description */}
            <p
                style={{
                gridColumn: "1 / -1",
                margin: 0,
                padding: "8px 16px 0",
                fontSize: "13px",
                color: "var(--text)",
                lineHeight: 1.5,
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
                }}
            >
                {product.description}
            </p>

            {/* Footer row — price, stock, rating, add to cart */}
            <div
                style={{
                gridColumn: "1 / -1",
                display: "flex",
                alignItems: "center",
                padding: "12px 16px 16px",
                borderTop: "1px solid var(--border)",
                marginTop: "12px",
                }}
            >
                <span
                    style={{
                        flex: 1,
                        fontSize: "18px",
                        fontWeight: 700,
                        color: "var(--text-h)",
                        fontFamily: "var(--heading)",
                    }}
                >
                ${product.price.toFixed(2)}
                </span>
 
                <span
                    style={{
                        flex: 1,
                        fontSize: "12px",
                        color: product.inStock ? "var(--accent)" : "var(--text)",
                    }}
                >
                {product.inStock ? `${product.stock} in stock` : "Unavailable"}
                </span>
 
                <div style={{ flex: 1 }}>
                    <StarRating rating={product.rating} />
                </div>
 
                <div style={{ flex: 1, display: "flex", justifyContent: "flex-end" }}>
                    <button
                        disabled={!product.inStock}
                        style={{
                            background: product.inStock ? "var(--accent)" : "var(--border)",
                            color: product.inStock ? "#fff" : "var(--text)",
                            border: "none",
                            borderRadius: "8px",
                            padding: "7px 14px",
                            fontSize: "13px",
                            fontWeight: 600,
                            fontFamily: "var(--sans)",
                            cursor: product.inStock ? "pointer" : "not-allowed",
                            transition: "opacity 0.15s ease",
                        }}
                        onClick={() => cart.addToCart(product)}
                    >
                    Add to cart
                    </button>
                </div>
            </div>
        </div>
    );
}
