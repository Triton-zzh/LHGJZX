// Main App Component
const { useState, useEffect, useCallback } = React;

// Product data
const PRODUCTS = [
  {
    id: 1,
    brand: 'NEXUS',
    name: 'Nova Pro 无线降噪耳机',
    category: '音频',
    description: '自适应主动降噪，空间音频技术，40小时超长续航，钛金属振膜单元带来极致听感。',
    price: 2999,
    originalPrice: 3599,
    rating: 5,
    reviews: 1284,
    badge: '新品',
    image: '/spark/app/app_17k6cmb2euz/runtime/api/v1/storage/object/bucket_aadlb7p3tzglg_static/static%2Faadlb7ngrrkeq_ve_miaoda',
    features: ['自适应ANC降噪', '空间音频', '40小时续航', '蓝牙5.3', '无线充电'],
    colors: ['#c0c0d0', '#1a1a24', '#22d3ee'],
  },
  {
    id: 2,
    brand: 'NEXUS',
    name: 'Chronos X 智能腕表',
    category: '可穿戴',
    description: '钛合金表身，蓝宝石玻璃镜片，全息显示界面，7天续航，健康监测全面升级。',
    price: 4599,
    originalPrice: null,
    rating: 5,
    reviews: 856,
    badge: '热销',
    image: '/spark/app/app_17k6cmb2euz/runtime/api/v1/storage/object/bucket_aadlb7p3tzglg_static/static%2Faadlb7nuod2ba_ve_miaoda',
    features: ['钛合金表身', '蓝宝石玻璃', '7天续航', 'ECG心电监测', '100+运动模式'],
    colors: ['#8a8aa0', '#2a2a3a', '#6366f1'],
  },
  {
    id: 3,
    brand: 'NEXUS',
    name: 'Sonix Pulse 便携音箱',
    category: '音频',
    description: '360度环绕立体声，RGB律动灯效，IPX7防水，20小时续航，便携出行必备。',
    price: 1299,
    originalPrice: 1599,
    rating: 4,
    reviews: 2103,
    badge: '限时优惠',
    image: '/spark/app/app_17k6cmb2euz/runtime/api/v1/storage/object/bucket_aadlb7p3tzglg_static/static%2Faadlb7n5asqgq_ve_miaoda',
    features: ['360°环绕声', 'RGB灯效', 'IPX7防水', '20小时续航', 'TWS串联'],
    colors: ['#1a1a24', '#22d3ee', '#f472b6'],
  },
  {
    id: 4,
    brand: 'NEXUS',
    name: 'VisionAir AR 智能眼镜',
    category: '智能穿戴',
    description: '轻量化钛合金镜架，全息光波导显示，空间计算能力，重新定义增强现实。',
    price: 6999,
    originalPrice: null,
    rating: 5,
    reviews: 423,
    badge: '旗舰',
    image: '/spark/app/app_17k6cmb2euz/runtime/api/v1/storage/object/bucket_aadlb7p3tzglg_static/static%2Faadlb7nkpv6ig_ve_miaoda',
    features: ['光波导显示', '空间计算', '12小时续航', '手势操控', '1080P摄像'],
    colors: ['#c0c0d0', '#1a1a24', '#6366f1'],
  },
  {
    id: 5,
    brand: 'NEXUS',
    name: 'Orbit 无线充电底座',
    category: '配件',
    description: '三合一无线充电，磁吸对位，15W快充，铝合金机身，桌面美学单品。',
    price: 599,
    originalPrice: 799,
    rating: 4,
    reviews: 3256,
    badge: null,
    image: '/spark/app/app_17k6cmb2euz/runtime/api/v1/storage/object/bucket_aadlb7p3tzglg_static/static%2Faadlb7ngrrkeq_ve_miaoda',
    features: ['三合一充电', '15W快充', '磁吸对位', '铝合金机身', 'LED指示灯'],
    colors: ['#c0c0d0', '#1a1a24'],
  },
  {
    id: 6,
    brand: 'NEXUS',
    name: 'Flux 机械键盘',
    category: '外设',
    description: '全铝机身，Gasket结构，热插拔轴体，RGB自定义背光，打造极致输入体验。',
    price: 1899,
    originalPrice: null,
    rating: 5,
    reviews: 1567,
    badge: '限量',
    image: '/spark/app/app_17k6cmb2euz/runtime/api/v1/storage/object/bucket_aadlb7p3tzglg_static/static%2Faadlb7n5asqgq_ve_miaoda',
    features: ['全铝机身', 'Gasket结构', '热插拔', 'RGB背光', '三模连接'],
    colors: ['#1a1a24', '#6366f1', '#22d3ee'],
  },
];

const CATEGORIES = ['全部', '音频', '可穿戴', '智能穿戴', '配件', '外设'];

function App({ defaults }) {
  const [t, setTweak] = useTweaks(defaults);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeCategory, setActiveCategory] = useState('全部');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notification, setNotification] = useState(null);

  const accentColor = t.accentColor;
  const primaryColor = t.primaryColor;
  const bgOpacity = t.bgIntensity / 100;

  // Filter products
  const filteredProducts = PRODUCTS.filter(p => {
    const matchCategory = activeCategory === '全部' || p.category === activeCategory;
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        p.brand.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  // Cart functions
  const addToCart = useCallback((product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    showNotification(`${product.name} 已加入购物车`);
  }, []);

  const removeFromCart = useCallback((id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  }, []);

  const updateQty = useCallback((id, delta) => {
    setCart(prev => prev.map(item => {
      if (item.id !== id) return item;
      const newQty = item.qty + delta;
      return newQty > 0 ? { ...item, qty: newQty } : item;
    }).filter(item => item.qty > 0));
  }, []);

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  const showNotification = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 2500);
  };

  // Ambient background
  const bgStyle = {
    position: 'fixed',
    inset: 0,
    zIndex: 0,
    opacity: bgOpacity,
    background: `
      radial-gradient(ellipse 800px 600px at 10% -10%, ${primaryColor}22 0%, transparent 60%),
      radial-gradient(ellipse 600px 500px at 90% 10%, ${accentColor}18 0%, transparent 55%),
      radial-gradient(ellipse 700px 700px at 50% 100%, ${primaryColor}15 0%, transparent 60%),
      #0a0a0f
    `,
  };

  return (
    <div style={{ position: 'relative', minHeight: '100vh', zIndex: 1 }}>
      {/* Ambient Background */}
      <div style={bgStyle} />

      {/* Navbar */}
      <Navbar
        cartCount={cartCount}
        onCartClick={() => setCartOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        mobileMenuOpen={mobileMenuOpen}
        onMobileMenuToggle={() => setMobileMenuOpen(!mobileMenuOpen)}
        accentColor={accentColor}
        animations={t.animations}
      />

      {/* Main Content */}
      <main style={{ position: 'relative', zIndex: 1 }}>
        {/* Hero Section */}
        <HeroSection
          accentColor={accentColor}
          primaryColor={primaryColor}
          animations={t.animations}
          featuredProduct={PRODUCTS[0]}
          onExplore={() => {
            document.getElementById('products')?.scrollIntoView({ behavior: t.animations ? 'smooth' : 'auto' });
          }}
        />

        {/* Categories + Products */}
        <section id="products" style={{
          maxWidth: '1400px',
          margin: '0 auto',
          padding: '80px 40px',
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            marginBottom: '40px',
            flexWrap: 'wrap',
            gap: '20px',
          }}>
            <div>
              <div style={{
                fontSize: '13px',
                color: accentColor,
                fontWeight: 600,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                marginBottom: '10px',
              }}>
                全部产品
              </div>
              <h2 style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '42px',
                fontWeight: 700,
                color: '#f0f0f8',
                lineHeight: 1.1,
              }}>
                探索未来科技
              </h2>
            </div>

            {/* Category Filter */}
            <div style={{
              display: 'flex',
              gap: '8px',
              flexWrap: 'wrap',
            }}>
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  style={{
                    padding: '8px 18px',
                    background: activeCategory === cat ? accentColor : 'rgba(255,255,255,0.05)',
                    color: activeCategory === cat ? '#0a0a0f' : '#8a8aa0',
                    border: activeCategory === cat ? `1px solid ${accentColor}` : '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '100px',
                    fontSize: '13px',
                    fontWeight: activeCategory === cat ? 600 : 400,
                    cursor: 'pointer',
                    transition: t.animations ? 'all 0.2s ease' : 'none',
                    fontFamily: 'inherit',
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Product Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '28px',
          }}>
            {filteredProducts.map(product => (
              <ProductCard3D
                key={product.id}
                product={product}
                onAddToCart={addToCart}
                onViewDetail={setSelectedProduct}
                accentColor={accentColor}
                cardStyle={t.cardStyle}
                showGlow={t.showGlow}
                animations={t.animations}
              />
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div style={{
              textAlign: 'center',
              padding: '80px 20px',
              color: '#6a6a7a',
            }}>
              <div style={{ fontSize: '48px', marginBottom: '16px', opacity: 0.5 }}>
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ margin: '0 auto' }}>
                  <circle cx="11" cy="11" r="8"></circle>
                  <path d="m21 21-4.35-4.35"></path>
                </svg>
              </div>
              <p style={{ fontSize: '16px' }}>未找到相关产品</p>
            </div>
          )}
        </section>

        {/* Features Section */}
        <FeaturesSection
          accentColor={accentColor}
          primaryColor={primaryColor}
          animations={t.animations}
        />

        {/* Footer */}
        <Footer accentColor={accentColor} />
      </main>

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onRemove={removeFromCart}
        onUpdateQty={updateQty}
        total={cartTotal}
        accentColor={accentColor}
        animations={t.animations}
      />

      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={(p) => {
            addToCart(p);
            setSelectedProduct(null);
          }}
          accentColor={accentColor}
          primaryColor={primaryColor}
          animations={t.animations}
          showGlow={t.showGlow}
        />
      )}

      {/* Notification */}
      {notification && (
        <div style={{
          position: 'fixed',
          top: '24px',
          left: '50%',
          transform: 'translateX(-50%)',
          padding: '12px 24px',
          background: 'rgba(26, 26, 36, 0.95)',
          backdropFilter: 'blur(20px)',
          border: `1px solid ${accentColor}55`,
          borderRadius: '12px',
          color: '#f0f0f8',
          fontSize: '14px',
          fontWeight: 500,
          zIndex: 1000,
          boxShadow: `0 10px 40px rgba(0,0,0,0.4), 0 0 20px ${accentColor}22`,
          animation: t.animations ? 'slideDown 0.3s ease' : 'none',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
        }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
          {notification}
        </div>
      )}

      {/* Tweaks Panel */}
      <TweaksPanel title="风格">
        <TweakSection label="色彩" />
        <TweakColor
          label="强调色"
          value={t.accentColor}
          options={['#22d3ee', '#f472b6', '#34d399', '#fbbf24', '#f87171']}
          onChange={(v) => setTweak('accentColor', v)}
        />
        <TweakColor
          label="主色调"
          value={t.primaryColor}
          options={['#6366f1', '#8b5cf6', '#ec4899', '#06b6d4', '#10b981']}
          onChange={(v) => setTweak('primaryColor', v)}
        />
        <TweakSlider
          label="背景氛围"
          value={t.bgIntensity}
          min={0}
          max={100}
          unit="%"
          onChange={(v) => setTweak('bgIntensity', v)}
        />
        <TweakSection label="卡片" />
        <TweakRadio
          label="卡片风格"
          value={t.cardStyle}
          options={['glass', 'dark', 'gradient']}
          onChange={(v) => setTweak('cardStyle', v)}
        />
        <TweakToggle
          label="光晕效果"
          value={t.showGlow}
          onChange={(v) => setTweak('showGlow', v)}
        />
        <TweakSection label="动效" />
        <TweakToggle
          label="过渡动画"
          value={t.animations}
          onChange={(v) => setTweak('animations', v)}
        />
      </TweaksPanel>

      <style>{`
        @keyframes slideDown {
          from { transform: translateX(-50%) translateY(-20px); opacity: 0; }
          to { transform: translateX(-50%) translateY(0); opacity: 1; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(2deg); }
        }
        @keyframes pulse-glow {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes slideInRight {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        @keyframes rotateSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

// Navbar Component
function Navbar({ cartCount, onCartClick, searchQuery, onSearchChange, mobileMenuOpen, onMobileMenuToggle, accentColor, animations }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['首页', '产品', '新品', '特惠', '关于'];

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 100,
      padding: scrolled ? '12px 40px' : '20px 40px',
      transition: animations ? 'all 0.3s ease' : 'none',
      background: scrolled ? 'rgba(10, 10, 15, 0.85)' : 'transparent',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(255,255,255,0.05)' : '1px solid transparent',
    }}>
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '40px',
      }}>
        {/* Logo */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          cursor: 'pointer',
          flexShrink: 0,
        }}>
          <div style={{
            width: '36px',
            height: '36px',
            background: `linear-gradient(135deg, ${accentColor}, ${accentColor}88)`,
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <span style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '18px',
              fontWeight: 700,
              color: '#0a0a0f',
            }}>N</span>
          </div>
          <span style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '20px',
            fontWeight: 700,
            color: '#f0f0f8',
            letterSpacing: '0.05em',
          }}>
            NEXUS
          </span>
        </div>

        {/* Desktop Nav Links */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '32px',
          flex: 1,
        }}>
          {navLinks.map((link, i) => (
            <a
              key={link}
              href={i === 1 ? '#products' : '#'}
              style={{
                fontSize: '14px',
                color: i === 0 ? '#f0f0f8' : '#8a8aa0',
                textDecoration: 'none',
                fontWeight: i === 0 ? 500 : 400,
                transition: animations ? 'color 0.2s ease' : 'none',
                position: 'relative',
                cursor: 'pointer',
              }}
              onMouseEnter={(e) => { if (animations) e.currentTarget.style.color = accentColor; }}
              onMouseLeave={(e) => { if (animations) e.currentTarget.style.color = i === 0 ? '#f0f0f8' : '#8a8aa0'; }}
            >
              {link}
              {i === 0 && (
                <div style={{
                  position: 'absolute',
                  bottom: '-6px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '4px',
                  height: '4px',
                  borderRadius: '50%',
                  background: accentColor,
                }} />
              )}
            </a>
          ))}
        </div>

        {/* Search + Cart */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
        }}>
          {/* Search */}
          <div style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
          }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6a6a7a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{
              position: 'absolute',
              left: '14px',
              pointerEvents: 'none',
            }}>
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.35-4.35"></path>
            </svg>
            <input
              type="text"
              placeholder="搜索产品..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              style={{
                padding: '10px 14px 10px 38px',
                width: '200px',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '10px',
                color: '#f0f0f8',
                fontSize: '13px',
                outline: 'none',
                fontFamily: 'inherit',
                transition: animations ? 'all 0.2s ease' : 'none',
              }}
              onFocus={(e) => {
                e.target.style.borderColor = accentColor + '88';
                e.target.style.boxShadow = `0 0 0 3px ${accentColor}22`;
              }}
              onBlur={(e) => {
                e.target.style.borderColor = 'rgba(255,255,255,0.1)';
                e.target.style.boxShadow = 'none';
              }}
            />
          </div>

          {/* Cart Button */}
          <button
            onClick={onCartClick}
            style={{
              position: 'relative',
              width: '42px',
              height: '42px',
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '10px',
              color: '#f0f0f8',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: animations ? 'all 0.2s ease' : 'none',
            }}
            onMouseEnter={(e) => {
              if (animations) {
                e.currentTarget.style.borderColor = accentColor + '88';
                e.currentTarget.style.background = accentColor + '15';
              }
            }}
            onMouseLeave={(e) => {
              if (animations) {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
              }
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
            {cartCount > 0 && (
              <span style={{
                position: 'absolute',
                top: '-4px',
                right: '-4px',
                width: '18px',
                height: '18px',
                background: accentColor,
                color: '#0a0a0f',
                borderRadius: '50%',
                fontSize: '11px',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                {cartCount > 9 ? '9+' : cartCount}
              </span>
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={onMobileMenuToggle}
            style={{
              display: 'none',
              width: '42px',
              height: '42px',
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '10px',
              color: '#f0f0f8',
              cursor: 'pointer',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {mobileMenuOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </>
              ) : (
                <>
                  <line x1="3" y1="12" x2="21" y2="12"></line>
                  <line x1="3" y1="6" x2="21" y2="6"></line>
                  <line x1="3" y1="18" x2="21" y2="18"></line>
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div style={{
          display: 'none',
          padding: '20px 40px',
          borderTop: '1px solid rgba(255,255,255,0.05)',
          marginTop: '16px',
          flexDirection: 'column',
          gap: '16px',
        }}>
          {navLinks.map(link => (
            <a key={link} href="#" style={{
              fontSize: '16px',
              color: '#c0c0d0',
              textDecoration: 'none',
              padding: '8px 0',
            }}>
              {link}
            </a>
          ))}
        </div>
      )}

      {/* Responsive styles */}
      <style>{`
        @media (max-width: 900px) {
          nav { padding: 16px 20px !important; }
          nav > div > div:nth-child(2) { display: none !important; }
          nav > div > div:nth-child(3) > div:first-of-type { display: none !important; }
          nav button[style*="display: none"] { display: flex !important; }
        }
        @media (max-width: 480px) {
          nav { padding: 12px 16px !important; }
        }
      `}</style>
    </nav>
  );
}

// Hero Section
function HeroSection({ accentColor, primaryColor, animations, featuredProduct, onExplore }) {
  return (
    <section style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      padding: '120px 40px 80px',
      maxWidth: '1400px',
      margin: '0 auto',
      position: 'relative',
    }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '60px',
        alignItems: 'center',
        width: '100%',
      }}>
        {/* Left - Text */}
        <div>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 16px',
            background: `${accentColor}15`,
            border: `1px solid ${accentColor}33`,
            borderRadius: '100px',
            marginBottom: '24px',
          }}>
            <span style={{
              width: '8px',
              height: '8px',
              background: accentColor,
              borderRadius: '50%',
              animation: animations ? 'pulse-glow 2s ease-in-out infinite' : 'none',
            }}></span>
            <span style={{
              fontSize: '13px',
              color: accentColor,
              fontWeight: 500,
            }}>
              2024 全新系列发布
            </span>
          </div>

          <h1 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '64px',
            fontWeight: 700,
            color: '#f0f0f8',
            lineHeight: 1.05,
            marginBottom: '24px',
          }}>
            探索
            <span style={{
              background: `linear-gradient(135deg, ${accentColor} 0%, ${primaryColor} 100%)`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}> 未来科技 </span>
            <br />
            触手可及
          </h1>

          <p style={{
            fontSize: '18px',
            color: '#8a8aa0',
            lineHeight: 1.7,
            marginBottom: '40px',
            maxWidth: '480px',
          }}>
            NEXUS 致力于打造下一代智能硬件产品。从音频到可穿戴，每一件产品都融合了尖端科技与极致设计。
          </p>

          <div style={{
            display: 'flex',
            gap: '16px',
            flexWrap: 'wrap',
          }}>
            <button
              onClick={onExplore}
              style={{
                padding: '16px 32px',
                background: accentColor,
                color: '#0a0a0f',
                border: 'none',
                borderRadius: '12px',
                fontSize: '15px',
                fontWeight: 600,
                cursor: 'pointer',
                fontFamily: 'inherit',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                transition: animations ? 'all 0.3s ease' : 'none',
                boxShadow: `0 10px 40px ${accentColor}44`,
              }}
              onMouseEnter={(e) => {
                if (animations) {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = `0 16px 50px ${accentColor}66`;
                }
              }}
              onMouseLeave={(e) => {
                if (animations) {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = `0 10px 40px ${accentColor}44`;
                }
              }}
            >
              立即探索
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>
            <button
              style={{
                padding: '16px 32px',
                background: 'transparent',
                color: '#f0f0f8',
                border: '1px solid rgba(255,255,255,0.2)',
                borderRadius: '12px',
                fontSize: '15px',
                fontWeight: 500,
                cursor: 'pointer',
                fontFamily: 'inherit',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                transition: animations ? 'all 0.3s ease' : 'none',
              }}
              onMouseEnter={(e) => {
                if (animations) {
                  e.currentTarget.style.borderColor = accentColor + '88';
                  e.currentTarget.style.background = accentColor + '10';
                }
              }}
              onMouseLeave={(e) => {
                if (animations) {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
                  e.currentTarget.style.background = 'transparent';
                }
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="5 3 19 12 5 21 5 3"></polygon>
              </svg>
              观看介绍
            </button>
          </div>

          {/* Stats */}
          <div style={{
            display: 'flex',
            gap: '48px',
            marginTop: '60px',
            paddingTop: '40px',
            borderTop: '1px solid rgba(255,255,255,0.08)',
          }}>
            <div>
              <div style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '32px',
                fontWeight: 700,
                color: '#f0f0f8',
              }}>
                50K+
              </div>
              <div style={{ fontSize: '13px', color: '#6a6a7a', marginTop: '4px' }}>
                满意用户
              </div>
            </div>
            <div>
              <div style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '32px',
                fontWeight: 700,
                color: '#f0f0f8',
              }}>
                200+
              </div>
              <div style={{ fontSize: '13px', color: '#6a6a7a', marginTop: '4px' }}>
                产品型号
              </div>
            </div>
            <div>
              <div style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '32px',
                fontWeight: 700,
                color: accentColor,
              }}>
                4.9
              </div>
              <div style={{ fontSize: '13px', color: '#6a6a7a', marginTop: '4px' }}>
                用户评分
              </div>
            </div>
          </div>
        </div>

        {/* Right - Product Display */}
        <div style={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          {/* Glow Ring */}
          <div style={{
            position: 'absolute',
            width: '450px',
            height: '450px',
            borderRadius: '50%',
            background: `radial-gradient(circle, ${accentColor}22 0%, transparent 70%)`,
            filter: 'blur(40px)',
            zIndex: 0,
            animation: animations ? 'pulse-glow 4s ease-in-out infinite' : 'none',
          }} />

          {/* Rotating Ring */}
          <div style={{
            position: 'absolute',
            width: '400px',
            height: '400px',
            borderRadius: '50%',
            border: `1px solid ${accentColor}22`,
            animation: animations ? 'rotateSlow 30s linear infinite' : 'none',
          }}>
            <div style={{
              position: 'absolute',
              top: '-3px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '6px',
              height: '6px',
              background: accentColor,
              borderRadius: '50%',
              boxShadow: `0 0 10px ${accentColor}`,
            }} />
          </div>

          {/* Product Image */}
          <div style={{
            position: 'relative',
            zIndex: 1,
            width: '400px',
            height: '400px',
            animation: animations ? 'float 6s ease-in-out infinite' : 'none',
          }}>
            <img
              src={featuredProduct.image}
              alt={featuredProduct.name}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                filter: 'drop-shadow(0 30px 60px rgba(0,0,0,0.5))',
              }}
            />
          </div>

          {/* Floating Cards */}
          <div style={{
            position: 'absolute',
            top: '60px',
            right: '-20px',
            padding: '14px 18px',
            background: 'rgba(26, 26, 36, 0.9)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '12px',
            zIndex: 2,
            animation: animations ? 'float 5s ease-in-out 1s infinite' : 'none',
          }}>
            <div style={{ fontSize: '11px', color: '#6a6a7a', marginBottom: '4px' }}>限时优惠</div>
            <div style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: '16px',
              fontWeight: 600,
              color: accentColor,
            }}>
              立减 ¥600
            </div>
          </div>

          <div style={{
            position: 'absolute',
            bottom: '80px',
            left: '-10px',
            padding: '14px 18px',
            background: 'rgba(26, 26, 36, 0.9)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '12px',
            zIndex: 2,
            animation: animations ? 'float 5s ease-in-out 2s infinite' : 'none',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ display: 'flex' }}>
                {[1, 2, 3, 4, 5].map(i => (
                  <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#fbbf24">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                ))}
              </div>
              <span style={{ fontSize: '13px', fontWeight: 600, color: '#f0f0f8' }}>5.0</span>
            </div>
            <div style={{ fontSize: '11px', color: '#6a6a7a', marginTop: '4px' }}>1,284 条评价</div>
          </div>
        </div>
      </div>

      {/* Responsive */}
      <style>{`
        @media (max-width: 1024px) {
          section > div { grid-template-columns: 1fr !important; gap: 40px !important; }
          section > div > div:first-child { order: 2; text-align: center; }
          section > div > div:last-child { order: 1; }
          section > div > div:first-child p { margin: 0 auto 40px; }
          section > div > div:first-child > div:last-of-type { justify-content: center; }
        }
        @media (max-width: 768px) {
          section { padding: 100px 20px 60px !important; }
          h1 { font-size: 40px !important; }
          p { font-size: 16px !important; }
        }
      `}</style>
    </section>
  );
}

// Features Section
function FeaturesSection({ accentColor, primaryColor, animations }) {
  const features = [
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
          <path d="M2 17l10 5 10-5"></path>
          <path d="M2 12l10 5 10-5"></path>
        </svg>
      ),
      title: '3D 沉浸式体验',
      desc: '每款产品均支持 360° 3D 展示，让您在线上也能感受产品的每一处细节。',
    },
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
        </svg>
      ),
      title: '品质保障',
      desc: '全线产品通过严格质检，提供 2 年质保服务，让您购买无忧。',
    },
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
          <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
          <line x1="12" y1="22.08" x2="12" y2="12"></line>
        </svg>
      ),
      title: '免费配送',
      desc: '订单满 ¥500 即可享受全国包邮服务，48 小时内极速发货。',
    },
    {
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"></circle>
          <path d="M12 6v6l4 2"></path>
        </svg>
      ),
      title: '7x24 客服',
      desc: '专业客服团队全天候在线，随时为您解答产品疑问和售后问题。',
    },
  ];

  return (
    <section style={{
      padding: '80px 40px',
      background: 'rgba(26, 26, 36, 0.3)',
      borderTop: '1px solid rgba(255,255,255,0.05)',
      borderBottom: '1px solid rgba(255,255,255,0.05)',
    }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <div style={{
            fontSize: '13px',
            color: accentColor,
            fontWeight: 600,
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            marginBottom: '10px',
          }}>
            为什么选择我们
          </div>
          <h2 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '36px',
            fontWeight: 700,
            color: '#f0f0f8',
          }}>
            极致体验，从选购开始
          </h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '28px',
        }}>
          {features.map((f, i) => (
            <div
              key={i}
              style={{
                padding: '32px 28px',
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: '16px',
                transition: animations ? 'all 0.3s ease' : 'none',
              }}
              onMouseEnter={(e) => {
                if (animations) {
                  e.currentTarget.style.borderColor = accentColor + '44';
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.background = accentColor + '08';
                }
              }}
              onMouseLeave={(e) => {
                if (animations) {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.background = 'rgba(255,255,255,0.02)';
                }
              }}
            >
              <div style={{
                width: '56px',
                height: '56px',
                background: `${accentColor}15`,
                border: `1px solid ${accentColor}33`,
                borderRadius: '14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: accentColor,
                marginBottom: '20px',
              }}>
                {f.icon}
              </div>
              <h3 style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '18px',
                fontWeight: 600,
                color: '#f0f0f8',
                marginBottom: '10px',
              }}>
                {f.title}
              </h3>
              <p style={{
                fontSize: '14px',
                color: '#8a8aa0',
                lineHeight: 1.6,
              }}>
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Footer
function Footer({ accentColor }) {
  return (
    <footer style={{
      padding: '60px 40px 30px',
      background: '#07070a',
      borderTop: '1px solid rgba(255,255,255,0.05)',
    }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1fr 1fr',
          gap: '48px',
          marginBottom: '48px',
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
              <div style={{
                width: '36px',
                height: '36px',
                background: `linear-gradient(135deg, ${accentColor}, ${accentColor}88)`,
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <span style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: '18px',
                  fontWeight: 700,
                  color: '#0a0a0f',
                }}>N</span>
              </div>
              <span style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '20px',
                fontWeight: 700,
                color: '#f0f0f8',
              }}>
                NEXUS
              </span>
            </div>
            <p style={{
              fontSize: '14px',
              color: '#6a6a7a',
              lineHeight: 1.6,
              maxWidth: '320px',
            }}>
              探索未来科技，触手可及。NEXUS 致力于为用户提供最前沿的智能硬件产品与服务。
            </p>
          </div>

          {[
            { title: '产品', items: ['耳机系列', '智能手表', '智能眼镜', '配件周边'] },
            { title: '支持', items: ['帮助中心', '保修政策', '退换货', '联系客服'] },
            { title: '关于', items: ['品牌故事', '新闻动态', '招贤纳士', '合作伙伴'] },
          ].map(section => (
            <div key={section.title}>
              <h4 style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '14px',
                fontWeight: 600,
                color: '#f0f0f8',
                marginBottom: '16px',
              }}>
                {section.title}
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {section.items.map(item => (
                  <li key={item}>
                    <a href="#" style={{
                      fontSize: '13px',
                      color: '#6a6a7a',
                      textDecoration: 'none',
                      transition: 'color 0.2s ease',
                    }}>
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div style={{
          paddingTop: '24px',
          borderTop: '1px solid rgba(255,255,255,0.05)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
        }}>
          <p style={{ fontSize: '13px', color: '#4a4a5a' }}>
            © 2024 NEXUS. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: '24px' }}>
            {['隐私政策', '服务条款', 'Cookie 设置'].map(item => (
              <a key={item} href="#" style={{
                fontSize: '13px',
                color: '#4a4a5a',
                textDecoration: 'none',
              }}>
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// Cart Drawer
function CartDrawer({ isOpen, onClose, cart, onRemove, onUpdateQty, total, accentColor, animations }) {
  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.6)',
          zIndex: 200,
          backdropFilter: 'blur(4px)',
          animation: animations ? 'fadeIn 0.3s ease' : 'none',
        }}
      />

      {/* Drawer */}
      <div style={{
        position: 'fixed',
        top: 0,
        right: 0,
        width: '420px',
        maxWidth: '100vw',
        height: '100vh',
        background: '#12121a',
        borderLeft: '1px solid rgba(255,255,255,0.08)',
        zIndex: 201,
        display: 'flex',
        flexDirection: 'column',
        animation: animations ? 'slideInRight 0.3s ease' : 'none',
      }}>
        {/* Header */}
        <div style={{
          padding: '24px',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <h3 style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '20px',
            fontWeight: 600,
            color: '#f0f0f8',
          }}>
            购物车 ({cart.length})
          </h3>
          <button
            onClick={onClose}
            style={{
              width: '36px',
              height: '36px',
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '8px',
              color: '#8a8aa0',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        {/* Cart Items */}
        <div style={{
          flex: 1,
          overflowY: 'auto',
          padding: '20px 24px',
        }}>
          {cart.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '60px 20px',
              color: '#6a6a7a',
            }}>
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" style={{ margin: '0 auto 16px', opacity: 0.5 }}>
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
              <p style={{ fontSize: '15px' }}>购物车是空的</p>
              <p style={{ fontSize: '13px', marginTop: '8px' }}>快去选购心仪的产品吧</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {cart.map(item => (
                <div key={item.id} style={{
                  display: 'flex',
                  gap: '16px',
                  padding: '16px',
                  background: 'rgba(255,255,255,0.03)',
                  borderRadius: '12px',
                  border: '1px solid rgba(255,255,255,0.06)',
                }}>
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{
                      width: '72px',
                      height: '72px',
                      borderRadius: '8px',
                      objectFit: 'cover',
                      background: '#1a1a24',
                    }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{
                      fontSize: '11px',
                      color: accentColor,
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      marginBottom: '4px',
                    }}>
                      {item.brand}
                    </div>
                    <div style={{
                      fontSize: '14px',
                      fontWeight: 500,
                      color: '#f0f0f8',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      marginBottom: '8px',
                    }}>
                      {item.name}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        background: 'rgba(255,255,255,0.05)',
                        borderRadius: '8px',
                        padding: '2px',
                      }}>
                        <button
                          onClick={() => onUpdateQty(item.id, -1)}
                          style={{
                            width: '28px',
                            height: '28px',
                            background: 'transparent',
                            border: 'none',
                            color: '#8a8aa0',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontSize: '16px',
                            fontWeight: 600,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          -
                        </button>
                        <span style={{
                          fontSize: '13px',
                          color: '#f0f0f8',
                          fontWeight: 500,
                          minWidth: '20px',
                          textAlign: 'center',
                        }}>
                          {item.qty}
                        </span>
                        <button
                          onClick={() => onUpdateQty(item.id, 1)}
                          style={{
                            width: '28px',
                            height: '28px',
                            background: 'transparent',
                            border: 'none',
                            color: '#8a8aa0',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontSize: '16px',
                            fontWeight: 600,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => onRemove(item.id)}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: '#6a6a7a',
                          cursor: 'pointer',
                          padding: '4px',
                        }}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="3 6 5 6 21 6"></polyline>
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                        </svg>
                      </button>
                    </div>
                  </div>
                  <div style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: '16px',
                    fontWeight: 600,
                    color: '#f0f0f8',
                  }}>
                    ¥{(item.price * item.qty).toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div style={{
            padding: '24px',
            borderTop: '1px solid rgba(255,255,255,0.08)',
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '20px',
            }}>
              <span style={{ fontSize: '14px', color: '#8a8aa0' }}>合计</span>
              <span style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '28px',
                fontWeight: 700,
                color: '#f0f0f8',
              }}>
                ¥{total.toLocaleString()}
              </span>
            </div>
            <button style={{
              width: '100%',
              padding: '16px',
              background: accentColor,
              color: '#0a0a0f',
              border: 'none',
              borderRadius: '12px',
              fontSize: '15px',
              fontWeight: 600,
              cursor: 'pointer',
              fontFamily: 'inherit',
              transition: animations ? 'all 0.2s ease' : 'none',
            }}>
              去结算
            </button>
            <button
              onClick={onClose}
              style={{
                width: '100%',
                padding: '14px',
                marginTop: '10px',
                background: 'transparent',
                color: '#8a8aa0',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '12px',
                fontSize: '14px',
                cursor: 'pointer',
                fontFamily: 'inherit',
              }}
            >
              继续购物
            </button>
          </div>
        )}
      </div>
    </>
  );
}

// Product Detail Modal
function ProductDetailModal({ product, onClose, onAddToCart, accentColor, primaryColor, animations, showGlow }) {
  const [selectedColor, setSelectedColor] = useState(0);
  const [qty, setQty] = useState(1);
  const [rotateY, setRotateY] = useState(0);
  const imageRef = useRef(null);

  const handleImageMouseMove = (e) => {
    if (!animations || !imageRef.current) return;
    const rect = imageRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percent = (x / rect.width - 0.5) * 2;
    setRotateY(percent * 30);
  };

  useEffect(() => {
    const handleEsc = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', handleEsc);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <>
      <div
        onClick={onClose}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.75)',
          zIndex: 300,
          backdropFilter: 'blur(10px)',
          animation: animations ? 'fadeIn 0.3s ease' : 'none',
        }}
      />

      <div style={{
        position: 'fixed',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '90vw',
        maxWidth: '1000px',
        maxHeight: '90vh',
        background: '#12121a',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: '24px',
        zIndex: 301,
        overflow: 'hidden',
        animation: animations ? 'scaleIn 0.3s ease' : 'none',
        boxShadow: showGlow ? `0 50px 100px -20px ${accentColor}22` : '0 50px 100px -20px rgba(0,0,0,0.5)',
      }}>
        {/* Close button */}
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            width: '40px',
            height: '40px',
            background: 'rgba(255,255,255,0.1)',
            border: 'none',
            borderRadius: '50%',
            color: '#f0f0f8',
            cursor: 'pointer',
            zIndex: 10,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: animations ? 'all 0.2s ease' : 'none',
          }}
          onMouseEnter={(e) => { if (animations) e.currentTarget.style.background = 'rgba(255,255,255,0.2)'; }}
          onMouseLeave={(e) => { if (animations) e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          minHeight: '500px',
        }}>
          {/* Image side */}
          <div
            ref={imageRef}
            style={{
              position: 'relative',
              background: `radial-gradient(circle at center, ${accentColor}15 0%, transparent 70%), #0a0a0f`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '40px',
              overflow: 'hidden',
            }}
            onMouseMove={handleImageMouseMove}
            onMouseLeave={() => setRotateY(0)}
          >
            {/* Rotating ring */}
            <div style={{
              position: 'absolute',
              width: '300px',
              height: '300px',
              borderRadius: '50%',
              border: `1px dashed ${accentColor}33`,
              animation: animations ? 'rotateSlow 20s linear infinite' : 'none',
            }} />

            <img
              src={product.image}
              alt={product.name}
              style={{
                width: '100%',
                maxWidth: '350px',
                objectFit: 'contain',
                transform: animations ? `perspective(800px) rotateY(${rotateY}deg)` : 'none',
                transition: animations ? 'transform 0.1s ease-out' : 'none',
                filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.4))',
              }}
            />

            {/* 360 hint */}
            <div style={{
              position: 'absolute',
              bottom: '24px',
              left: '50%',
              transform: 'translateX(-50%)',
              padding: '8px 16px',
              background: 'rgba(0,0,0,0.6)',
              backdropFilter: 'blur(10px)',
              borderRadius: '100px',
              fontSize: '12px',
              color: '#c0c0d0',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.2"></path>
              </svg>
              拖动查看 3D 效果
            </div>
          </div>

          {/* Info side */}
          <div style={{
            padding: '40px',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
          }}>
            <div>
              <div style={{
                fontSize: '12px',
                color: accentColor,
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: '8px',
              }}>
                {product.brand} · {product.category}
              </div>
              <h2 style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: '28px',
                fontWeight: 700,
                color: '#f0f0f8',
                lineHeight: 1.2,
                marginBottom: '12px',
              }}>
                {product.name}
              </h2>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ display: 'flex', gap: '2px' }}>
                  {[1, 2, 3, 4, 5].map(i => (
                    <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill={i <= product.rating ? '#fbbf24' : 'none'} stroke={i <= product.rating ? '#fbbf24' : '#3a3a4a'} strokeWidth="2">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  ))}
                </div>
                <span style={{ fontSize: '13px', color: '#8a8aa0' }}>
                  {product.rating}.0 ({product.reviews} 条评价)
                </span>
              </div>
            </div>

            <p style={{
              fontSize: '14px',
              color: '#8a8aa0',
              lineHeight: 1.7,
            }}>
              {product.description}
            </p>

            {/* Features */}
            <div>
              <div style={{
                fontSize: '13px',
                fontWeight: 600,
                color: '#c0c0d0',
                marginBottom: '12px',
              }}>
                核心特性
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {product.features.map((feat, i) => (
                  <span key={i} style={{
                    padding: '6px 12px',
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: '100px',
                    fontSize: '12px',
                    color: '#c0c0d0',
                  }}>
                    {feat}
                  </span>
                ))}
              </div>
            </div>

            {/* Colors */}
            <div>
              <div style={{
                fontSize: '13px',
                fontWeight: 600,
                color: '#c0c0d0',
                marginBottom: '12px',
              }}>
                颜色选择
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                {product.colors.map((color, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedColor(i)}
                    style={{
                      width: '36px',
                      height: '36px',
                      background: color,
                      borderRadius: '50%',
                      border: selectedColor === i ? `2px solid ${accentColor}` : '2px solid transparent',
                      cursor: 'pointer',
                      outline: selectedColor === i ? `2px solid ${accentColor}44` : 'none',
                      outlineOffset: '2px',
                      transition: animations ? 'all 0.2s ease' : 'none',
                      boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.3)',
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <div style={{
                fontSize: '13px',
                fontWeight: 600,
                color: '#c0c0d0',
                marginBottom: '12px',
              }}>
                数量
              </div>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                background: 'rgba(255,255,255,0.05)',
                borderRadius: '10px',
                padding: '4px',
              }}>
                <button
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  style={{
                    width: '36px',
                    height: '36px',
                    background: 'transparent',
                    border: 'none',
                    color: '#8a8aa0',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '18px',
                    fontWeight: 600,
                  }}
                >
                  -
                </button>
                <span style={{
                  minWidth: '40px',
                  textAlign: 'center',
                  fontSize: '15px',
                  fontWeight: 500,
                  color: '#f0f0f8',
                }}>
                  {qty}
                </span>
                <button
                  onClick={() => setQty(qty + 1)}
                  style={{
                    width: '36px',
                    height: '36px',
                    background: 'transparent',
                    border: 'none',
                    color: '#8a8aa0',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '18px',
                    fontWeight: 600,
                  }}
                >
                  +
                </button>
              </div>
            </div>

            {/* Price + CTA */}
            <div style={{ marginTop: 'auto', paddingTop: '20px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px', marginBottom: '16px' }}>
                <span style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: '32px',
                  fontWeight: 700,
                  color: '#f0f0f8',
                }}>
                  ¥{product.price.toLocaleString()}
                </span>
                {product.originalPrice && (
                  <span style={{
                    fontSize: '16px',
                    color: '#6a6a7a',
                    textDecoration: 'line-through',
                  }}>
                    ¥{product.originalPrice.toLocaleString()}
                  </span>
                )}
              </div>
              <div style={{ display: 'flex', gap: '12px' }}>
                <button
                  onClick={() => {
                    for (let i = 0; i < qty; i++) onAddToCart(product);
                  }}
                  style={{
                    flex: 1,
                    padding: '16px 24px',
                    background: accentColor,
                    color: '#0a0a0f',
                    border: 'none',
                    borderRadius: '12px',
                    fontSize: '15px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    transition: animations ? 'all 0.2s ease' : 'none',
                  }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="9" cy="21" r="1"></circle>
                    <circle cx="20" cy="21" r="1"></circle>
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                  </svg>
                  加入购物车
                </button>
                <button style={{
                  width: '52px',
                  height: '52px',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '12px',
                  color: '#8a8aa0',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

Object.assign(window, { App });
