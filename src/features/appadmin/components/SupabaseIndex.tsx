import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/features/shared/ui/card";
import { Button } from "@/features/shared/ui/button";
import { Input } from "@/features/shared/ui/input";
import { Badge } from "@/features/shared/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/features/shared/ui/table";
import { ScrollArea } from "@/features/shared/ui/scroll-area";
import { RefreshCw, Hash, TrendingUp, TrendingDown, Search } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { cn } from "@/lib/utils";
import { adminApiService } from "../services/admin-api.service";

interface IndexInfo {
  indexname: string;
  tablename: string;
  indexdef: string;
  indexsize: string;
  indexscantype: string;
  is_unique: boolean;
  is_primary: boolean;
  is_partial: boolean;
  is_immediate: boolean;
  is_clustered: boolean;
}

export const SupabaseIndex = () => {
  const [indexes, setIndexes] = useState<IndexInfo[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState<'size' | 'name'>('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  const fetchIndexes = async () => {
    setIsLoading(true);
    try {
      const response = await adminApiService.getIndexes();
      if (response.error) throw new Error(response.error);
      setIndexes(response.data || []);
    } catch (error) {
      console.error('インデックス取得エラー:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchIndexes();
  }, []);

  const filteredIndexes = indexes
    .filter(index =>
      index.indexname.toLowerCase().includes(searchTerm.toLowerCase()) ||
      index.tablename.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      let comparison = 0;
      
      if (sortBy === 'name') {
        comparison = a.indexname.localeCompare(b.indexname);
      } else if (sortBy === 'size') {
        const sizeA = parseFloat(a.indexsize.replace(/[^\d.]/g, '')) || 0;
        const sizeB = parseFloat(b.indexsize.replace(/[^\d.]/g, '')) || 0;
        comparison = sizeA - sizeB;
      }
      
      return sortOrder === 'asc' ? comparison : -comparison;
    });

  const getIndexTypeBadge = (indexdef: string) => {
    if (indexdef.includes('UNIQUE')) return 'default';
    if (indexdef.includes('PRIMARY KEY')) return 'secondary';
    if (indexdef.includes('btree')) return 'outline';
    return 'default';
  };

  const getIndexTypeLabel = (indexdef: string) => {
    if (indexdef.includes('UNIQUE')) return 'UNIQUE';
    if (indexdef.includes('PRIMARY KEY')) return 'PRIMARY';
    if (indexdef.includes('btree')) return 'BTREE';
    if (indexdef.includes('gin')) return 'GIN';
    if (indexdef.includes('gist')) return 'GIST';
    return 'INDEX';
  };

  const formatSize = (size: string) => {
    const sizeNum = parseFloat(size.replace(/[^\d.]/g, ''));
    if (sizeNum >= 1024) {
      return `${(sizeNum / 1024).toFixed(1)} MB`;
    }
    return `${sizeNum.toFixed(1)} KB`;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">インデックス</h1>
          <p className="text-muted-foreground">データベースのインデックスを管理・監視</p>
        </div>
        <Button onClick={fetchIndexes} disabled={isLoading}>
          <RefreshCw className={cn("mr-2 h-4 w-4", isLoading && "animate-spin")} />
          更新
        </Button>
      </div>

      <div className="flex space-x-4">
        <Input
          placeholder="インデックスまたはテーブルを検索..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-sm"
        />
        <div className="flex space-x-2">
          <Button
            variant={sortBy === 'name' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSortBy('name')}
          >
            名前
          </Button>
          <Button
            variant={sortBy === 'size' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSortBy('size')}
          >
            サイズ
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
          >
            {sortOrder === 'asc' ? (
              <TrendingUp className="h-4 w-4" />
            ) : (
              <TrendingDown className="h-4 w-4" />
            )}
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Hash className="mr-2 h-5 w-5" />
            インデックス一覧
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-96">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>インデックス名</TableHead>
                  <TableHead>テーブル</TableHead>
                  <TableHead>タイプ</TableHead>
                  <TableHead>サイズ</TableHead>
                  <TableHead>スキャンタイプ</TableHead>
                  <TableHead>属性</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredIndexes.map((index) => (
                  <TableRow key={index.indexname}>
                    <TableCell className="font-medium">{index.indexname}</TableCell>
                    <TableCell>{index.tablename}</TableCell>
                    <TableCell>
                      <Badge variant={getIndexTypeBadge(index.indexdef)}>
                        {getIndexTypeLabel(index.indexdef)}
                      </Badge>
                    </TableCell>
                    <TableCell>{formatSize(index.indexsize)}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{index.indexscantype}</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {index.is_unique && (
                          <Badge variant="default" className="text-xs">UNIQUE</Badge>
                        )}
                        {index.is_primary && (
                          <Badge variant="secondary" className="text-xs">PRIMARY</Badge>
                        )}
                        {index.is_partial && (
                          <Badge variant="outline" className="text-xs">PARTIAL</Badge>
                        )}
                        {index.is_clustered && (
                          <Badge variant="outline" className="text-xs">CLUSTERED</Badge>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </ScrollArea>
        </CardContent>
      </Card>

      {filteredIndexes.length === 0 && (
        <Card>
          <CardContent className="flex items-center justify-center h-32">
            <div className="text-center text-muted-foreground">
              <Search className="mx-auto h-8 w-8 mb-2" />
              <p>インデックスが見つかりません</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
