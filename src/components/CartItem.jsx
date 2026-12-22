import { Plus, Minus, Trash2 } from 'lucide-react';

export default function CartItem({ item, onUpdateQty, onRemove }) {
  return (
    <div className="cart-item">
      <img src={item.image} alt={item.name} />

      <div>
        <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--forest-900)' }}>
          {item.name}
        </h3>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: '4px 0 8px' }}>
          Packet Size: <strong>{item.size}</strong> • ₹{item.price} each
        </p>

        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div className="qty-control">
            <button
              type="button"
              aria-label="Decrease quantity"
              onClick={() => onUpdateQty(item.key, item.quantity - 1)}
            >
              <Minus size={14} />
            </button>
            <span>{item.quantity}</span>
            <button
              type="button"
              aria-label="Increase quantity"
              onClick={() => onUpdateQty(item.key, item.quantity + 1)}
            >
              <Plus size={14} />
            </button>
          </div>

          <button
            type="button"
            onClick={() => onRemove(item.key)}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--danger)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              fontSize: '0.84rem',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <Trash2 size={15} /> Remove
          </button>
        </div>
      </div>

      <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--forest-900)' }}>
        ₹{item.price * item.quantity}
      </div>
    </div>
  );
}
