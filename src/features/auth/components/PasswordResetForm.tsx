/**
 * パスワードリセットモーダルコンポーネント
 */

import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Lock } from "lucide-react";
import { AuthService as UserAuthService } from "@/plugins/user-auth";
import { supabase } from "@/integrations/supabase/client";

interface PasswordResetModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  onError?: (error: string) => void;
}

export const PasswordResetModal: React.FC<PasswordResetModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  onError
}) => {
  const { toast } = useToast();
  const [resetEmail, setResetEmail] = useState("");
  const [isResetLoading, setIsResetLoading] = useState(false);

  const handlePasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!resetEmail.trim()) {
      toast({
        title: "入力エラー",
        description: "メールアドレスを入力してください",
        variant: "destructive",
      });
      return;
    }

    setIsResetLoading(true);

    try {
      const userAuthService = new UserAuthService(supabase);
      const result = await userAuthService.resetPassword({ email: resetEmail });
      if (result.success) {
        toast({
          title: "パスワードリセットメール送信",
          description: "パスワードリセット用のメールを送信しました。メールボックスを確認してください。",
        });
        onSuccess?.();
        setResetEmail("");
        onClose();
      } else {
        toast({
          title: "送信失敗",
          description: result.error || "メールの送信に失敗しました",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "エラー",
        description: "予期しないエラーが発生しました",
        variant: "destructive",
      });
    } finally {
      setIsResetLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="glass-card border-accent/30">
        <DialogHeader className="text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="p-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500">
              <Lock className="w-6 h-6 text-white" />
            </div>
          </div>
          <DialogTitle className="text-2xl">パスワードリセット</DialogTitle>
          <DialogDescription>
            登録されているメールアドレスを入力してください。パスワードリセット用のリンクを送信します。
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handlePasswordReset} className="space-y-4">
          <Input
            type="email"
            placeholder="メールアドレス"
            value={resetEmail}
            onChange={(e) => setResetEmail(e.target.value)}
            className="glass-card border-accent/30"
          />
          <div className="flex gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                onClose();
                setResetEmail("");
              }}
              className="flex-1 bg-gray-900/50 border-gray-700 text-gray-300 hover:bg-gray-600/50 hover:text-white hover:border-gray-500"
            >
              キャンセル
            </Button>
            <Button
              type="submit"
              variant="hero"
              disabled={isResetLoading}
              className="flex-1"
            >
              {isResetLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  送信中...
                </>
              ) : (
                "リセットメール送信"
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
