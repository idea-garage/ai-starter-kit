/**
 * 運営者への問い合わせフォームコンポーネント
 */

import React, { useState } from 'react';
import { EmailRequest, EmailResponse } from '../types.ts';
import { EmailService } from '../services/email.service.ts';

interface ContactFormProps {
  emailService: EmailService;
  authToken: string;
  onSuccess?: (response: EmailResponse) => void;
  onError?: (error: string) => void;
}

export const ContactForm: React.FC<ContactFormProps> = ({
  emailService,
  authToken,
  onSuccess,
  onError
}) => {
  const [formData, setFormData] = useState<Partial<EmailRequest>>({
    subject: '',
    html: '',
    text: ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // 運営者への問い合わせとして送信
      const contactRequest: EmailRequest = {
        userId: 'system', // システムからの問い合わせ
        to: 'admin@example.com', // 運営者メールアドレス
        subject: `[問い合わせ] ${formData.subject}`,
        html: `
          <h3>お問い合わせ内容</h3>
          <p><strong>件名:</strong> ${formData.subject}</p>
          <p><strong>内容:</strong></p>
          <div style="border: 1px solid #ccc; padding: 10px; margin: 10px 0;">
            ${formData.html?.replace(/\n/g, '<br>')}
          </div>
        `,
        text: formData.text || formData.subject
      };

      const response = await emailService.sendEmail(contactRequest, authToken);
      
      if (response.success) {
        onSuccess?.(response);
        // フォームをリセット
        setFormData({
          subject: '',
          html: '',
          text: ''
        });
      } else {
        onError?.(response.error || '問い合わせの送信に失敗しました');
      }
    } catch (error) {
      onError?.(error instanceof Error ? error.message : '不明なエラーが発生しました');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <h2 className="text-xl font-bold text-gray-900 mb-4">運営者へのお問い合わせ</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            件名
          </label>
          <input
            type="text"
            value={formData.subject || ''}
            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            placeholder="お問い合わせの件名を入力してください"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            お問い合わせ内容
          </label>
          <textarea
            value={formData.html || ''}
            onChange={(e) => setFormData({ ...formData, html: e.target.value })}
            rows={6}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            placeholder="お問い合わせの詳細を入力してください"
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
        >
          {loading ? '送信中...' : 'お問い合わせを送信'}
        </button>
      </form>
    </div>
  );
};