import React, { useState } from 'react';
import { Button } from '@/features/shared/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/features/shared/ui/card';
import { Badge } from '@/features/shared/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { PaymentItem, PaymentMethod, Currency } from '../types/payment-types';

interface PaymentButtonProps {
  items: PaymentItem[];
  paymentMethod: PaymentMethod;
  onPaymentSuccess?: (paymentId: string) => void;
  onPaymentError?: (error: string) => void;
  className?: string;
}

export const PaymentButton: React.FC<PaymentButtonProps> = ({
  items,
  paymentMethod,
  onPaymentSuccess,
  onPaymentError,
  className
}) => {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const totalAmount = items.reduce((sum, item) => sum + (item.amount * item.quantity), 0);
  const currency = items[0]?.currency || 'jpy';

  const handlePayment = async () => {
    setLoading(true);
    
    try {
      // 実際の実装では、PaymentServiceを使用して決済を実行
      const mockPaymentId = `pi_${Date.now()}`;
      
      // 決済処理のシミュレーション
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast({
        title: "決済完了",
        description: "決済が正常に完了しました"
      });
      
      onPaymentSuccess?.(mockPaymentId);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : '決済に失敗しました';
      
      toast({
        title: "決済エラー",
        description: errorMessage,
        variant: "destructive"
      });
      
      onPaymentError?.(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const formatAmount = (amount: number, currency: Currency): string => {
    const formatter = new Intl.NumberFormat('ja-JP', {
      style: 'currency',
      currency: currency.toUpperCase()
    });
    return formatter.format(amount);
  };

  const getPaymentMethodLabel = (method: PaymentMethod): string => {
    switch (method) {
      case 'card': return 'クレジットカード';
      case 'bank_transfer': return '銀行振込';
      case 'paypal': return 'PayPal';
      default: return '不明';
    }
  };

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          決済情報
          <Badge variant="secondary">
            {getPaymentMethodLabel(paymentMethod)}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* 決済アイテム一覧 */}
        <div className="space-y-2">
          {items.map((item, index) => (
            <div key={index} className="flex justify-between items-center">
              <div>
                <div className="font-medium">{item.name}</div>
                {item.description && (
                  <div className="text-sm text-muted-foreground">
                    {item.description}
                  </div>
                )}
              </div>
              <div className="text-right">
                <div className="font-medium">
                  {formatAmount(item.amount, item.currency)}
                </div>
                {item.quantity > 1 && (
                  <div className="text-sm text-muted-foreground">
                    ×{item.quantity}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* 合計金額 */}
        <div className="border-t pt-4">
          <div className="flex justify-between items-center text-lg font-bold">
            <span>合計</span>
            <span>{formatAmount(totalAmount, currency)}</span>
          </div>
        </div>

        {/* 決済ボタン */}
        <Button
          onClick={handlePayment}
          disabled={loading || items.length === 0}
          className="w-full"
          size="lg"
        >
          {loading ? '決済処理中...' : `${formatAmount(totalAmount, currency)}で決済`}
        </Button>

        {/* 注意事項 */}
        <div className="text-xs text-muted-foreground text-center">
          決済は安全に処理されます。お客様の情報は暗号化されて保護されています。
        </div>
      </CardContent>
    </Card>
  );
};
