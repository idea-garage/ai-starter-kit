import { Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { Banana } from "lucide-react";
import Index from "@/features/auth/Index";
import { BanananoIndex } from "@/features/bananano/Index";
import NotFound from "@/components/NotFound";
import { isDemoModeEnabled } from "@/config/app";
import { DemoMainApp } from "@/features/bananano-demo/components/DemoMainApp";
import { useAuth } from "@/contexts/AuthContext";
import { DevIndexPage } from "@/dev/pages/DevIndexPage";
// import { AppAdmin } from "@/features/appadmin/Index"; // 管理画面

// AppRouteコンポーネント（AuthContextを使用）
const AppRoute = () => {
  const { user, loading, signOut } = useAuth();

  const handleLogout = async () => {
    await signOut();
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Banana className="w-12 h-12 text-accent mx-auto mb-4 animate-pulse" />
          <p className="text-muted-foreground">読み込み中...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/" replace />;
  }

  return <BanananoIndex user={user} onLogout={handleLogout} />;
};

// DevRouteコンポーネント（認証必須）
const DevRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Banana className="w-12 h-12 text-accent mx-auto mb-4 animate-pulse" />
          <p className="text-muted-foreground">読み込み中...</p>
        </div>
      </div>
    );
  }

  // デモモードでは認証をスキップ
  if (!isDemoModeEnabled() && !user) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};


export const AppRoutes = () => {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Banana className="w-12 h-12 text-accent mx-auto mb-4 animate-pulse" />
          <p className="text-muted-foreground">管理画面を読み込み中...</p>
        </div>
      </div>
    }>
      <Routes>
        <Route 
          path="/" 
          element={
            isDemoModeEnabled() ? (
              <Navigate to="/demo" replace />
            ) : (
              <Index />
            )
          } 
        />
        <Route path="/demo" element={<DemoMainApp />} />
        <Route path="/app/*" element={<AppRoute />} />
        {/* 開発・テスト用ルート（認証必須） */}
        <Route path="/dev" element={<DevRoute><DevIndexPage /></DevRoute>} />
        {/* 管理画面ルート（配布パッケージで除外） */}
        {/* <Route path="/admin/*" element={<AppAdmin />} /> */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
};
