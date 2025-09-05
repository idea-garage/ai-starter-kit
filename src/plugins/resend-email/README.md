# Resendメールプラグイン

Resendメール送信機能を提供するプラグイン

## 機能

- メール送信
- 送信キュー処理

## 使用方法

```typescript
import { EmailService, EmailForm } from '@/plugins/resend-email';

// サービス初期化
const emailService = new EmailService('https://your-project.supabase.co');

// メール送信
const response = await emailService.sendEmail({
  userId: 'user-id',
  subject: '件名',
  html: '<p>HTML本文</p>',
  text: 'テキスト本文'
}, authToken);
```

## 依存関係

- Resendエッジファンクション
- Supabase認証
