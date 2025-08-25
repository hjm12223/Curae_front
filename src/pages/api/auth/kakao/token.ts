import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const { code } = req.body as { code?: string };
    if (!code) {
      return res.status(400).json({ message: 'Missing code' });
    }

    // 서버 우선값 사용, 없으면 NEXT_PUBLIC_*로 폴백 (개발 편의)
    const clientId = process.env.KAKAO_CLIENT_ID || process.env.NEXT_PUBLIC_KAKAO_CLIENT_ID;
    const clientSecret = process.env.NEXT_PUBLIC_KAKAO_CLIENT_SECRET; // 시크릿은 공개 프리픽스 사용 금지
    const redirectUri = process.env.KAKAO_REDIRECT_URI || process.env.NEXT_PUBLIC_KAKAO_REDIRECT_URI || 'http://localhost:3000/auth/kakao/callback';

    if (!clientId) {
      // 디버그 힌트 제공 (서버 로그 용)
      console.error('[KAKAO] Missing KAKAO_CLIENT_ID. env keys seen:', Object.keys(process.env).filter(k => k.includes('KAKAO')));
      return res.status(500).json({ message: 'Server is misconfigured: KAKAO_CLIENT_ID is missing' });
    }

    const params = new URLSearchParams({
      grant_type: 'authorization_code',
      client_id: clientId,
      redirect_uri: redirectUri,
      code,
    });

    if (clientSecret) {
      params.append('client_secret', clientSecret);
    }

    const tokenResp = await fetch('https://kauth.kakao.com/oauth/token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8',
      },
      body: params,
    });

    const data = await tokenResp.json();

    if (!tokenResp.ok) {
      return res.status(tokenResp.status).json(data);
    }

    return res.status(200).json(data);
  } catch (error: any) {
    console.error('Kakao token API error:', error);
    return res.status(500).json({ message: 'Internal Server Error' });
  }
}
