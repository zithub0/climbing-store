import { Router } from 'express';

const router = Router();

// Mock user data
const mockUsers = [
  {
    id: 1,
    email: 'test@example.com',
    first_name: '홍',
    last_name: '길동',
    phone: '010-1234-5678',
    is_active: true,
    is_admin: false,
    created_at: new Date().toISOString(),
  }
];

// POST /api/auth/register - 회원가입
router.post('/register', (req, res): void => {
  const { email, password, first_name, last_name, phone } = req.body;
  
  // 입력 검증
  if (!email || !password || !first_name || !last_name) {
    return res.status(400).json({
      error: 'Missing required fields',
      message: 'Email, password, first_name, and last_name are required',
    });
  }
  
  // 이메일 중복 검사
  const existingUser = mockUsers.find(user => user.email === email);
  if (existingUser) {
    return res.status(409).json({
      error: 'Email already exists',
      message: 'A user with this email already exists',
    });
  }
  
  // 새 사용자 생성 (실제로는 DB에 저장)
  const newUser = {
    id: mockUsers.length + 1,
    email,
    first_name,
    last_name,
    phone: phone || null,
    is_active: true,
    is_admin: false,
    created_at: new Date().toISOString(),
  };
  
  mockUsers.push(newUser);
  
  // 비밀번호 제외하고 응답
  const { ...userWithoutPassword } = newUser;
  
  res.status(201).json({
    message: 'User registered successfully',
    user: userWithoutPassword,
    token: 'mock-jwt-token-' + newUser.id, // 실제로는 JWT 토큰 생성
  });
});

// POST /api/auth/login - 로그인
router.post('/login', (req, res): void => {
  const { email, password } = req.body;
  
  // 입력 검증
  if (!email || !password) {
    return res.status(400).json({
      error: 'Missing credentials',
      message: 'Email and password are required',
    });
  }
  
  // 사용자 찾기
  const user = mockUsers.find(u => u.email === email);
  if (!user) {
    return res.status(401).json({
      error: 'Invalid credentials',
      message: 'Invalid email or password',
    });
  }
  
  // 실제로는 bcrypt로 비밀번호 검증
  // const isPasswordValid = await bcrypt.compare(password, user.password_hash);
  
  // Mock 로그인 (실제로는 비밀번호 검증 필요)
  if (password !== 'password123') {
    return res.status(401).json({
      error: 'Invalid credentials',
      message: 'Invalid email or password',
    });
  }
  
  res.json({
    message: 'Login successful',
    user: user,
    token: 'mock-jwt-token-' + user.id, // 실제로는 JWT 토큰 생성
    expires_in: '7d',
  });
});

// POST /api/auth/logout - 로그아웃
router.post('/logout', (req, res): void => {
  // 실제로는 토큰을 블랙리스트에 추가하거나 Redis에서 제거
  res.json({
    message: 'Logout successful',
  });
});

// GET /api/auth/me - 현재 사용자 정보
router.get('/me', (req, res): void => {
  // 실제로는 JWT 토큰에서 사용자 ID 추출
  const authHeader = req.headers.authorization;
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      error: 'Unauthorized',
      message: 'Access token is required',
    });
  }
  
  // Mock 사용자 정보 반환
  const user = mockUsers[0]; // 실제로는 토큰에서 사용자 ID 추출 후 DB 조회
  
  res.json({
    user: user,
  });
});

// POST /api/auth/refresh - 토큰 갱신
router.post('/refresh', (req, res): void => {
  const { refresh_token } = req.body;
  
  if (!refresh_token) {
    return res.status(400).json({
      error: 'Missing refresh token',
      message: 'Refresh token is required',
    });
  }
  
  // 실제로는 refresh token 검증
  res.json({
    message: 'Token refreshed successfully',
    token: 'new-mock-jwt-token',
    expires_in: '7d',
  });
});

// POST /api/auth/forgot-password - 비밀번호 재설정 요청
router.post('/forgot-password', (req, res): void => {
  const { email } = req.body;
  
  if (!email) {
    return res.status(400).json({
      error: 'Missing email',
      message: 'Email is required',
    });
  }
  
  const user = mockUsers.find(u => u.email === email);
  if (!user) {
    // 보안상 사용자 존재 여부를 알리지 않음
    return res.json({
      message: 'If an account with that email exists, a password reset link has been sent.',
    });
  }
  
  // 실제로는 이메일로 비밀번호 재설정 링크 발송
  res.json({
    message: 'If an account with that email exists, a password reset link has been sent.',
  });
});

// POST /api/auth/reset-password - 비밀번호 재설정
router.post('/reset-password', (req, res): void => {
  const { token, new_password } = req.body;
  
  if (!token || !new_password) {
    return res.status(400).json({
      error: 'Missing required fields',
      message: 'Token and new password are required',
    });
  }
  
  // 실제로는 토큰 검증 및 비밀번호 업데이트
  res.json({
    message: 'Password has been reset successfully',
  });
});

export default router;