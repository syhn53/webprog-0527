import { useState } from 'react'
import { Routes, Route, Link, useParams, useNavigate } from 'react-router-dom'

// 1. 홈 화면 컴포넌트
function Home() {
  return (
    <div style={{ padding: '20px 0' }}>
      <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '10px' }}>HOME</h2>
      <p style={{ color: '#666', fontSize: '14px', lineHeight: '1.6' }}>
        환영합니다! PLASTICPRODUCT 스타일의 미니멀 쇼핑몰 메인 페이지입니다.
      </p>
    </div>
  )
}

// 2. 상품 목록 화면 컴포넌트
function Products() {
  const productList = [
    { id: 3456, name: '💻 PREMIUM GAMING LAPTOP' },
    { id: 100, name: '🐱 CAT-THEMED KEYCAP' },
    { id: 200, name: '⌨️ MECHANICAL KEYBOARD' }
  ]

  return (
    <div style={{ padding: '20px 0' }}>
      <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '15px' }}>PRODUCT LIST</h2>
      <ul style={{ listStyle: 'none' }}>
        {productList.map((product) => (
          <li key={product.id} style={{ marginBottom: '15px', borderBottom: '1px solid #eee', paddingBottom: '10px' }}>
            <Link 
              to={`/products/${product.id}`} 
              style={{ textDecoration: 'none', color: '#111', fontWeight: '500', fontSize: '15px', display: 'block' }}
            >
              {product.name} <span style={{ color: '#999', fontSize: '12px', marginLeft: '10px' }}>(ID: {product.id})</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

// 3. 상품 상세 화면 컴포넌트 (useParams 사용)
function ProductDetail() {
  const { id } = useParams()

  return (
    <div style={{ padding: '20px 0', borderTop: '1px solid #111', marginTop: '10px' }}>
      <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '15px' }}>PRODUCT DETAIL</h2>
      <p style={{ fontSize: '16px', fontWeight: '600', marginBottom: '20px' }}>
        ITEM CODE: <span style={{ color: '#ff3333' }}>{id}</span>
      </p>
      <p style={{ color: '#666', fontSize: '14px', marginBottom: '30px' }}>
        선택하신 상품의 상세 실습 페이지입니다. (useParams 적용 완료)
      </p>
      <Link to="/products" style={{ color: '#111', fontSize: '13px', fontWeight: 'bold' }}>← BACK TO LIST</Link>
    </div>
  )
}

// 4. 로그인 화면 컴포넌트 (useNavigate 사용)
function Login() {
  const navigate = useNavigate()
  const [loginMessage, setLoginMessage] = useState('')

  const handleLogin = () => {
    setLoginMessage('🔓 SUCCESS! REDIRECTING TO HOME IN 1.5s...')
    setTimeout(() => {
      navigate('/')
    }, 1500)
  }

  return (
    <div style={{ padding: '20px 0', maxWidth: '400px' }}>
      <h2 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '20px' }}>ACCOUNT LOGIN</h2>
      <div style={{ marginBottom: '15px' }}>
        <input type="text" placeholder="EMAIL" style={{ width: '100%', padding: '12px', marginBottom: '10px', border: '1px solid #ccc', fontSize: '13px', letterSpacing: '1px' }} />
        <input type="password" placeholder="PASSWORD" style={{ width: '100%', padding: '12px', border: '1px solid #ccc', fontSize: '13px', letterSpacing: '1px' }} />
      </div>
      <button 
        onClick={handleLogin} 
        style={{ width: '100%', padding: '12px', backgroundColor: '#111', color: '#fff', border: 'none', fontWeight: 'bold', fontSize: '13px', letterSpacing: '1px', cursor: 'pointer' }}
      >
        SIGN IN
      </button>
      
      {loginMessage && (
        <p style={{ color: 'blue', marginTop: '15px', fontWeight: 'bold', fontSize: '12px', letterSpacing: '0.5px' }}>
          {loginMessage}
        </p>
      )}
    </div>
  )
}

// 5. 메인 App 컴포넌트 (레이아웃 틀 설계)
export default function App() {
  return (
    <div>
      {/* 1. 이미지에 있던 최상단 무료 배송 안내 띠 banner */}
      <div style={{ 
        backgroundColor: '#fff', 
        color: '#111', 
        fontSize: '11px', 
        textAlign: 'center', 
        padding: '8px 0', 
        borderBottom: '1px solid #eee',
        letterSpacing: '0.5px'
      }}>
        Free International Shipping On Orders Over $300
      </div>

      {/* 2. 브랜드 로고 상단 바 (Plastic Product 스타일) */}
      <header style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        padding: '15px 20px', 
        borderBottom: '1px solid #111' 
      }}>
        <div style={{ fontWeight: '900', fontSize: '20px', letterSpacing: '2px', cursor: 'pointer' }}>
          PLASTICPRODUCT
        </div>
        {/* 상단 미니 메뉴 링크들 */}
        <div style={{ display: 'flex', gap: '15px', fontSize: '12px', fontWeight: '600' }}>
          <Link to="/" style={{ textDecoration: 'none', color: '#111' }}>PRODUCT</Link>
          <Link to="/products" style={{ textDecoration: 'none', color: '#111' }}>PROJECT</Link>
          <Link to="/login" style={{ textDecoration: 'none', color: '#111' }}>LOOK</Link>
        </div>
      </header>

      <div style={{ display: 'flex', minHeight: 'calc(100vh - 80px)' }}>
        {/* 3. 좌측 세로 메뉴 영역 (보여주신 사진의 큼직한 메뉴 디자인 적용) */}
        <nav style={{ 
          width: '240px', 
          padding: '30px 20px', 
          borderRight: '1px solid #eee',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px'
        }}>
          {/* 사이드바 메뉴 닫기 아이콘 대용 텍스트 */}
          <div style={{ fontSize: '20px', marginBottom: '10px', cursor: 'pointer', color: '#666' }}>✕</div>
          
          <Link to="/" style={{ textDecoration: 'none', color: '#111', fontSize: '22px', fontWeight: '700', letterSpacing: '1px' }}>HOME</Link>
          <Link to="/products" style={{ textDecoration: 'none', color: '#111', fontSize: '22px', fontWeight: '700', letterSpacing: '1px' }}>PRODUCT</Link>
          <Link to="/products" style={{ textDecoration: 'none', color: '#111', fontSize: '22px', fontWeight: '700', letterSpacing: '1px' }}>PROJECT</Link>
          <Link to="/login" style={{ textDecoration: 'none', color: '#111', fontSize: '22px', fontWeight: '700', letterSpacing: '1px' }}>LOOK</Link>
          
          {/* 하단 서브 메뉴 목록 */}
          <div style={{ marginTop: '30px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <Link to="/" style={{ textDecoration: 'none', color: '#777', fontSize: '16px', fontWeight: '600' }}>WISHLIST</Link>
            <Link to="/" style={{ textDecoration: 'none', color: '#777', fontSize: '16px', fontWeight: '600' }}>CART</Link>
            <Link to="/login" style={{ textDecoration: 'none', color: '#777', fontSize: '16px', fontWeight: '600' }}>ACCOUNT</Link>
            <Link to="/products" style={{ textDecoration: 'none', color: '#777', fontSize: '16px', fontWeight: '600' }}>SEARCH</Link>
          </div>
        </nav>

        {/* 4. 우측 본문 내용 출력 영역 */}
        <main style={{ flex: 1, padding: '30px 40px' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:id" element={<ProductDetail />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}