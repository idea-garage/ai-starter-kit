import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/features/shared/ui/card';
import { Button } from '@/features/shared/ui/button';
import { Input } from '@/features/shared/ui/input';
import { Label } from '@/features/shared/ui/label';
import { Textarea } from '@/features/shared/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/features/shared/ui/select';
import { Switch } from '@/features/shared/ui/switch';
import { Badge } from '@/features/shared/ui/badge';
import { Alert, AlertDescription } from '@/features/shared/ui/alert';
import { useToast } from '@/hooks/use-toast';
import { CustomCodeService, CustomCodeConfig } from '../services/custom-code.service';

interface CustomCodeEditorProps {
  className?: string;
}

export const CustomCodeEditor: React.FC<CustomCodeEditorProps> = ({
  className
}) => {
  const [customCodeService] = useState(() => new CustomCodeService());
  const [selectedEventType, setSelectedEventType] = useState<string>('');
  const [customCode, setCustomCode] = useState<string>('');
  const [enabled, setEnabled] = useState<boolean>(true);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  // 利用可能なイベントタイプ
  const eventTypes = [
    'payment_intent.succeeded',
    'payment_intent.payment_failed',
    'payment_intent.canceled',
    'customer.subscription.created',
    'customer.subscription.updated',
    'customer.subscription.deleted',
    'customer.created',
    'customer.updated',
    'invoice.created',
    'invoice.payment_succeeded',
    'invoice.payment_failed'
  ];

  // イベントタイプ選択時の処理
  useEffect(() => {
    if (selectedEventType) {
      const config = customCodeService.getCustomCode(selectedEventType);
      if (config) {
        setCustomCode(config.code);
        setEnabled(config.enabled);
      } else {
        setCustomCode('');
        setEnabled(true);
      }
      setValidationErrors([]);
    }
  }, [selectedEventType, customCodeService]);

  // カスタムコードの保存
  const handleSave = async () => {
    if (!selectedEventType) {
      toast({
        title: "エラー",
        description: "イベントタイプを選択してください",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      // バリデーション
      const validation = customCodeService.validateCustomCode(customCode);
      if (!validation.isValid) {
        setValidationErrors(validation.errors);
        toast({
          title: "バリデーションエラー",
          description: "カスタムコードにエラーがあります",
          variant: "destructive"
        });
        return;
      }

      // カスタムコードを保存
      customCodeService.setCustomCode(selectedEventType, customCode, enabled);

      toast({
        title: "保存完了",
        description: "カスタムコードを保存しました"
      });

      setValidationErrors([]);
    } catch (error) {
      toast({
        title: "エラー",
        description: "保存に失敗しました",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  // カスタムコードの削除
  const handleDelete = async () => {
    if (!selectedEventType) return;

    customCodeService.removeCustomCode(selectedEventType);
    setCustomCode('');
    setEnabled(true);
    setValidationErrors([]);

    toast({
      title: "削除完了",
      description: "カスタムコードを削除しました"
    });
  };

  // 有効/無効の切り替え
  const handleToggleEnabled = () => {
    if (selectedEventType) {
      const newEnabled = customCodeService.toggleCustomCode(selectedEventType);
      setEnabled(newEnabled);
    }
  };

  // デフォルトコードの挿入
  const insertDefaultCode = () => {
    const defaultCode = `// ${selectedEventType} のカスタム処理
async function handleCustomEvent(event, supabase) {
  console.log('Custom event:', event.type, event.id);
  
  // ここにカスタム処理を記述
  // 例: データベース更新、通知送信、外部API呼び出しなど
  
  // event.data.object でイベントデータにアクセス可能
  // supabase でデータベース操作が可能
}`;
    setCustomCode(defaultCode);
  };

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          Stripe Webhook カスタムコード
          <Badge variant="outline">カスタマイズ可能</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* イベントタイプ選択 */}
        <div className="space-y-2">
          <Label htmlFor="event_type">イベントタイプ</Label>
          <Select value={selectedEventType} onValueChange={setSelectedEventType}>
            <SelectTrigger>
              <SelectValue placeholder="イベントタイプを選択" />
            </SelectTrigger>
            <SelectContent>
              {eventTypes.map(eventType => (
                <SelectItem key={eventType} value={eventType}>
                  {eventType}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* 有効/無効切り替え */}
        {selectedEventType && (
          <div className="flex items-center justify-between">
            <Label htmlFor="enabled">有効</Label>
            <Switch
              id="enabled"
              checked={enabled}
              onCheckedChange={handleToggleEnabled}
            />
          </div>
        )}

        {/* バリデーションエラー表示 */}
        {validationErrors.length > 0 && (
          <Alert variant="destructive">
            <AlertDescription>
              <ul className="list-disc list-inside">
                {validationErrors.map((error, index) => (
                  <li key={index}>{error}</li>
                ))}
              </ul>
            </AlertDescription>
          </Alert>
        )}

        {/* カスタムコードエディター */}
        {selectedEventType && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="custom_code">カスタムコード</Label>
              <Button
                variant="outline"
                size="sm"
                onClick={insertDefaultCode}
              >
                デフォルトコード挿入
              </Button>
            </div>
            <Textarea
              id="custom_code"
              value={customCode}
              onChange={(e) => setCustomCode(e.target.value)}
              placeholder="カスタムコードを入力..."
              rows={15}
              className="font-mono text-sm"
            />
            <div className="text-xs text-muted-foreground">
              event: Stripeイベントオブジェクト、supabase: Supabaseクライアント
            </div>
          </div>
        )}

        {/* アクションボタン */}
        {selectedEventType && (
          <div className="flex space-x-2">
            <Button onClick={handleSave} disabled={loading} className="flex-1">
              {loading ? '保存中...' : '保存'}
            </Button>
            <Button
              variant="outline"
              onClick={handleDelete}
              disabled={loading}
            >
              削除
            </Button>
          </div>
        )}

        {/* ヘルプテキスト */}
        <div className="text-xs text-muted-foreground space-y-1">
          <p>• カスタムコードはWebhookイベント発生時に実行されます</p>
          <p>• event.data.object でStripeイベントデータにアクセスできます</p>
          <p>• supabase でデータベース操作が可能です</p>
          <p>• エラーが発生してもメイン処理は継続されます</p>
        </div>
      </CardContent>
    </Card>
  );
};
