import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/features/shared/ui/card';
import { Button } from '@/features/shared/ui/button';
import { Badge } from '@/features/shared/ui/badge';
import { Separator } from '@/features/shared/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { Subscription } from '../types/payment-types';

interface SubscriptionCardProps {
  subscription: Subscription;
  onCancel?: (subscriptionId: string) => void;
  onReactivate?: (subscriptionId: string) => void;
  className?: string;
}

export const SubscriptionCard: React.FC<SubscriptionCardProps> = ({
  subscription,
  onCancel,
  onReactivate,
  className
}) => {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleCancel = async () => {
    setLoading(true);
    
    try {
      // 実際の実装では、PaymentServiceを使用してサブスクリプションをキャンセル
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast({
        title: "サブスクリプションキャンセル",
        description: "期間終了時にキャンセルされます"
      });
      
      onCancel?.(subscription.id);
    } catch (error) {
      toast({
        title: "エラー",
        description: "キャンセル処理に失敗しました",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleReactivate = async () => {
    setLoading(true);
    
    try {
      // 実際の実装では、PaymentServiceを使用してサブスクリプションを再開
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast({
        title: "サブスクリプション再開",
        description: "サブスクリプションが再開されました"
      });
      
      onReactivate?.(subscription.id);
    } catch (error) {
      toast({
        title: "エラー",
        description: "再開処理に失敗しました",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: Subscription['status']) => {
    switch (status) {
      case 'active':
        return <Badge variant="default">アクティブ</Badge>;
      case 'canceled':
        return <Badge variant="destructive">キャンセル済み</Badge>;
      case 'past_due':
        return <Badge variant="destructive">支払い遅延</Badge>;
      case 'unpaid':
        return <Badge variant="destructive">未払い</Badge>;
      default:
        return <Badge variant="secondary">不明</Badge>;
    }
  };

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('ja-JP', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const isActive = subscription.status === 'active';
  const isCanceled = subscription.status === 'canceled';
  const willCancel = subscription.cancelAtPeriodEnd;

  return (
    <Card className={className}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">サブスクリプション</CardTitle>
          {getStatusBadge(subscription.status)}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* サブスクリプション情報 */}
        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="text-sm text-muted-foreground">サブスクリプションID</span>
            <span className="text-sm font-mono">{subscription.id}</span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-sm text-muted-foreground">顧客ID</span>
            <span className="text-sm font-mono">{subscription.customerId}</span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-sm text-muted-foreground">価格ID</span>
            <span className="text-sm font-mono">{subscription.priceId}</span>
          </div>
        </div>

        <Separator />

        {/* 期間情報 */}
        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="text-sm text-muted-foreground">現在の期間開始</span>
            <span className="text-sm">{formatDate(subscription.currentPeriodStart)}</span>
          </div>
          
          <div className="flex justify-between">
            <span className="text-sm text-muted-foreground">現在の期間終了</span>
            <span className="text-sm">{formatDate(subscription.currentPeriodEnd)}</span>
          </div>
        </div>

        <Separator />

        {/* アイテム情報 */}
        <div className="space-y-2">
          <span className="text-sm text-muted-foreground">プラン内容</span>
          {subscription.items.map((item, index) => (
            <div key={index} className="flex justify-between">
              <span className="text-sm">価格ID: {item.priceId}</span>
              <span className="text-sm">数量: {item.quantity}</span>
            </div>
          ))}
        </div>

        {/* アクションボタン */}
        <div className="flex space-x-2 pt-4">
          {isActive && !willCancel && (
            <Button
              onClick={handleCancel}
              disabled={loading}
              variant="outline"
              size="sm"
              className="flex-1"
            >
              {loading ? '処理中...' : 'キャンセル'}
            </Button>
          )}
          
          {willCancel && (
            <Button
              onClick={handleReactivate}
              disabled={loading}
              variant="default"
              size="sm"
              className="flex-1"
            >
              {loading ? '処理中...' : '再開'}
            </Button>
          )}
          
          {isCanceled && (
            <div className="flex-1 text-center text-sm text-muted-foreground">
              このサブスクリプションはキャンセルされています
            </div>
          )}
        </div>

        {/* 注意事項 */}
        {willCancel && (
          <div className="text-xs text-muted-foreground bg-yellow-50 p-2 rounded">
            このサブスクリプションは期間終了時にキャンセルされます
          </div>
        )}
      </CardContent>
    </Card>
  );
};
