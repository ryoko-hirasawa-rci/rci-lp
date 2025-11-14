import type { NextApiRequest, NextApiResponse } from 'next';

type ContactData = {
  company: string;
  name: string;
  position?: string;
  email: string;
  phone: string;
  inquiry_type: string;
  message?: string;
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const data: ContactData = req.body;

    // バリデーション
    if (!data.company || !data.name || !data.email || !data.phone || !data.inquiry_type) {
      return res.status(400).json({ message: '必須項目が入力されていません' });
    }

    // メール送信処理（例：SendGrid、Nodemailer、または外部APIを使用）
    // ここでは、実装例として環境変数からメール送信APIを呼び出す形式を示します
    
    // 例: SendGridを使用する場合
    const response = await fetch('https://api.sendgrid.com/v3/mail/send', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.SENDGRID_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        personalizations: [
          {
            to: [{ email: process.env.CONTACT_EMAIL || 'info@rci-a.com' }],
            subject: `【お問い合わせ】${data.inquiry_type} - ${data.company}`,
          },
        ],
        from: { email: process.env.FROM_EMAIL || 'noreply@rci-a.com' },
        content: [
          {
            type: 'text/plain',
            value: `
お問い合わせがありました。

■ 会社名
${data.company}

■ お名前
${data.name}

■ 部署・役職
${data.position || '未記入'}

■ メールアドレス
${data.email}

■ 電話番号
${data.phone}

■ お問い合わせ内容
${data.inquiry_type}

■ メッセージ
${data.message || '未記入'}
            `.trim(),
          },
        ],
      }),
    });

    if (!response.ok) {
      throw new Error('メール送信に失敗しました');
    }

    // 成功レスポンス
    return res.status(200).json({ message: '送信が完了しました' });
  } catch (error) {
    console.error('Contact form error:', error);
    return res.status(500).json({ message: '送信に失敗しました' });
  }
}