import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/features/shared/ui/card";
import { Button } from "@/features/shared/ui/button";
import { Badge } from "@/features/shared/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/features/shared/ui/table";
import { ScrollArea } from "@/features/shared/ui/scroll-area";
import { RefreshCw, Zap, Play, Code, ExternalLink, Clock, AlertTriangle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { adminApiService } from "../services/admin-api.service";
import { cn } from "@/lib/utils";

interface EdgeFunction {
  id: string;
  name: string;
  status: 'active' | 'inactive' | 'error';
  created_at: string;
  updated_at: string;
  version: number;
  import_map: boolean;
  verify_jwt: boolean;
  deployment_id: string;
  project_id: string;
}

interface FunctionLog {
  id: string;
  function_id: string;
  timestamp: string;
  level: 'info' | 'warn' | 'error';
  message: string;
  metadata?: any;
}

export const SupabaseFunctions = () => {
  const [logs, setLogs] = useState<FunctionLog[]>([]);
  const [selectedFunction, setSelectedFunction] = useState<EdgeFunction | null>(null);

  // React Queryでエッジファンクション一覧をキャッシュ
  const { 
    data: functions = [], 
    isLoading, 
    error, 
    refetch: refetchFunctions 
  } = useQuery({
    queryKey: ['admin-edge-functions'],
    queryFn: async () => {
      const response = await adminApiService.getEdgeFunctions();
      if (response.error) throw new Error(response.error);
      return response.data || [];
    },
    staleTime: 5 * 60 * 1000, // 5分間キャッシュ
    cacheTime: 10 * 60 * 1000, // 10分間メモリに保持
  });


  const fetchFunctionLogs = async (functionId: string) => {
    try {
      const { data, error } = await supabase.rpc('get_function_logs', {
        function_id: functionId
      });
      if (error) throw error;
      setLogs(data || []);
    } catch (error) {
      console.error('ログ取得エラー:', error);
    }
  };

  const invokeFunction = async (functionName: string) => {
    try {
      const { data, error } = await supabase.functions.invoke(functionName, {
        body: { test: true }
      });
      if (error) throw error;
      console.log('関数実行結果:', data);
    } catch (error) {
      console.error('関数実行エラー:', error);
    }
  };


  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active': return 'default';
      case 'inactive': return 'secondary';
      case 'error': return 'destructive';
      default: return 'outline';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'active': return 'アクティブ';
      case 'inactive': return '非アクティブ';
      case 'error': return 'エラー';
      default: return '不明';
    }
  };

  const getLogLevelBadge = (level: string) => {
    switch (level) {
      case 'error': return 'destructive';
      case 'warn': return 'secondary';
      case 'info': return 'default';
      default: return 'outline';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('ja-JP');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">エッジファンクション</h1>
          <p className="text-muted-foreground">エッジファンクション経由でSupabase管理APIにアクセス</p>
        </div>
        <Button onClick={() => refetchFunctions()} disabled={isLoading}>
          <RefreshCw className={cn("mr-2 h-4 w-4", isLoading && "animate-spin")} />
          更新
        </Button>
      </div>

      {error && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2 text-red-800">
              <AlertTriangle className="h-4 w-4" />
              <span className="text-sm font-medium">エラー: {error.message}</span>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Zap className="mr-2 h-5 w-5" />
              エッジファンクション一覧
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-96">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>関数名</TableHead>
                    <TableHead>状態</TableHead>
                    <TableHead>バージョン</TableHead>
                    <TableHead>操作</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {functions.map((func, index) => (
                    <TableRow 
                      key={func.id || `func-${index}`}
                      className="cursor-pointer hover:bg-accent"
                      onClick={() => {
                        setSelectedFunction(func);
                        fetchFunctionLogs(func.id);
                      }}
                    >
                      <TableCell className="font-medium">{func.name}</TableCell>
                      <TableCell>
                        <Badge variant={getStatusBadge(func.status)}>
                          {getStatusLabel(func.status)}
                        </Badge>
                      </TableCell>
                      <TableCell>v{func.version}</TableCell>
                      <TableCell>
                        <div className="flex space-x-1">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={(e) => {
                              e.stopPropagation();
                              invokeFunction(func.name);
                            }}
                          >
                            <Play className="h-3 w-3" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={(e) => {
                              e.stopPropagation();
                              window.open(`https://supabase.com/dashboard/project/${func.project_id}/functions/${func.id}`, '_blank');
                            }}
                          >
                            <ExternalLink className="h-3 w-3" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </ScrollArea>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Code className="mr-2 h-5 w-5" />
              関数ログ
            </CardTitle>
          </CardHeader>
          <CardContent>
            {selectedFunction ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium">{selectedFunction.name}</h3>
                  <Badge variant={getStatusBadge(selectedFunction.status)}>
                    {getStatusLabel(selectedFunction.status)}
                  </Badge>
                </div>
                
                <ScrollArea className="h-80">
                  <div className="space-y-2">
                    {logs.map((log, index) => (
                      <div key={log.id || `log-${index}`} className="border rounded p-3 text-sm">
                        <div className="flex items-center justify-between mb-2">
                          <Badge variant={getLogLevelBadge(log.level)} className="text-xs">
                            {log.level.toUpperCase()}
                          </Badge>
                          <span className="text-muted-foreground text-xs">
                            {formatDate(log.timestamp)}
                          </span>
                        </div>
                        <p className="text-sm">{log.message}</p>
                        {log.metadata && (
                          <pre className="text-xs text-muted-foreground mt-2 overflow-x-auto">
                            {JSON.stringify(log.metadata, null, 2)}
                          </pre>
                        )}
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </div>
            ) : (
              <div className="flex items-center justify-center h-80">
                <div className="text-center text-muted-foreground">
                  <Code className="mx-auto h-12 w-12 mb-4" />
                  <p>関数を選択してください</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {functions.length === 0 && (
        <Card>
          <CardContent className="flex items-center justify-center h-32">
            <div className="text-center text-muted-foreground">
              <Zap className="mx-auto h-8 w-8 mb-2" />
              <p>エッジファンクションがありません</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
