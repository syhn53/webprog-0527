function Login() {
  const navigate = useNavigate() // 프로그래밍 방식으로 이동을 제어하는 훅 [cite: 110, 118]
  const [loginMessage, setLoginMessage] = useState('') // 로그인 상태 메시지 관리 [cite: 119]

  const handleLogin = () => {
    // 1. 버튼 클릭 시 메시지 상태 업데이트 [cite: 121]
    setLoginMessage('🔓 로그인에 성공했습니다! 1.5초 후 홈으로 이동합니다.')
    
    // 2. 1.5초(1500ms) 뒤에 메인 페이지('/')로 강제 이동 [cite: 122, 123]
    setTimeout(() => {
      navigate('/')
    }, 1500)
  }

  return (
    <div style={{ padding: '20px', border: '1px solid #eaeaea', borderRadius: '8px', maxWidth: '300px' }}>
      <h2>🔒 로그인 화면</h2>
      <div style={{ marginBottom: '15px' }}>
        <input type="text" placeholder="아이디" style={{ width: '100%', padding: '8px', marginBottom: '8px' }} />
        <input type="password" placeholder="비밀번호" style={{ width: '100%', padding: '8px' }} />
      </div>
      <button 
        onClick={handleLogin} 
        style={{ width: '100%', padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
      >
        로그인하기
      </button>
      
      {/* 로그인 성공 메시지가 있을 때만 화면에 표시 */}
      {loginMessage && (
        <p style={{ color: 'green', marginTop: '15px', fontWeight: 'bold', fontSize: '14px' }}>
          {loginMessage}
        </p>
      )}
    </div>
  )
}