import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/features/shared/ui/card";
import { Button } from "@/features/shared/ui/button";
import { Input } from "@/features/shared/ui/input";
import { Badge } from "@/features/shared/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/features/shared/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/features/shared/ui/tabs";
import { ScrollArea } from "@/features/shared/ui/scroll-area";
import { RefreshCw, Search, Database, Eye, Table as TableIcon, AlertTriangle } from "lucide-react";
import { Skeleton } from "@/features/shared/ui/skeleton";
import { supabase } from "@/integrations/supabase/client";
import { adminApiService } from "../services/admin-api.service";
import { cn } from "@/lib/utils";

interface TableInfo {
  table_name: string;
  table_type: 'BASE TABLE' | 'VIEW';
  table_schema: string;
  row_count?: number;
}

interface ColumnInfo {
  column_name: string;
  data_type: string;
  is_nullable: string;
  column_default: string | null;
  character_maximum_length: number | null;
}

export const SupabaseTables = () => {
  const [selectedTable, setSelectedTable] = useState<string>("");
  const [searchTerm, setSearchTerm] = useState("");
  const [tableData, setTableData] = useState<any[]>([]);

  // React Queryでテーブル一覧をキャッシュ
  const { 
    data: tablesData, 
    isLoading: tablesLoading, 
    error: tablesError, 
    refetch: refetchTables 
  } = useQuery({
    queryKey: ['admin-tables'],
    queryFn: async () => {
      const response = await adminApiService.getTablesInfo();
      if (response.error) throw new Error(response.error);
      return response.data || [];
    },
    staleTime: 5 * 60 * 1000, // 5分間キャッシュ
    gcTime: 10 * 60 * 1000, // 10分間メモリに保持
  });

  // React Queryでテーブル詳細をキャッシュ
  const { 
    data: columnsData, 
    isLoading: columnsLoading, 
    error: columnsError 
  } = useQuery({
    queryKey: ['admin-table-columns', selectedTable],
    queryFn: async () => {
      if (!selectedTable) return [];
      const response = await adminApiService.getTableDetails(selectedTable);
      if (response.error) throw new Error(response.error);
      return response.data || [];
    },
    enabled: !!selectedTable, // selectedTableがある時のみ実行
    staleTime: 5 * 60 * 1000, // 5分間キャッシュ
  });

  // データを分離
  // tablesData, columnsDataの型を明示してfilterエラーを防ぐ
  const safeTablesData: TableInfo[] = Array.isArray(tablesData) ? tablesData : [];
  const safeColumnsData: ColumnInfo[] = Array.isArray(columnsData) ? columnsData : [];

  const tables = safeTablesData.filter((t) => t.table_type === 'BASE TABLE');
  const views = safeTablesData.filter((t) => t.table_type === 'VIEW');
  const columns = safeColumnsData;

  // エラーメッセージを統合
  const error = tablesError?.message || columnsError?.message || null;
  const isLoading = tablesLoading || columnsLoading;

  // 動的にテーブルデータを取得
  const fetchTableData = async (tableName: string) => {
    try {
      const { data, error } = await supabase
        .from(tableName)
        .select('*')
        .limit(100);
      
      if (error) throw error;
      setTableData(data || []);
    } catch (error) {
      console.error('データ取得エラー:', error);
    }
  };

  const handleTableSelect = (tableName: string) => {
    setSelectedTable(tableName);
    fetchTableData(tableName);
  };

  const filteredTables = tables.filter(table =>
    table.table_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredViews = views.filter(view =>
    view.table_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-3xl font-bold">テーブル・ビュー</h1>
          <p className="text-muted-foreground">エッジファンクション経由でSupabase管理APIにアクセス</p>
        </div>
        <Button onClick={() => refetchTables()} disabled={isLoading}>
          <RefreshCw className={cn("mr-2 h-4 w-4", isLoading && "animate-spin")} />
          更新
        </Button>
      </div>

      {error && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2 text-red-800">
              <AlertTriangle className="h-4 w-4" />
              <span className="text-sm font-medium">エラー: {error}</span>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="flex space-x-4 flex-1">
        <div className="w-1/3 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <Database className="mr-2 h-5 w-5" />
              <h2 className="text-lg font-semibold">テーブル一覧</h2>
            </div>
            {!isLoading && (
              <Badge variant="secondary">
                {filteredTables.length}件
              </Badge>
            )}
          </div>
          <Input
            placeholder="テーブルを検索..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="mb-4"
          />
          <ScrollArea className="flex-1 border rounded-md">
                <div className="space-y-2">
                  {isLoading ? (
                    Array.from({ length: 8 }).map((_, index) => (
                      <div key={index} className="flex items-center justify-between p-2 rounded">
                        <div className="flex items-center">
                          <Skeleton className="mr-2 h-4 w-4" />
                          <Skeleton className="h-4 w-24" />
                        </div>
                        <Skeleton className="h-4 w-12" />
                      </div>
                    ))
                  ) : (
                    filteredTables.map((table) => (
                    <div
                      key={table.table_name}
                      className={cn(
                        "flex items-center justify-between p-2 rounded cursor-pointer hover:bg-accent",
                        selectedTable === table.table_name && "bg-accent"
                      )}
                      onClick={() => handleTableSelect(table.table_name)}
                    >
                      <div className="flex items-center">
                        <TableIcon className="mr-2 h-4 w-4" />
                        <span className="text-sm font-medium">{table.table_name}</span>
                      </div>
                      <Badge variant="secondary">{table.table_schema}</Badge>
                    </div>
                    ))
                  )}
                </div>
          </ScrollArea>
        </div>

        <div className="w-2/3 flex flex-col">
          {selectedTable ? (
            <Tabs defaultValue="structure" className="flex flex-col flex-1">
              <TabsList className="mb-4">
                <TabsTrigger value="structure">構造</TabsTrigger>
                <TabsTrigger value="data">データ</TabsTrigger>
              </TabsList>
              
              <TabsContent value="structure" className="flex-1 flex flex-col">
                <div className="mb-4">
                  <h2 className="text-lg font-semibold">テーブル構造: {selectedTable}</h2>
                </div>
                <div className="flex-1 border rounded-md overflow-hidden">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>カラム名</TableHead>
                          <TableHead>データ型</TableHead>
                          <TableHead>NULL許可</TableHead>
                          <TableHead>デフォルト値</TableHead>
                          <TableHead>最大長</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {columnsLoading ? (
                          Array.from({ length: 5 }).map((_, index) => (
                            <TableRow key={index}>
                              <TableCell><Skeleton className="h-4 w-20" /></TableCell>
                              <TableCell><Skeleton className="h-4 w-16" /></TableCell>
                              <TableCell><Skeleton className="h-4 w-8" /></TableCell>
                              <TableCell><Skeleton className="h-4 w-12" /></TableCell>
                              <TableCell><Skeleton className="h-4 w-8" /></TableCell>
                            </TableRow>
                          ))
                        ) : (
                          columns.map((column) => (
                          <TableRow key={column.column_name}>
                            <TableCell className="font-medium">{column.column_name}</TableCell>
                            <TableCell>{column.data_type}</TableCell>
                            <TableCell>
                              <Badge variant={column.is_nullable === 'YES' ? 'default' : 'secondary'}>
                                {column.is_nullable === 'YES' ? 'YES' : 'NO'}
                              </Badge>
                            </TableCell>
                            <TableCell>{column.column_default || '-'}</TableCell>
                            <TableCell>{column.character_maximum_length || '-'}</TableCell>
                          </TableRow>
                          ))
                        )}
                      </TableBody>
                    </Table>
                </div>
              </TabsContent>
              
              <TabsContent value="data" className="flex-1 flex flex-col">
                <div className="mb-4">
                  <h2 className="text-lg font-semibold">テーブルデータ: {selectedTable}</h2>
                </div>
                <div className="flex-1 border rounded-md overflow-hidden">
                  <ScrollArea className="h-full">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            {columns.map((column) => (
                              <TableHead key={column.column_name}>{column.column_name}</TableHead>
                            ))}
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {tableData.map((row, index) => (
                            <TableRow key={index}>
                              {columns.map((column) => (
                                <TableCell key={column.column_name}>
                                  {row[column.column_name]?.toString() || '-'}
                                </TableCell>
                              ))}
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                  </ScrollArea>
                </div>
              </TabsContent>
            </Tabs>
          ) : (
            <div className="flex-1 flex items-center justify-center text-muted-foreground">
              <div className="text-center">
                <Database className="mx-auto h-12 w-12 mb-4" />
                <p>テーブルを選択してください</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
