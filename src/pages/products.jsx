import { Link } from 'react-router-dom'

export default function Products() {
  // 간단한 더미 데이터
  const productList = [
    { id: 100, name: '예쁜 고양이 키캡' },
    { id: 200, name: '기계식 키보드 청축' },
    { id: 300, name: '심플한 마우스 패드' }
  ]

  return (
    <div>
      <h2>📦 상품 목록</h2>
      <ul>
        {productList.map((product) => (
          <li key={product.id} style={{ margin: '10px 0' }}>
            {/* 클릭 시 /products/100 형식으로 이동 */}
            <Link to={`/products/${product.id}`}>{product.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}