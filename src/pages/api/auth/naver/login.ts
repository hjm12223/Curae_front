import type { NextApiRequest, NextApiResponse } from 'next';

/**
 * 네이버 로그인 API 라우트
 * 프론트엔드에서 네이버 로그인 정보를 받아 서버에서 처리합니다.
 */
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { provider, providerId, email, nickname, profileImage, accessToken, refreshToken } = req.body;

    // 여기서 실제 서버 로직을 구현합니다
    // 예: 데이터베이스에 사용자 정보 저장, JWT 토큰 생성 등
    
    // 임시 응답 (실제 구현 시 수정 필요)
    const userData = {
      id: `user_${providerId}`,
      provider,
      providerId,
      email,
      nickname,
      profileImage,
      accessToken,
      refreshToken,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    // 성공 응답
    res.status(200).json({
      success: true,
      user: userData,
      message: '네이버 로그인이 성공했습니다.',
    });

  } catch (error) {
    console.error('네이버 로그인 API 에러:', error);
    res.status(500).json({
      success: false,
      message: '서버 오류가 발생했습니다.',
    });
  }
}

