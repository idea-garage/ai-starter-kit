/**
 * 決済フォームコンポーネント
 */

import React, { useState } from 'react';
import { PaymentRequest, PaymentResponse } from '../types.ts';
import { PaymentService } from '../services/payment.service.ts';

interface PaymentFormProps {
  paymentService: PaymentService;
  authToken: string;
  onSuccess?: (response: PaymentResponse) => void;
  onError?: (error: string) => void;
}

export const PaymentForm: React.FC<PaymentFormProps> = ({
  paymentService,
  authToken,
  onSuccess,
  onError
}) => {
  const [formData, setFormData] = useState<Partial<PaymentRequest>>({});
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await paymentService.createPayment(formData as PaymentRequest, authToken);
      
      if (response.success) {
        onSuccess?.(response);
        // Stripeチェックアウトページにリダイレクト
        if (response.checkoutUrl) {
          window.location.href = response.checkoutUrl;
        }
      } else {
        onError?.(response.error || '決済の作成に失敗しました');
      }
    } catch (error) {
      onError?.(error instanceof Error ? error.message : '不明なエラーが発生しました');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700">
          商品ID
        </label>
        <input
          type="text"
          value={formData.productId || ''}
          onChange={(e) => setFormData({ ...formData, productId: e.target.value })}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">
          金額
        </label>
        <input
          type="number"
          value={formData.amount || ''}
          onChange={(e) => setFormData({ ...formData, amount: Number(e.target.value) })}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">
          通貨
        </label>
        <select
          value={formData.currency || 'jpy'}
          onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
        >
          <option value="jpy">JPY</option>
          <option value="usd">USD</option>
          <option value="eur">EUR</option>
        </select>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
      >
        {loading ? '処理中...' : '決済を開始'}
      </button>
    </form>
  );
};
