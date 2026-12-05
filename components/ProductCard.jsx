// 3D Product Card Component with mouse-tracking tilt effect
const { useState, useRef, useCallback } = React;

function ProductCard3D({ product, onAddToCart, onViewDetail, accentColor, cardStyle, showGlow, animations }) {
  const cardRef = useRef(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 });
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseMove = useCallback((e) => {
    if (!animations || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateY = ((x - centerX) / centerX) * 12;
    const rotateX = ((centerY - y) / centerY) * 12;
    setRotation({ x: rotateX, y: rotateY });
    setGlowPos({ x: (x / rect.width) * 100, y: (y / rect.height) * 100 });
  }, [animations]);

  const handleMouseLeave = useCallback(() => {
    setRotation({ x: 0, y: 0 });
    setIsHovering(false);
  }, []);

  const handleMouseEnter = useCallback(() => {
    setIsHovering(true);
  }, []);

  const cardBg = cardStyle === 'glass'
    ? 'rgba(26, 26, 36, 0.7)'
    : cardStyle === 'dark'
    ? '#1a1a24'
    : 'linear-gradient(145deg, #1e1e2e, #16161f)';

  const borderColor = cardStyle === 'glass' ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.05)';

  const cardStyleObj = {
    position: 'relative',
    width: '100%',
    background: cardBg,
    backdropFilter: cardStyle === 'glass' ? 'blur(20px)' : 'none',
    WebkitBackdropFilter: cardStyle === 'glass' ? 'blur(20px)' : 'none',
    border: `1px solid ${borderColor}`,
    borderRadius: '20px',
    padding: '24px',
    cursor: 'pointer',
    transform: animations
      ? `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) ${isHovering ? 'translateZ(10px) scale(1.02)' : ''}`
      : 'none',
    transformStyle: 'preserve-3d',
    transition: animations ? 'transform 0.15s ease-out, box-shadow 0.3s ease' : 'none',
    boxShadow: showGlow && isHovering
      ? `0 30px 60px -15px ${accentColor}33, 0 0 40px ${accentColor}11`
      : '0 10px 40px -10px rgba(0,0,0,0.5)',
    overflow: 'hidden',
  };

  const glowLayerStyle = showGlow && isHovering ? {
    position: 'absolute',
    inset: 0,
    borderRadius: '20px',
    background: `radial-gradient(circle at ${glowPos.x}% ${glowPos.y}%, ${accentColor}15 0%, transparent 60%)`,
    pointerEvents: 'none',
    zIndex: 1,
  } : null;

  return (
    <div
      ref={cardRef}
      style={cardStyleObj}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={() => onViewDetail && onViewDetail(product)}
    >
      {glowLayerStyle && <div style={glowLayerStyle} />}

      {/* Product Image */}
      <div style={{
        position: 'relative',
        width: '100%',
        paddingBottom: '100%',
        borderRadius: '12px',
        overflow: 'hidden',
        marginBottom: '20px',
        background: 'linear-gradient(135deg, #12121a 0%, #1a1a28 100%)',
        transform: 'translateZ(30px)',
        transformStyle: 'preserve-3d',
      }}>
        <img
          src={product.image}
          alt={product.name}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: animations ? 'transform 0.5s ease' : 'none',
            transform: isHovering ? 'scale(1.08)' : 'scale(1)',
          }}
        />
        {/* Badge */}
        {product.badge && (
          <div style={{
            position: 'absolute',
            top: '12px',
            left: '12px',
            padding: '6px 12px',
            background: accentColor,
            color: '#0a0a0f',
            fontSize: '11px',
            fontWeight: 600,
            borderRadius: '6px',
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
          }}>
            {product.badge}
          </div>
        )}
        {/* Category tag */}
        <div style={{
          position: 'absolute',
          top: '12px',
          right: '12px',
          padding: '6px 10px',
          background: 'rgba(0,0,0,0.6)',
          backdropFilter: 'blur(10px)',
          color: '#c0c0d0',
          fontSize: '11px',
          fontWeight: 500,
          borderRadius: '6px',
        }}>
          {product.category}
        </div>
      </div>

      {/* Product Info */}
      <div style={{
        transform: 'translateZ(20px)',
        transformStyle: 'preserve-3d',
        position: 'relative',
        zIndex: 2,
      }}>
        <div style={{
          fontSize: '12px',
          color: accentColor,
          fontWeight: 600,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          marginBottom: '6px',
        }}>
          {product.brand}
        </div>
        <h3 style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: '18px',
          fontWeight: 600,
          color: '#f0f0f8',
          marginBottom: '8px',
          lineHeight: 1.3,
        }}>
          {product.name}
        </h3>
        <p style={{
          fontSize: '13px',
          color: '#8a8aa0',
          lineHeight: 1.5,
          marginBottom: '16px',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}>
          {product.description}
        </p>

        {/* Rating */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          marginBottom: '16px',
        }}>
          <div style={{ display: 'flex', gap: '2px' }}>
            {[1, 2, 3, 4, 5].map((i) => (
              <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill={i <= product.rating ? '#fbbf24' : 'none'} stroke={i <= product.rating ? '#fbbf24' : '#3a3a4a'} strokeWidth="2">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            ))}
          </div>
          <span style={{ fontSize: '12px', color: '#8a8aa0' }}>{product.rating}.0 ({product.reviews} 评价)</span>
        </div>

        {/* Price + Add to cart */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
        }}>
          <div>
            <div style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '24px',
              fontWeight: 700,
              color: '#f0f0f8',
            }}>
              ¥{product.price.toLocaleString()}
            </div>
            {product.originalPrice && (
              <div style={{
                fontSize: '13px',
                color: '#6a6a7a',
                textDecoration: 'line-through',
              }}>
                ¥{product.originalPrice.toLocaleString()}
              </div>
            )}
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart && onAddToCart(product);
            }}
            style={{
              padding: '12px 20px',
              background: accentColor,
              color: '#0a0a0f',
              border: 'none',
              borderRadius: '10px',
              fontSize: '13px',
              fontWeight: 600,
              cursor: 'pointer',
              transition: animations ? 'all 0.2s ease' : 'none',
              whiteSpace: 'nowrap',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
            onMouseEnter={(e) => {
              if (animations) {
                e.currentTarget.style.transform = 'scale(1.05)';
                e.currentTarget.style.boxShadow = `0 8px 24px ${accentColor}55`;
              }
            }}
            onMouseLeave={(e) => {
              if (animations) {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = 'none';
              }
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
            加入购物车
          </button>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { ProductCard3D });
