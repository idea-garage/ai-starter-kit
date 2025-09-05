import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/features/shared/ui/card";
import { Button } from "@/features/shared/ui/button";
import { Badge } from "@/features/shared/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/features/shared/ui/table";
import { ScrollArea } from "@/features/shared/ui/scroll-area";
import { RefreshCw, Shield, CheckCircle, XCircle, AlertTriangle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { adminApiService } from "../services/admin-api.service";
import { cn } from "@/lib/utils";
import { Skeleton } from "@/features/shared/ui/skeleton";

interface RLSPolicy {
  schemaname: string;
  tablename: string;
  policyname: string;
  permissive: string;
  roles: string[];
  cmd: string;
  qual: string | null;
  with_check: string | null;
}

export const SupabaseRLS = () => {
  // React QueryでRLSポリシー一覧をキャッシュ
  const { 
    data: policies = [], 
    isLoading, 
    error, 
    refetch: refetchPolicies 
  } = useQuery({
    queryKey: ['admin-rls-policies'],
    queryFn: async () => {
      // エッジファンクション経由でRLSポリシーを取得
      console.log('RLSポリシー取得開始...');
      const response = await adminApiService.getRLSPolicies();
      console.log('RLSポリシー取得レスポンス:', response);
      if (response.error) {
        console.error('RLSポリシー取得エラー:', response.error);
        throw new Error(response.error);
      }
      console.log('RLSポリシーデータ:', response.data);
      return response.data || [];
    },
    staleTime: 5 * 60 * 1000, // 5分間キャッシュ
    gcTime: 10 * 60 * 1000, // 10分間メモリに保持
  });

  const getCommandBadgeVariant = (cmd: string) => {
    switch (cmd.toLowerCase()) {
      case 'select': return 'default';
      case 'insert': return 'secondary';
      case 'update': return 'outline';
      case 'delete': return 'destructive';
      default: return 'default';
    }
  };

  const getPermissiveIcon = (permissive: string) => {
    return permissive === 'PERMISSIVE' ? (
      <CheckCircle className="h-4 w-4 text-green-500" />
    ) : (
      <XCircle className="h-4 w-4 text-red-500" />
    );
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-3xl font-bold">RLS (Row Level Security)</h1>
          <p className="text-muted-foreground">テーブルレベルのセキュリティポリシーを管理</p>
        </div>
        <Button onClick={() => {
          console.log('RLS更新ボタンクリック');
          refetchPolicies();
        }} disabled={isLoading}>
          <RefreshCw className={cn("mr-2 h-4 w-4", isLoading && "animate-spin")} />
          更新
        </Button>
      </div>

      <div className="flex-1 border rounded-md overflow-hidden">
        <div className="p-4 border-b">
          <div className="flex items-center">
            <Shield className="mr-2 h-5 w-5" />
            <h2 className="text-lg font-semibold">RLSポリシー一覧</h2>
          </div>
        </div>
        <ScrollArea className="h-full">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>スキーマ</TableHead>
                  <TableHead>テーブル</TableHead>
                  <TableHead>ポリシー名</TableHead>
                  <TableHead>タイプ</TableHead>
                  <TableHead>コマンド</TableHead>
                  <TableHead>ロール</TableHead>
                  <TableHead>条件</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {policies.map((policy, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{policy.schemaname}</TableCell>
                    <TableCell>{policy.tablename}</TableCell>
                    <TableCell>{policy.policyname}</TableCell>
                    <TableCell>
                      <div className="flex items-center">
                        {getPermissiveIcon(policy.permissive)}
                        <span className="ml-2 text-sm">
                          {policy.permissive === 'PERMISSIVE' ? '許可' : '制限'}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={getCommandBadgeVariant(policy.cmd)}>
                        {policy.cmd.toUpperCase()}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {(Array.isArray(policy.roles) ? policy.roles : [policy.roles]).map((role, roleIndex) => (
                          <Badge key={roleIndex} variant="outline" className="text-xs">
                            {role}
                          </Badge>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell className="max-w-xs">
                      <div className="truncate text-sm text-muted-foreground">
                        {policy.qual || policy.with_check || '-'}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
        </ScrollArea>
      </div>
    </div>
  );
};
