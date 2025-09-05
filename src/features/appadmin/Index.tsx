import { useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { AdminLayout } from "./components/AdminLayout";
import { AdminLogin } from "./components/AdminLogin";
import { SupabaseTables } from "./components/SupabaseTables";
import { SupabaseRLS } from "./components/SupabaseRLS";
import { SupabaseRPC } from "./components/SupabaseRPC";
import { SupabaseCron } from "./components/SupabaseCron";
import { SupabaseIndex } from "./components/SupabaseIndex";
import { SupabaseFunctions } from "./components/SupabaseFunctions";
import { SupabaseStorage } from "./components/SupabaseStorage";
import { ErrorLogs } from "./components/ErrorLogs";
import { Card, CardContent, CardHeader, CardTitle } from "@/features/shared/ui/card";
import { Badge } from "@/features/shared/ui/badge";
import { Database, Users, Settings, BarChart3, Shield, AlertTriangle } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

// ダッシュボードコンポーネント
const AdminDashboard = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">管理ダッシュボード</h1>
        <p className="text-muted-foreground">Supabase管理画面へようこそ</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">データベース</CardTitle>
            <Database className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">テーブル数</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">ユーザー</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,234</div>
            <p className="text-xs text-muted-foreground">登録ユーザー数</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">エラー</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">23</div>
            <p className="text-xs text-muted-foreground">今日のエラー数</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">設定</CardTitle>
            <Settings className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
            <p className="text-xs text-muted-foreground">アクティブな設定</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>最近のアクティビティ</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">新しいユーザーが登録されました</p>
                  <p className="text-xs text-muted-foreground">2分前</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">データベースバックアップが完了しました</p>
                  <p className="text-xs text-muted-foreground">1時間前</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium">エラーが発生しました</p>
                  <p className="text-xs text-muted-foreground">3時間前</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>システム状態</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm">データベース</span>
                <Badge variant="default">正常</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">ストレージ</span>
                <Badge variant="default">正常</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">エッジファンクション</span>
                <Badge variant="default">正常</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">認証</span>
                <Badge variant="default">正常</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

// 管理者権限チェック関数（AuthProviderのisAppAdminを使用）
const checkAdminPermission = async (isAppAdmin: () => Promise<boolean>): Promise<boolean> => {
  try {
    console.log('管理者権限チェック開始...');
    const result = await isAppAdmin();
    console.log('管理者権限チェック結果:', result);
    return result;
  } catch (error) {
    console.error('管理者権限チェックエラー:', error);
    return false;
  }
};

// アクセス拒否コンポーネント
const AccessDenied = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center max-w-md mx-auto p-8">
        <div className="mb-6">
          <Shield className="h-16 w-16 text-red-500 mx-auto mb-4" />
          <AlertTriangle className="h-8 w-8 text-yellow-500 mx-auto" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-4">アクセス不可</h1>
        <p className="text-gray-600 mb-6">
          この管理画面にアクセスするには管理者権限が必要です。
        </p>
        <button
          onClick={() => window.location.href = '/'}
          className="mt-6 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
        >
          ホームに戻る
        </button>
      </div>
    </div>
  );
};

export const AppAdmin = () => {
  const { user, loading, isAppAdmin } = useAuth();
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [isCheckingAdmin, setIsCheckingAdmin] = useState(false);

  useEffect(() => {
    // AuthProviderの認証状態が確定したら管理者権限をチェック
    if (!loading && user) {
      setIsCheckingAdmin(true);
      setTimeout(async () => {
        const adminPermission = await checkAdminPermission(isAppAdmin);
        setIsAdmin(adminPermission);
        setIsCheckingAdmin(false);
      }, 0);
    } else if (!loading && !user) {
      setIsAdmin(false);
    }
  }, [user, loading, isAppAdmin]);

  // 認証状態と管理者権限をチェック中
  if (loading || isCheckingAdmin || isAdmin === null) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p>認証状態と管理者権限を確認中...</p>
        </div>
      </div>
    );
  }

  // 未認証の場合はログインページを表示
  if (!user) {
    return <AdminLogin />;
  }

  // 認証済みだが管理者権限がない場合はアクセス拒否
  if (!isAdmin) {
    return <AccessDenied />;
  }

  // 認証済みかつ管理者権限がある場合は管理画面を表示
  return (
    <AdminLayout>
      <Routes>
        <Route path="/" element={<AdminDashboard />} />
        <Route path="/supabase/tables" element={<SupabaseTables />} />
        <Route path="/supabase/rls" element={<SupabaseRLS />} />
        <Route path="/supabase/rpc" element={<SupabaseRPC />} />
        <Route path="/supabase/cron" element={<SupabaseCron />} />
        <Route path="/supabase/indexes" element={<SupabaseIndex />} />
        <Route path="/supabase/functions" element={<SupabaseFunctions />} />
        <Route path="/supabase/storage" element={<SupabaseStorage />} />
        <Route path="/logs" element={<ErrorLogs />} />
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Routes>
    </AdminLayout>
  );
};
