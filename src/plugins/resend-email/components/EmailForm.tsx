import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/features/shared/ui/card';
import { Button } from '@/features/shared/ui/button';
import { Input } from '@/features/shared/ui/input';
import { Label } from '@/features/shared/ui/label';
import { Textarea } from '@/features/shared/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/features/shared/ui/select';
import { Badge } from '@/features/shared/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { SendEmailRequest, EmailRecipient, EmailType, EmailPriority } from '../types/email-types';

interface EmailFormProps {
  onSend?: (request: SendEmailRequest) => void;
  className?: string;
}

export const EmailForm: React.FC<EmailFormProps> = ({
  onSend,
  className
}) => {
  const [formData, setFormData] = useState({
    to: '',
    cc: '',
    bcc: '',
    subject: '',
    content: '',
    type: 'html' as EmailType,
    priority: 'normal' as EmailPriority
  });
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // 受信者の解析
      const parseRecipients = (recipients: string): EmailRecipient[] => {
        return recipients
          .split(',')
          .map(email => email.trim())
          .filter(email => email)
          .map(email => {
            const [emailAddr, name] = email.split('<').map(s => s.trim());
            return {
              email: emailAddr.replace('>', ''),
              name: name || undefined
            };
          });
      };

      const request: SendEmailRequest = {
        to: parseRecipients(formData.to),
        cc: formData.cc ? parseRecipients(formData.cc) : undefined,
        bcc: formData.bcc ? parseRecipients(formData.bcc) : undefined,
        subject: formData.subject,
        content: formData.content,
        type: formData.type,
        priority: formData.priority
      };

      // バリデーション
      if (request.to.length === 0) {
        throw new Error('送信先を入力してください');
      }

      if (!request.subject.trim()) {
        throw new Error('件名を入力してください');
      }

      if (!request.content.trim()) {
        throw new Error('本文を入力してください');
      }

      // 実際の実装では、EmailServiceを使用してメール送信
      await new Promise(resolve => setTimeout(resolve, 2000));

      toast({
        title: "メール送信完了",
        description: `${request.to.length}件のメールを送信しました`
      });

      onSend?.(request);

      // フォームリセット
      setFormData({
        to: '',
        cc: '',
        bcc: '',
        subject: '',
        content: '',
        type: 'html',
        priority: 'normal'
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'メール送信に失敗しました';
      
      toast({
        title: "メール送信エラー",
        description: errorMessage,
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const getPriorityLabel = (priority: EmailPriority): string => {
    switch (priority) {
      case 'low': return '低';
      case 'normal': return '通常';
      case 'high': return '高';
      default: return '通常';
    }
  };

  const getTypeLabel = (type: EmailType): string => {
    switch (type) {
      case 'text': return 'テキスト';
      case 'html': return 'HTML';
      case 'template': return 'テンプレート';
      default: return 'HTML';
    }
  };

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          メール送信
          <div className="flex space-x-2">
            <Badge variant="outline">
              {getTypeLabel(formData.type)}
            </Badge>
            <Badge variant="secondary">
              {getPriorityLabel(formData.priority)}
            </Badge>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* 送信先 */}
          <div className="space-y-2">
            <Label htmlFor="to">送信先 *</Label>
            <Input
              id="to"
              value={formData.to}
              onChange={(e) => handleInputChange('to', e.target.value)}
              placeholder="user@example.com, 名前 <name@example.com>"
              required
            />
            <div className="text-xs text-muted-foreground">
              複数の場合はカンマで区切ってください
            </div>
          </div>

          {/* CC */}
          <div className="space-y-2">
            <Label htmlFor="cc">CC</Label>
            <Input
              id="cc"
              value={formData.cc}
              onChange={(e) => handleInputChange('cc', e.target.value)}
              placeholder="cc@example.com"
            />
          </div>

          {/* BCC */}
          <div className="space-y-2">
            <Label htmlFor="bcc">BCC</Label>
            <Input
              id="bcc"
              value={formData.bcc}
              onChange={(e) => handleInputChange('bcc', e.target.value)}
              placeholder="bcc@example.com"
            />
          </div>

          {/* 件名 */}
          <div className="space-y-2">
            <Label htmlFor="subject">件名 *</Label>
            <Input
              id="subject"
              value={formData.subject}
              onChange={(e) => handleInputChange('subject', e.target.value)}
              placeholder="メールの件名を入力"
              required
            />
          </div>

          {/* メールタイプ */}
          <div className="space-y-2">
            <Label htmlFor="type">メールタイプ</Label>
            <Select
              value={formData.type}
              onValueChange={(value: EmailType) => handleInputChange('type', value)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="html">HTML</SelectItem>
                <SelectItem value="text">テキスト</SelectItem>
                <SelectItem value="template">テンプレート</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* 優先度 */}
          <div className="space-y-2">
            <Label htmlFor="priority">優先度</Label>
            <Select
              value={formData.priority}
              onValueChange={(value: EmailPriority) => handleInputChange('priority', value)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">低</SelectItem>
                <SelectItem value="normal">通常</SelectItem>
                <SelectItem value="high">高</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* 本文 */}
          <div className="space-y-2">
            <Label htmlFor="content">本文 *</Label>
            <Textarea
              id="content"
              value={formData.content}
              onChange={(e) => handleInputChange('content', e.target.value)}
              placeholder="メールの本文を入力"
              rows={8}
              required
            />
            {formData.type === 'html' && (
              <div className="text-xs text-muted-foreground">
                HTMLタグを使用できます
              </div>
            )}
          </div>

          {/* 送信ボタン */}
          <Button
            type="submit"
            disabled={loading}
            className="w-full"
            size="lg"
          >
            {loading ? '送信中...' : 'メール送信'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};
