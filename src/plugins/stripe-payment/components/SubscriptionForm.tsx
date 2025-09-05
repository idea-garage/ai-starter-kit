/**
 * サブスクリプションフォームコンポーネント
 */

import React, { useState, useEffect } from 'react';
import { SubscriptionRequest, SubscriptionResponse, PlanInfo } from '../types.ts';
import { SubscriptionService } from '../services/subscription.service.ts';

interface SubscriptionFormProps {
  subscriptionService: SubscriptionService;
  authToken: string;
  supabaseClient: any;
  onSuccess?: (response: SubscriptionResponse) => void;
  onError?: (error: string) => void;
}

export const SubscriptionForm: React.FC<SubscriptionFormProps> = ({
  subscriptionService,
  authToken,
  supabaseClient,
  onSuccess,
  onError
}) => {
  const [formData, setFormData] = useState<Partial<SubscriptionRequest>>({
    billingCycle: 'monthly'
  });
  const [plans, setPlans] = useState<PlanInfo[]>([]);
  const [loading, setLoading] = useState(false);
  const [plansLoading, setPlansLoading] = useState(true);

  useEffect(() => {
    loadPlans();
  }, []);

  const loadPlans = async () => {
    try {
      const { data, error } = await supabaseClient
        .from('subscription_plans')
        .select('*')
        .order('created_at', { ascending: true });

      if (error) {
        throw new Error(error.message);
      }

      setPlans(data || []);
    } catch (error) {
      onError?.(error instanceof Error ? error.message : 'プランの読み込みに失敗しました');
    } finally {
      setPlansLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await subscriptionService.createSubscription(formData as SubscriptionRequest, authToken);
      
      if (response.success) {
        onSuccess?.(response);
        // Stripeチェックアウトページにリダイレクト
        if (response.checkoutUrl) {
          window.location.href = response.checkoutUrl;
        }
      } else {
        onError?.(response.error || 'サブスクリプションの作成に失敗しました');
      }
    } catch (error) {
      onError?.(error instanceof Error ? error.message : '不明なエラーが発生しました');
    } finally {
      setLoading(false);
    }
  };

  if (plansLoading) {
    return <div>プランを読み込み中...</div>;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700">
          プラン選択
        </label>
        <select
          value={formData.planId || ''}
          onChange={(e) => setFormData({ ...formData, planId: e.target.value })}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
          required
        >
          <option value="">プランを選択してください</option>
          {plans.map((plan) => (
            <option key={plan.id} value={plan.id}>
              {plan.name} - {formData.billingCycle === 'yearly' ? plan.yearlyPrice : plan.monthlyPrice}円
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">
          請求サイクル
        </label>
        <div className="mt-2 space-x-4">
          <label className="inline-flex items-center">
            <input
              type="radio"
              value="monthly"
              checked={formData.billingCycle === 'monthly'}
              onChange={(e) => setFormData({ ...formData, billingCycle: e.target.value as 'monthly' | 'yearly' })}
              className="form-radio"
            />
            <span className="ml-2">月額</span>
          </label>
          <label className="inline-flex items-center">
            <input
              type="radio"
              value="yearly"
              checked={formData.billingCycle === 'yearly'}
              onChange={(e) => setFormData({ ...formData, billingCycle: e.target.value as 'monthly' | 'yearly' })}
              className="form-radio"
            />
            <span className="ml-2">年額</span>
          </label>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">
          数量
        </label>
        <input
          type="number"
          min="1"
          value={formData.quantity || 1}
          onChange={(e) => setFormData({ ...formData, quantity: Number(e.target.value) })}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">
          クーポンコード（任意）
        </label>
        <input
          type="text"
          value={formData.couponCode || ''}
          onChange={(e) => setFormData({ ...formData, couponCode: e.target.value })}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
      >
        {loading ? '処理中...' : 'サブスクリプションを開始'}
      </button>
    </form>
  );
};
