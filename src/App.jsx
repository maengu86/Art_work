import { useMemo, useState } from 'react';
import {
  CalendarDays,
  ChevronLeft,
  Circle,
  CircleCheckBig,
  Heart,
  LayoutGrid,
  MessageCircle,
  Minus,
  Plus,
  Search,
  Send,
  ShoppingCart,
  UserRound,
} from 'lucide-react';
import { useEffect } from 'react';

const categories = [
  {
    id: 'jewelry',
    title: 'Jewelry',
    subtitle: 'silver ring class',
    tone: 'pink',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'furniture',
    title: 'Furniture',
    subtitle: 'wood furniture class',
    tone: 'lavender',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'leather',
    title: 'Leather',
    subtitle: 'leather craft class',
    tone: 'mint',
    image: 'https://images.unsplash.com/photo-1511405946472-a37e3b5ccd47?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'ceramic',
    title: 'Ceramic',
    subtitle: 'pottery object class',
    tone: 'banana',
    image: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'textile',
    title: 'Textile',
    subtitle: 'fabric craft class',
    tone: 'pink',
    image: 'https://images.unsplash.com/photo-1534889156217-d643df14f14a?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'wood',
    title: 'Wood',
    subtitle: 'wood object class',
    tone: 'lavender',
    image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=900&q=80',
  },
];

const productsByCategory = {
  jewelry: [
    {
      id: 'silverRing',
      name: 'silver ring',
      price: 47000,
      tone: 'pink',
      type: 'Ring',
      ingredient: 'silver',
      image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=80',
      detail: 'custom size ring with workshop engraving option.',
    },
    {
      id: 'pearlNecklace',
      name: 'pearl necklace',
      price: 64000,
      tone: 'lavender',
      type: 'Necklace',
      ingredient: 'freshwater pearl',
      image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=80',
      detail: 'handmade pearl necklace for class sample and order.',
    },
    {
      id: 'charmBracelet',
      name: 'charm bracelet',
      price: 52000,
      tone: 'banana',
      type: 'Bracelet',
      ingredient: 'silver charm',
      image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=80',
      detail: 'bracelet kit with selectable handmade charm parts.',
    },
  ],
  furniture: [
    {
      id: 'couch',
      name: 'couch',
      price: 347000,
      tone: 'pink',
      type: 'Sofa',
      ingredient: 'fabric, timber',
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80',
      detail: 'custom couch order connected to wood furniture class.',
    },
    {
      id: 'cabinet',
      name: 'cabinet',
      price: 881000,
      tone: 'lavender',
      type: 'Storage',
      ingredient: 'oak',
      image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80',
      detail: 'made-to-order cabinet with finish consult included.',
    },
    {
      id: 'dressingTable',
      name: 'dressing table',
      price: 169000,
      tone: 'mint',
      type: 'Table',
      ingredient: 'birch',
      image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=900&q=80',
      detail: 'compact dressing table for class planning and order.',
    },
  ],
  leather: [
    {
      id: 'leatherBackpack',
      name: 'leather backpack',
      price: 128000,
      tone: 'mint',
      type: 'Bag',
      ingredient: 'cow leather',
      image: 'https://images.unsplash.com/photo-1511405946472-a37e3b5ccd47?auto=format&fit=crop&w=900&q=80',
      detail: 'leather backpack with strap and pocket customization.',
    },
    {
      id: 'cardWallet',
      name: 'card wallet',
      price: 39000,
      tone: 'pink',
      type: 'Wallet',
      ingredient: 'vegetable leather',
      image: 'https://images.unsplash.com/photo-1613852348851-df1739db8201?auto=format&fit=crop&w=900&q=80',
      detail: 'beginner leather class wallet with edge finishing.',
    },
    {
      id: 'keyHolder',
      name: 'key holder',
      price: 29000,
      tone: 'banana',
      type: 'Accessory',
      ingredient: 'leather, brass',
      image: 'https://images.unsplash.com/photo-1622560480654-d96214fdc887?auto=format&fit=crop&w=900&q=80',
      detail: 'small leather accessory for same-day workshop order.',
    },
  ],
  ceramic: [
    {
      id: 'ceramicMug',
      name: 'ceramic mug',
      price: 43000,
      tone: 'banana',
      type: 'Mug',
      ingredient: 'white clay',
      image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=900&q=80',
      detail: 'hand-shaped mug with glaze color selection and firing schedule.',
    },
    {
      id: 'objectVase',
      name: 'object vase',
      price: 76000,
      tone: 'pink',
      type: 'Vase',
      ingredient: 'stoneware',
      image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=900&q=80',
      detail: 'small object vase made with slab building and matte glaze.',
    },
    {
      id: 'plateSet',
      name: 'plate set',
      price: 68000,
      tone: 'lavender',
      type: 'Plate',
      ingredient: 'porcelain',
      image: 'https://images.unsplash.com/photo-1590422749897-47036da0b0ff?auto=format&fit=crop&w=900&q=80',
      detail: 'two-piece plate set for table styling and handmade dining class.',
    },
  ],
  textile: [
    {
      id: 'quiltCushion',
      name: 'quilt cushion',
      price: 58000,
      tone: 'pink',
      type: 'Cushion',
      ingredient: 'cotton',
      image: 'https://images.unsplash.com/photo-1600166898405-da9535204843?auto=format&fit=crop&w=900&q=80',
      detail: 'quilted cushion with color block fabric and inner filling option.',
    },
    {
      id: 'linenBag',
      name: 'linen bag',
      price: 49000,
      tone: 'mint',
      type: 'Bag',
      ingredient: 'linen',
      image: 'https://images.unsplash.com/photo-1523381294911-8d3cead13475?auto=format&fit=crop&w=900&q=80',
      detail: 'daily linen bag with handle length and pocket customization.',
    },
    {
      id: 'fabricPoster',
      name: 'fabric poster',
      price: 37000,
      tone: 'banana',
      type: 'Poster',
      ingredient: 'canvas fabric',
      image: 'https://images.unsplash.com/photo-1528756514091-dee5ecaa3278?auto=format&fit=crop&w=900&q=80',
      detail: 'fabric poster class with stencil layout and stitched finishing.',
    },
  ],
  wood: [
    {
      id: 'woodTray',
      name: 'wood tray',
      price: 62000,
      tone: 'lavender',
      type: 'Tray',
      ingredient: 'walnut',
      image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=900&q=80',
      detail: 'walnut tray with oil finishing and rounded edge workshop.',
    },
    {
      id: 'deskShelf',
      name: 'desk shelf',
      price: 118000,
      tone: 'banana',
      type: 'Shelf',
      ingredient: 'birch plywood',
      image: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=900&q=80',
      detail: 'compact desk shelf with adjustable divider and finish consult.',
    },
    {
      id: 'stoolKit',
      name: 'stool kit',
      price: 94000,
      tone: 'mint',
      type: 'Stool',
      ingredient: 'ash wood',
      image: 'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=900&q=80',
      detail: 'beginner stool kit with sanding, assembly, and color oil option.',
    },
  ],
};

const cartItems = Object.values(productsByCategory).flat();

const designers = [
  { id: 'lee', name: 'Lee Jaehun', className: '# Furniture Class', tone: 'pink' },
  { id: 'ken', name: 'Ken', className: '# Leather Class', tone: 'lavender' },
  { id: 'zeus', name: 'Zeus', className: '# Furniture Class', tone: 'mint' },
  { id: 'jade', name: 'Jade Studio', className: '# Wood Class', tone: 'banana' },
];

const orders = [
  { id: 'order #21421', date: 'February 16, 2016', item: 'thornwood', count: '1 pcs', price: 347000 },
  { id: 'order #21421', date: 'February 16, 2016', item: 'Mellby', count: '3 pcs', price: 2644000 },
  { id: 'order #89134', date: 'January 30, 2016', item: 'Micke', count: '5 pcs', price: 721050 },
  { id: 'order #89134', date: 'January 30, 2016', item: 'Nockeby', count: '1 pcs', price: 196630 },
];

const mypageTabs = [
  { id: 'purchases', label: 'purchase history', icon: ShoppingCart },
  { id: 'classes', label: 'class schedule', icon: CalendarDays },
  { id: 'chats', label: 'designer chat', icon: MessageCircle },
];

const formatWon = (value) => `\u20a9 ${value.toLocaleString('ko-KR')}`;
const fallbackImage =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160"><rect width="160" height="160" fill="%23f1f1f1"/><path d="M42 104h76v10H42zM50 72h60v28H50zM58 58h44v10H58z" fill="%23cfcfcf"/></svg>';

const navGroups = {
  popular: 'popular',
  product: 'popular',
  designer: 'designer',
  consult: 'designer',
  cart: 'cart',
  checkout: 'cart',
  orders: 'cart',
  mypage: 'mypage',
  class: 'mypage',
};

function AppBar({ title, accent = 'pink', action, leading }) {
  return (
    <header className="app-bar">
      <div className="app-bar-row">
        <div className="bar-leading">{leading || <span className="bar-placeholder" />}</div>
        <strong className={`app-title ${accent}`}>{title}</strong>
        <div className="bar-action">{action}</div>
      </div>
    </header>
  );
}

function DesignerAvatar({ designer, size = 'normal' }) {
  return (
    <span className={`designer-avatar-icon ${designer.tone} ${size}`} aria-hidden="true">
      <UserRound size={size === 'large' ? 34 : 22} />
    </span>
  );
}

function BottomNav({ activeScreen, setActiveScreen }) {
  const items = [
    { id: 'popular', label: 'products', icon: LayoutGrid },
    { id: 'designer', label: 'designer', icon: Heart },
    { id: 'cart', label: 'cart', icon: ShoppingCart },
    { id: 'mypage', label: 'my page', icon: UserRound },
  ];
  const activeTab = navGroups[activeScreen] || activeScreen;

  return (
    <nav className="bottom-nav" aria-label="app navigation">
      {items.map((item) => {
        const Icon = item.icon;
        const selected = activeTab === item.id;
        return (
          <button
            type="button"
            key={item.id}
            className={selected ? 'active' : ''}
            onClick={() => setActiveScreen(item.id)}
            aria-label={item.label}
          >
            <Icon size={19} />
          </button>
        );
      })}
    </nav>
  );
}

function Splash({ setActiveScreen }) {
  const openMain = () => setActiveScreen('popular');

  return (
    <section
      className="screen splash render-page"
      role="button"
      tabIndex={0}
      onClick={openMain}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') openMain();
      }}
    >
      <button type="button" className="logo-lockup" aria-label="open app">
        <span>MAENGRAH</span>
        <span>ART</span>
        <span>WORKSHOP</span>
      </button>
    </section>
  );
}

function Popular({ setActiveScreen, openCategory }) {
  const featuredCategories = categories.slice(0, 5);

  const renderLookbookCard = (category, index) => (
    <button
      type="button"
      className={`home-category-tile home-tile-${index + 1} ${category.tone}`}
      key={`lookbook-${category.id}`}
      onClick={() => openCategory(category.id)}
    >
      <img src={category.image} alt="" />
      <div>
        <span>{String(index + 1).padStart(2, '0')}</span>
        <strong>{category.title}</strong>
        <small>{category.subtitle}</small>
      </div>
    </button>
  );

  return (
    <section className="screen">
      <AppBar
        title="product"
        accent="mint"
        action={<span className="bar-placeholder" />}
      />
      <main className="screen-body home-screen">
        <section className="home-draft-panel home-category-board home-category-center">
          {featuredCategories.map((category, index) => (
            renderLookbookCard(category, index)
          ))}
        </section>
      </main>
      <BottomNav activeScreen="popular" setActiveScreen={setActiveScreen} />
    </section>
  );
}

function Product({ selectedCategory, setActiveScreen, addToCart }) {
  const products = productsByCategory[selectedCategory] || productsByCategory.jewelry;
  const category = categories.find((item) => item.id === selectedCategory) || categories[0];
  const [selectedProductId, setSelectedProductId] = useState(products[0]?.id);
  const [cartModalItem, setCartModalItem] = useState(null);
  const featuredProduct = products.find((product) => product.id === selectedProductId) || products[0];

  useEffect(() => {
    setSelectedProductId(products[0]?.id);
  }, [selectedCategory, products]);

  const addProductToCart = (id) => {
    const addedProduct = products.find((product) => product.id === id) || featuredProduct;
    addToCart(id);
    setCartModalItem(addedProduct);
  };

  const openCart = () => {
    setCartModalItem(null);
    setActiveScreen('cart');
  };

  return (
    <section className="screen">
      <AppBar
        title="product"
        accent={category.tone}
        leading={
          <button type="button" className="plain-action" onClick={() => setActiveScreen('popular')} aria-label="back to product list">
            <ChevronLeft size={18} />
          </button>
        }
        action={<span className="bar-placeholder" />}
      />
      <main className="screen-body product-screen">
        <div className="product-gallery">
          <img
            className="main-product"
            src={featuredProduct.image}
            alt={featuredProduct.name}
          />
          <div className="product-thumbs" aria-label="select product image">
            {products.map((product) => (
              <button
                type="button"
                className={product.id === featuredProduct.id ? 'active' : ''}
                key={product.id}
                onClick={() => setSelectedProductId(product.id)}
                aria-label={`select ${product.name}`}
              >
                <img src={product.image} alt="" />
              </button>
            ))}
          </div>
        </div>
        <section className="product-info-grid">
          <div>
            <span>designer</span>
            <strong>Lee Jaehun</strong>
          </div>
          <div>
            <span>lead time</span>
            <strong>3-7 days</strong>
          </div>
          <div>
            <span>pickup</span>
            <strong>studio</strong>
          </div>
        </section>
        <section className="product-list">
          <h2>more {category.title} products</h2>
          {products.map((product) => (
            <article className="product-line" key={product.id}>
              <img src={product.image} alt="" />
              <div>
                <strong>{product.name}</strong>
                <span>{product.type}</span>
                <b>{formatWon(product.price)}</b>
              </div>
              <button type="button" onClick={() => addProductToCart(product.id)} aria-label={`add ${product.name}`}>
                <Plus size={15} />
              </button>
            </article>
          ))}
        </section>
      </main>
      <div className="product-cart-bar">
        <div>
          <span>{featuredProduct.name}</span>
          <strong>{formatWon(featuredProduct.price)}</strong>
        </div>
        <button type="button" onClick={() => addProductToCart(featuredProduct.id)}>
          <ShoppingCart size={17} />
          add to cart
        </button>
      </div>
      {cartModalItem && (
        <div className="add-cart-modal" role="dialog" aria-modal="true" aria-labelledby="add-cart-title">
          <div className="add-cart-card">
            <div className="add-cart-message">
              <strong id="add-cart-title">장바구니에 넣었습니다</strong>
              <span>
                {cartModalItem.name} 상품을 추가했습니다.
                <br />
                계속 쇼핑하거나 장바구니로 이동하세요.
              </span>
            </div>
            <div className="add-cart-actions">
              <button type="button" className="modal-cancel" onClick={() => setCartModalItem(null)}>
                계속 쇼핑
              </button>
              <button type="button" className="modal-confirm" onClick={openCart}>
                장바구니 보기
              </button>
            </div>
          </div>
        </div>
      )}
      <BottomNav activeScreen="product" setActiveScreen={setActiveScreen} />
    </section>
  );
}

function Cart({
  quantities,
  selectedItems,
  changeQuantity,
  toggleCartItem,
  toggleAllCartItems,
  setActiveScreen,
}) {
  const visibleItems = cartItems.filter((item) => quantities[item.id] > 0);
  const selectedVisibleItems = visibleItems.filter((item) => selectedItems[item.id]);
  const allSelected = visibleItems.length > 0 && visibleItems.every((item) => selectedItems[item.id]);
  const total = useMemo(
    () => selectedVisibleItems.reduce((sum, item) => sum + item.price * quantities[item.id], 0),
    [quantities, selectedVisibleItems],
  );

  return (
    <section className="screen">
      <AppBar
        title="cart"
        accent="pink"
        action={<span className="bar-placeholder" />}
      />
      <main className="screen-body cart-screen">
        <label className="select-all-row">
          <input type="checkbox" checked={allSelected} onChange={toggleAllCartItems} disabled={visibleItems.length === 0} />
          {allSelected ? <CircleCheckBig size={20} /> : <Circle size={20} />}
          <span>select all</span>
          <b>{selectedVisibleItems.length} selected</b>
        </label>
        {visibleItems.length === 0 ? (
          <div className="cart-empty">
            <ShoppingCart size={34} />
            <strong>cart is empty</strong>
            <button type="button" onClick={() => setActiveScreen('popular')}>
              go shopping
            </button>
          </div>
        ) : (
          <div className="cart-list-box cart-draft-receipt">
            {visibleItems.map((item) => {
              return (
                <article className={`cart-line ${selectedItems[item.id] ? 'selected' : ''}`} key={item.id}>
                  <label className="cart-check" aria-label={`select ${item.name}`}>
                    <input
                      type="checkbox"
                      checked={Boolean(selectedItems[item.id])}
                      onChange={() => toggleCartItem(item.id)}
                    />
                    {selectedItems[item.id] ? <CircleCheckBig size={20} /> : <Circle size={20} />}
                  </label>
                  <img
                    className="cart-thumb"
                    src={item.image}
                    alt=""
                    onError={(event) => {
                      event.currentTarget.src = fallbackImage;
                    }}
                  />
                  <div className="cart-item-info">
                    <strong>{item.name}</strong>
                    <span>{item.type}</span>
                    <b>{formatWon(item.price)}</b>
                  </div>
                  <div className="quantity">
                    <button type="button" onClick={() => changeQuantity(item.id, -1)} aria-label="decrease">
                      <Minus size={13} />
                    </button>
                    <b>{quantities[item.id]}</b>
                    <button type="button" onClick={() => changeQuantity(item.id, 1)} aria-label="increase">
                      <Plus size={13} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
        <div className="checkout-bar">
          <span>Total</span>
          <strong>{formatWon(total)}</strong>
          <button type="button" onClick={() => setActiveScreen('checkout')} disabled={selectedVisibleItems.length === 0}>
            checkout
          </button>
        </div>
      </main>
      <BottomNav activeScreen="cart" setActiveScreen={setActiveScreen} />
    </section>
  );
}

function Checkout({ quantities, selectedItems, setActiveScreen }) {
  const selectedVisibleItems = cartItems.filter((item) => quantities[item.id] > 0 && selectedItems[item.id]);
  const subtotal = selectedVisibleItems.reduce((sum, item) => sum + item.price * quantities[item.id], 0);
  const points = Math.floor(subtotal * 0.03);
  const total = Math.max(0, subtotal - points);

  return (
    <section className="screen">
      <AppBar
        title="checkout"
        accent="mint"
        action={
          <button type="button" className="plain-action" onClick={() => setActiveScreen('cart')} aria-label="back to cart">
            <ChevronLeft size={18} />
          </button>
        }
      />
      <main className="screen-body checkout-screen">
        <section className="checkout-card">
          <h2>order summary</h2>
          {selectedVisibleItems.length === 0 ? (
            <p className="empty-state">select items in cart</p>
          ) : (
            selectedVisibleItems.map((item) => (
              <div className="checkout-line" key={item.id}>
                <span>{item.name}</span>
                <b>{quantities[item.id]} pcs</b>
                <strong>{formatWon(item.price * quantities[item.id])}</strong>
              </div>
            ))
          )}
        </section>
        <section className="checkout-card delivery-card">
          <h2>delivery</h2>
          <p>이재환</p>
          <p>Palo Alto, California</p>
          <p>designer consult included</p>
        </section>
        <section className="checkout-total">
          <div>
            <span>subtotal</span>
            <strong>{formatWon(subtotal)}</strong>
          </div>
          <div>
            <span>points</span>
            <strong>- {formatWon(points)}</strong>
          </div>
          <div className="grand-total">
            <span>Total</span>
            <strong>{formatWon(total)}</strong>
          </div>
          <button type="button" onClick={() => setActiveScreen('orders')} disabled={selectedVisibleItems.length === 0}>
            place order
          </button>
        </section>
      </main>
      <BottomNav activeScreen="cart" setActiveScreen={setActiveScreen} />
    </section>
  );
}

function Orders({ setActiveScreen }) {
  return (
    <section className="screen">
      <AppBar
        title="purchase history"
        accent="lavender"
        action={<span className="bar-placeholder" />}
      />
      <main className="screen-body order-screen">
        {orders.map((order) => (
          <article className="order-line" key={`${order.id}-${order.item}`}>
            <div>
              <strong>{order.id}</strong>
              <span>{order.item}</span>
            </div>
            <span>{order.count}</span>
            <b>{formatWon(order.price)}</b>
          </article>
        ))}
      </main>
      <BottomNav activeScreen="mypage" setActiveScreen={setActiveScreen} />
    </section>
  );
}

function MyPage({ setActiveScreen, openConsult }) {
  const [activeMypageTab, setActiveMypageTab] = useState(mypageTabs[0].id);
  const stats = [
    { label: 'orders', value: orders.length },
    { label: 'saved', value: 12 },
    { label: 'classes', value: 3 },
  ];
  const chatDesigners = designers.slice(0, 3).map((designer, index) => ({
    ...designer,
    lastMessage: ['주문 색상 확인 중', '가죽 샘플 답변 도착', '토요일 상담 가능'][index],
    time: ['10:42', 'yesterday', 'Jul 03'][index],
  }));
  const classSchedules = [
    { day: 'Mon', date: '08', title: 'Jewelry sizing', status: 'reserved' },
    { day: 'Wed', date: '10', title: 'Leather edge coat', status: 'open' },
    { day: 'Sat', date: '13', title: 'Furniture sanding', status: 'reserved' },
    { day: 'Tue', date: '16', title: 'Ceramic glaze', status: 'open' },
    { day: 'Fri', date: '19', title: 'Wood oil finish', status: 'waitlist' },
  ];
  const ordersByDate = orders.reduce((groups, order) => {
    if (!groups[order.date]) groups[order.date] = [];
    groups[order.date].push(order);
    return groups;
  }, {});

  return (
    <section className="screen">
      <AppBar
        title="my page"
        accent="lavender"
        action={<span className="bar-placeholder" />}
      />
      <main className="screen-body mypage-screen">
        <section className="mypage-draft mypage-commerce">
          <section className="mypage-profile">
            <div className="profile-photo">
              <UserRound size={34} />
            </div>
            <div>
              <strong>이재환</strong>
              <span>workshop member</span>
            </div>
            <b>{formatWon(92469686)}</b>
          </section>

          <section className="mypage-tab-box">
            <section className="mypage-actions" aria-label="my page tabs">
              {mypageTabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    type="button"
                    key={tab.id}
                    className={tab.id === activeMypageTab ? 'active' : ''}
                    onClick={() => setActiveMypageTab(tab.id)}
                    aria-pressed={tab.id === activeMypageTab}
                  >
                    <Icon size={18} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </section>

            <section className={`mypage-tab-panel mypage-panel-${activeMypageTab}`}>
            {activeMypageTab === 'purchases' && (
              <section className="mypage-card">
                <div className="section-title-row">
                  <h2>purchase history</h2>
                </div>
                <div className="mypage-orders">
                  {Object.entries(ordersByDate).map(([date, dateOrders]) => (
                    <section className="mypage-order-group" key={date}>
                      <h3>{date}</h3>
                      {dateOrders.map((order) => (
                        <article className="mypage-order-line" key={`mypage-${order.id}-${order.item}`}>
                          <div>
                            <strong>{order.item}</strong>
                            <span>{order.id}</span>
                          </div>
                          <span>{order.count}</span>
                          <b>{formatWon(order.price)}</b>
                        </article>
                      ))}
                    </section>
                  ))}
                </div>
              </section>
            )}

            {activeMypageTab === 'chats' && (
              <section className="mypage-card mypage-chat-list">
                {chatDesigners.map((designer) => (
                  <button
                    type="button"
                    className="mypage-chat-line"
                    key={designer.id}
                    onClick={() => openConsult(designer.id)}
                  >
                  <DesignerAvatar designer={designer} />
                    <div>
                      <strong>{designer.name}</strong>
                      <span>{designer.lastMessage}</span>
                    </div>
                    <b>{designer.time}</b>
                  </button>
                ))}
              </section>
            )}

            {activeMypageTab === 'classes' && (
              <section className="mypage-card mypage-class-scheduler">
                <div className="section-title-row">
                  <h2>class scheduler</h2>
                </div>
                {classSchedules.map((schedule) => (
                  <article className="mypage-class-line" key={`${schedule.day}-${schedule.date}`}>
                    <div className="class-date-chip">
                      <span>{schedule.day}</span>
                      <strong>{schedule.date}</strong>
                    </div>
                    <div>
                      <strong>{schedule.title}</strong>
                      <span>{schedule.status}</span>
                    </div>
                  </article>
                ))}
              </section>
            )}
          </section>
          </section>
        </section>
      </main>
      <BottomNav activeScreen="mypage" setActiveScreen={setActiveScreen} />
    </section>
  );
}

function ClassPage({ setActiveScreen }) {
  return (
    <section className="screen class-page">
      <AppBar
        title="class"
        accent="banana"
        action={
          <button type="button" className="plain-action" onClick={() => setActiveScreen('mypage')} aria-label="my page">
            <ChevronLeft size={18} />
          </button>
        }
      />
      <main className="screen-body class-body">
        <section className="calendar-card">
          <div className="date">
            <span>Sat</span>
            <strong>26</strong>
            <small>October</small>
          </div>
          <div className="week">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
              <span key={day}>{day}</span>
            ))}
          </div>
          <img src="https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=700&q=80" alt="" />
        </section>
        <section className="notice-board">
          <h2>noticeboard</h2>
          <p>wood class material ready</p>
          <p>leather class starts at 10:30 AM</p>
          <p>designer consult available after class</p>
          <p>delivery schedule updated</p>
        </section>
      </main>
      <BottomNav activeScreen="class" setActiveScreen={setActiveScreen} />
    </section>
  );
}

function Designer({ setActiveScreen, openConsult }) {
  const [pendingDesignerId, setPendingDesignerId] = useState(null);
  const pendingDesigner = designers.find((designer) => designer.id === pendingDesignerId);

  const confirmConsult = () => {
    if (!pendingDesigner) return;
    setPendingDesignerId(null);
    openConsult(pendingDesigner.id);
  };

  return (
    <section className="screen designer-page">
      <AppBar
        title="designer"
        accent="mint"
        action={<span className="bar-placeholder" />}
      />
      <main className="screen-body designer-screen">
        <div className="designer-search">
          <Search size={16} />
          <input type="search" placeholder="search designer" aria-label="search designer" />
        </div>
        <div className="designer-list">
          {designers.map((designer) => (
            <button
              type="button"
              className="designer-line"
              key={designer.id}
              onClick={() => setPendingDesignerId(designer.id)}
            >
              <DesignerAvatar designer={designer} />
              <div>
                <strong>{designer.name}</strong>
                <span className="designer-tag">{designer.className}</span>
              </div>
            </button>
          ))}
        </div>
      </main>
      {pendingDesigner && (
        <div className="contact-modal" role="dialog" aria-modal="true" aria-labelledby="contact-modal-title">
          <div className="contact-modal-card">
            <DesignerAvatar designer={pendingDesigner} size="large" />
            <strong id="contact-modal-title">{pendingDesigner.name}과 채팅을 시작합니다.</strong>
            <div className="contact-modal-meta">
              <span>active now</span>
              <span>average reply 10 min</span>
            </div>
            <div className="contact-modal-actions">
              <button type="button" className="modal-cancel" onClick={() => setPendingDesignerId(null)}>
                취소
              </button>
              <button type="button" className="modal-confirm" onClick={confirmConsult}>
                연락하기
              </button>
            </div>
          </div>
        </div>
      )}
      <BottomNav activeScreen="designer" setActiveScreen={setActiveScreen} />
    </section>
  );
}

function Consult({ designerId, setActiveScreen }) {
  const designer = designers.find((item) => item.id === designerId) || designers[0];

  return (
    <section className="screen">
      <AppBar
        title="consult"
        accent={designer.tone}
        action={
          <button type="button" className="plain-action" onClick={() => setActiveScreen('designer')} aria-label="back to designer">
            <ChevronLeft size={18} />
          </button>
        }
      />
      <main className="screen-body consult-screen">
        <section className="consult-profile">
          <DesignerAvatar designer={designer} />
          <div>
            <strong>{designer.name}</strong>
            <span className="designer-tag">{designer.className}</span>
          </div>
        </section>
        <section className="chat-panel">
          <p className="bubble designer-bubble">Hello. Which class or product do you want to customize?</p>
          <p className="bubble user-bubble">I want to match the furniture class with a small table order.</p>
          <p className="bubble designer-bubble">Available this Saturday. I can reserve a consult slot.</p>
        </section>
        <form className="consult-input">
          <input value="Saturday 2 PM consult, please." readOnly aria-label="consult message" />
          <button type="button" aria-label="send consult message">
            <Send size={17} />
          </button>
        </form>
      </main>
      <BottomNav activeScreen="designer" setActiveScreen={setActiveScreen} />
    </section>
  );
}

function App() {
  const [activeScreen, setActiveScreenState] = useState('splash');
  const [selectedCategory, setSelectedCategory] = useState('jewelry');
  const [activeDesigner, setActiveDesigner] = useState('lee');
  const [quantities, setQuantities] = useState({
    ...Object.fromEntries(cartItems.map((item) => [item.id, 0])),
    couch: 2,
    cabinet: 1,
    dressingTable: 1,
  });
  const [selectedItems, setSelectedItems] = useState({
    ...Object.fromEntries(cartItems.map((item) => [item.id, false])),
    couch: true,
    cabinet: true,
    dressingTable: true,
  });

  const setActiveScreen = (screen) => {
    setActiveScreenState(screen);
  };

  const openCategory = (categoryId) => {
    setSelectedCategory(categoryId);
    setActiveScreen('product');
  };

  const changeQuantity = (id, delta) => {
    setQuantities((current) => {
      const nextCount = Math.max(0, current[id] + delta);
      if (nextCount === 0) {
        setSelectedItems((selected) => ({ ...selected, [id]: false }));
      }
      return { ...current, [id]: nextCount };
    });
  };

  const addToCart = (id) => {
    setQuantities((current) => ({ ...current, [id]: Math.max(1, (current[id] || 0) + 1) }));
    setSelectedItems((current) => ({ ...current, [id]: true }));
  };

  const toggleCartItem = (id) => {
    setSelectedItems((current) => ({ ...current, [id]: !current[id] }));
  };

  const toggleAllCartItems = () => {
    const visibleItems = cartItems.filter((item) => quantities[item.id] > 0);
    const allSelected = visibleItems.length > 0 && visibleItems.every((item) => selectedItems[item.id]);
    setSelectedItems((current) => {
      const next = { ...current };
      visibleItems.forEach((item) => {
        next[item.id] = !allSelected;
      });
      return next;
    });
  };

  const removeSelectedItems = () => {
    setQuantities((current) => {
      const next = { ...current };
      Object.entries(selectedItems).forEach(([id, selected]) => {
        if (selected) next[id] = 0;
      });
      return next;
    });
    setSelectedItems((current) => {
      const next = { ...current };
      Object.keys(next).forEach((id) => {
        if (next[id]) next[id] = false;
      });
      return next;
    });
  };

  const openConsult = (designerId) => {
    setActiveDesigner(designerId);
    setActiveScreen('consult');
  };

  return (
    <div className="app">
      {activeScreen === 'splash' && <Splash setActiveScreen={setActiveScreen} />}
      {activeScreen === 'popular' && <Popular setActiveScreen={setActiveScreen} openCategory={openCategory} />}
      {activeScreen === 'product' && (
        <Product selectedCategory={selectedCategory} setActiveScreen={setActiveScreen} addToCart={addToCart} />
      )}
      {activeScreen === 'cart' && (
        <Cart
          quantities={quantities}
          selectedItems={selectedItems}
          changeQuantity={changeQuantity}
          toggleCartItem={toggleCartItem}
          toggleAllCartItems={toggleAllCartItems}
          removeSelectedItems={removeSelectedItems}
          setActiveScreen={setActiveScreen}
        />
      )}
      {activeScreen === 'checkout' && (
        <Checkout quantities={quantities} selectedItems={selectedItems} setActiveScreen={setActiveScreen} />
      )}
      {activeScreen === 'orders' && <Orders setActiveScreen={setActiveScreen} />}
      {activeScreen === 'mypage' && <MyPage setActiveScreen={setActiveScreen} openConsult={openConsult} />}
      {activeScreen === 'class' && <ClassPage setActiveScreen={setActiveScreen} />}
      {activeScreen === 'designer' && <Designer setActiveScreen={setActiveScreen} openConsult={openConsult} />}
      {activeScreen === 'consult' && <Consult designerId={activeDesigner} setActiveScreen={setActiveScreen} />}
    </div>
  );
}

export default App;
