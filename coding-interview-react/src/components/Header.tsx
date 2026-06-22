import { useCart } from "../contexts/CartContext";

export function Header() {
    // TODO: Replace this with actual cart item count from state or context
  // const cartItemCount = 1;
  const cart = useCart()

  return (
    <header style={{
      padding: '16px 32px',
      background: '#2c3e50',
      color: 'white',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      marginBottom: '20px',
    }}>
      <div>
        <h1 style={{ margin: 0, fontSize: '24px', fontWeight: 'bold' }}>
          Product Store
        </h1>
      </div>
      
      <div>
        <button
          style={{
            background: '#3498db',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            padding: '10px 20px',
            fontSize: '16px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            position: 'relative',
            transition: 'background 0.2s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#2980b9';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = '#3498db';
          }}
        >
          {/* Shopping cart icon */}
          <svg 
            width="24" 
            height="24" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
          
          <span>Cart</span>
          
          {/* Cart badge - TODO: Update this to show actual cart count */}
          {cart.getCartItemCount() > 0 && (
            <span
              style={{
                position: 'absolute',
                top: '-8px',
                right: '-8px',
                background: '#e74c3c',
                color: 'white',
                borderRadius: '50%',
                width: '24px',
                height: '24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '12px',
                fontWeight: 'bold',
                border: '2px solid #2c3e50',
              }}
            >
              {cart.getCartItemCount() > 99 ? '99+' : cart.getCartItemCount()}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
