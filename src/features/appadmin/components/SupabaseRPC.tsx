import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/features/shared/ui/card";
import { Button } from "@/features/shared/ui/button";
import { Input } from "@/features/shared/ui/input";
import { Badge } from "@/features/shared/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/features/shared/ui/table";
import { ScrollArea } from "@/features/shared/ui/scroll-area";
import { Textarea } from "@/features/shared/ui/textarea";
import { RefreshCw, Play, Code as CodeIcon, AlertTriangle } from "lucide-react";
import { Skeleton } from "@/features/shared/ui/skeleton";
import { supabase } from "@/integrations/supabase/client";
import { adminApiService } from "../services/admin-api.service";
import { cn } from "@/lib/utils";

interface RPCFunction {
  routine_name: string;
  routine_type: string;
  data_type: string;
  routine_definition: string;
  specific_name: string;
}

export const SupabaseRPC = () => {
  const [selectedFunction, setSelectedFunction] = useState<RPCFunction | null>(null);
  const [functionParams, setFunctionParams] = useState<string>("");
  const [functionResult, setFunctionResult] = useState<any>(null);
  const [isExecuting, setIsExecuting] = useState(false);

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
      // エッジファンクションの情報をRPC関数形式に変換
      return (response.data as any[])?.map((func: any) => ({
        routine_name: func.name,
        routine_type: 'FUNCTION',
        data_type: 'void',
        routine_definition: func.definition || '',
        specific_name: func.name
      })) || [];
    },
    staleTime: 5 * 60 * 1000, // 5分間キャッシュ
    gcTime: 10 * 60 * 1000, // 10分間メモリに保持
  });


  const executeFunction = async () => {
    if (!selectedFunction) return;
    
    setIsExecuting(true);
    try {
      let params = {};
      if (functionParams.trim()) {
        try {
          params = JSON.parse(functionParams);
        } catch (e) {
          setFunctionResult({ error: 'パラメータのJSON形式が正しくありません' });
          return;
        }
      }

      const { data, error } = await supabase.rpc(selectedFunction.routine_name as any, params);
      if (error) throw error;
      setFunctionResult(data);
    } catch (error) {
      setFunctionResult({ error: error.message });
    } finally {
      setIsExecuting(false);
    }
  };


  const getFunctionTypeBadge = (type: string) => {
    if (!type) return 'outline';
    switch (type.toLowerCase()) {
      case 'function': return 'default';
      case 'procedure': return 'secondary';
      default: return 'outline';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">RPC (Remote Procedure Call)</h1>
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
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center">
                <CodeIcon className="mr-2 h-5 w-5" />
                RPC関数一覧
              </div>
              {!isLoading && (
                <Badge variant="secondary">
                  {functions.length}件
                </Badge>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-96">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>関数名</TableHead>
                    <TableHead>タイプ</TableHead>
                    <TableHead>戻り値型</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {isLoading ? (
                    Array.from({ length: 5 }).map((_, index) => (
                      <TableRow key={index}>
                        <TableCell><Skeleton className="h-4 w-24" /></TableCell>
                        <TableCell><Skeleton className="h-4 w-16" /></TableCell>
                        <TableCell><Skeleton className="h-4 w-12" /></TableCell>
                      </TableRow>
                    ))
                  ) : (
                    functions.map((func) => (
                    <TableRow 
                      key={func.specific_name}
                      className="cursor-pointer hover:bg-accent"
                      onClick={() => setSelectedFunction(func)}
                    >
                      <TableCell className="font-medium">{func.routine_name}</TableCell>
                      <TableCell>
                        <Badge variant={getFunctionTypeBadge(func.routine_type)}>
                          {func.routine_type}
                        </Badge>
                      </TableCell>
                      <TableCell>{func.data_type}</TableCell>
                    </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </ScrollArea>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Play className="mr-2 h-5 w-5" />
              関数実行
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {selectedFunction ? (
              <>
                <div>
                  <h3 className="font-medium mb-2">選択中の関数: {selectedFunction.routine_name}</h3>
                  <div className="bg-muted p-3 rounded text-sm">
                    <div className="flex items-center mb-2">
                      <CodeIcon className="mr-2 h-4 w-4" />
                      <span className="font-medium">定義:</span>
                    </div>
                    <pre className="text-xs overflow-x-auto">
                      {selectedFunction.routine_definition}
                    </pre>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">
                    パラメータ (JSON形式)
                  </label>
                  <Textarea
                    placeholder='{"param1": "value1", "param2": "value2"}'
                    value={functionParams}
                    onChange={(e) => setFunctionParams(e.target.value)}
                    className="min-h-20"
                  />
                </div>

                <Button 
                  onClick={executeFunction} 
                  disabled={isExecuting}
                  className="w-full"
                >
                  <Play className={cn("mr-2 h-4 w-4", isExecuting && "animate-pulse")} />
                  {isExecuting ? '実行中...' : '関数を実行'}
                </Button>

                {functionResult && (
                  <div>
                    <h4 className="font-medium mb-2">実行結果:</h4>
                    <div className="bg-muted p-3 rounded text-sm">
                      <pre className="text-xs overflow-x-auto">
                        {JSON.stringify(functionResult, null, 2)}
                      </pre>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center text-muted-foreground py-8">
                <CodeIcon className="mx-auto h-12 w-12 mb-4" />
                <p>関数を選択してください</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
