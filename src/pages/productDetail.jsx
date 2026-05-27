import { useParams, Link } from 'react-router-dom'

export default function ProductDetail() {
  // URL 경로에 정의된 :id 값을 가져옴
  const { id } = useParams()

  return (
    <div>
      <h2>🔍 상품 상세 정보</h2>
      <p style={{ fontSize: '18px', fontWeight: 'bold' }}>
        현재 조회 중인 상품 ID: <span style={{ color: 'blue' }}>{id}</span>
      </p>
      <hr />
      <Link to="/products">← 목록으로 돌아가기</Link>
    </div>
  )
}