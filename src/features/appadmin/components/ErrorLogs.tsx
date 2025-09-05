import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/features/shared/ui/card";
import { Button } from "@/features/shared/ui/button";
import { Input } from "@/features/shared/ui/input";
import { Badge } from "@/features/shared/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/features/shared/ui/table";
import { ScrollArea } from "@/features/shared/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/features/shared/ui/tabs";
import { RefreshCw, AlertTriangle, Search, Filter, Download } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { cn } from "@/lib/utils";
import { adminApiService } from "../services/admin-api.service";

interface ErrorLog {
  id: string;
  timestamp: string;
  level: 'error' | 'warn' | 'info' | 'debug';
  message: string;
  source: string;
  user_id?: string;
  session_id?: string;
  metadata?: any;
  stack_trace?: string;
}

interface LogStats {
  total_errors: number;
  errors_today: number;
  errors_this_week: number;
  top_errors: Array<{
    message: string;
    count: number;
  }>;
}

export const ErrorLogs = () => {
  const [logs, setLogs] = useState<ErrorLog[]>([]);
  const [stats, setStats] = useState<LogStats | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [levelFilter, setLevelFilter] = useState<string>("all");
  const [selectedLog, setSelectedLog] = useState<ErrorLog | null>(null);

  const fetchLogs = async () => {
    setIsLoading(true);
    try {
      const response = await adminApiService.getErrorLogs();
      if (response.error) throw new Error(response.error);
      setLogs(response.data || []);
    } catch (error) {
      console.error('ログ取得エラー:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchLogStats = async () => {
    try {
      const response = await adminApiService.getLogStats();
      if (response.error) throw new Error(response.error);
      setStats(response.data);
    } catch (error) {
      console.error('ログ統計取得エラー:', error);
    }
  };

  const exportLogs = async () => {
    try {
      const csvContent = logs.map(log => 
        `${log.timestamp},${log.level},${log.source},"${log.message.replace(/"/g, '""')}"`
      ).join('\n');
      
      const blob = new Blob([`timestamp,level,source,message\n${csvContent}`], { 
        type: 'text/csv' 
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `error-logs-${new Date().toISOString().split('T')[0]}.csv`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('ログエクスポートエラー:', error);
    }
  };

  useEffect(() => {
    fetchLogs();
    fetchLogStats();
  }, []);

  const filteredLogs = logs.filter(log => {
    const matchesSearch = log.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.source.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLevel = levelFilter === 'all' || log.level === levelFilter;
    return matchesSearch && matchesLevel;
  });

  const getLevelBadge = (level: string) => {
    switch (level) {
      case 'error': return 'destructive';
      case 'warn': return 'secondary';
      case 'info': return 'default';
      case 'debug': return 'outline';
      default: return 'outline';
    }
  };

  const getLevelLabel = (level: string) => {
    switch (level) {
      case 'error': return 'エラー';
      case 'warn': return '警告';
      case 'info': return '情報';
      case 'debug': return 'デバッグ';
      default: return level;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('ja-JP');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">エラーログ</h1>
          <p className="text-muted-foreground">アプリケーションのエラーとログを監視</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" onClick={exportLogs}>
            <Download className="mr-2 h-4 w-4" />
            エクスポート
          </Button>
          <Button onClick={fetchLogs} disabled={isLoading}>
            <RefreshCw className={cn("mr-2 h-4 w-4", isLoading && "animate-spin")} />
            更新
          </Button>
        </div>
      </div>

      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <AlertTriangle className="h-4 w-4 text-red-500" />
                <div>
                  <p className="text-sm text-muted-foreground">総エラー数</p>
                  <p className="text-2xl font-bold">{stats.total_errors}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <AlertTriangle className="h-4 w-4 text-orange-500" />
                <div>
                  <p className="text-sm text-muted-foreground">今日のエラー</p>
                  <p className="text-2xl font-bold">{stats.errors_today}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <AlertTriangle className="h-4 w-4 text-yellow-500" />
                <div>
                  <p className="text-sm text-muted-foreground">今週のエラー</p>
                  <p className="text-2xl font-bold">{stats.errors_this_week}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Filter className="h-4 w-4 text-blue-500" />
                <div>
                  <p className="text-sm text-muted-foreground">フィルタ済み</p>
                  <p className="text-2xl font-bold">{filteredLogs.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      <div className="flex space-x-4">
        <Input
          placeholder="ログを検索..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-sm"
        />
        <select
          value={levelFilter}
          onChange={(e) => setLevelFilter(e.target.value)}
          className="px-3 py-2 border rounded-md"
        >
          <option value="all">すべてのレベル</option>
          <option value="error">エラーのみ</option>
          <option value="warn">警告のみ</option>
          <option value="info">情報のみ</option>
          <option value="debug">デバッグのみ</option>
        </select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <AlertTriangle className="mr-2 h-5 w-5" />
              ログ一覧
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-96">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>時刻</TableHead>
                    <TableHead>レベル</TableHead>
                    <TableHead>ソース</TableHead>
                    <TableHead>メッセージ</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredLogs.map((log) => (
                    <TableRow 
                      key={log.id}
                      className="cursor-pointer hover:bg-accent"
                      onClick={() => setSelectedLog(log)}
                    >
                      <TableCell className="text-sm">
                        {formatDate(log.timestamp)}
                      </TableCell>
                      <TableCell>
                        <Badge variant={getLevelBadge(log.level)}>
                          {getLevelLabel(log.level)}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm">{log.source}</TableCell>
                      <TableCell className="max-w-xs">
                        <div className="truncate text-sm">
                          {log.message}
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
            <CardTitle>ログ詳細</CardTitle>
          </CardHeader>
          <CardContent>
            {selectedLog ? (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="font-medium">時刻:</p>
                    <p className="text-muted-foreground">{formatDate(selectedLog.timestamp)}</p>
                  </div>
                  <div>
                    <p className="font-medium">レベル:</p>
                    <Badge variant={getLevelBadge(selectedLog.level)}>
                      {getLevelLabel(selectedLog.level)}
                    </Badge>
                  </div>
                  <div>
                    <p className="font-medium">ソース:</p>
                    <p className="text-muted-foreground">{selectedLog.source}</p>
                  </div>
                  <div>
                    <p className="font-medium">ユーザーID:</p>
                    <p className="text-muted-foreground">{selectedLog.user_id || '-'}</p>
                  </div>
                </div>
                
                <div>
                  <p className="font-medium mb-2">メッセージ:</p>
                  <div className="bg-muted p-3 rounded text-sm">
                    {selectedLog.message}
                  </div>
                </div>

                {selectedLog.stack_trace && (
                  <div>
                    <p className="font-medium mb-2">スタックトレース:</p>
                    <div className="bg-muted p-3 rounded text-sm">
                      <pre className="text-xs overflow-x-auto">
                        {selectedLog.stack_trace}
                      </pre>
                    </div>
                  </div>
                )}

                {selectedLog.metadata && (
                  <div>
                    <p className="font-medium mb-2">メタデータ:</p>
                    <div className="bg-muted p-3 rounded text-sm">
                      <pre className="text-xs overflow-x-auto">
                        {JSON.stringify(selectedLog.metadata, null, 2)}
                      </pre>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center justify-center h-96">
                <div className="text-center text-muted-foreground">
                  <Search className="mx-auto h-12 w-12 mb-4" />
                  <p>ログを選択してください</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
