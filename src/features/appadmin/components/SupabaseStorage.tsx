import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/features/shared/ui/card";
import { Button } from "@/features/shared/ui/button";
import { Input } from "@/features/shared/ui/input";
import { Badge } from "@/features/shared/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/features/shared/ui/table";
import { ScrollArea } from "@/features/shared/ui/scroll-area";
import { RefreshCw, HardDrive, Upload, Download, Trash2, Eye, Folder } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { cn } from "@/lib/utils";
import { adminApiService } from "../services/admin-api.service";

interface StorageBucket {
  id: string;
  name: string;
  owner: string;
  created_at: string;
  updated_at: string;
  public: boolean;
  file_size_limit: number | null;
  allowed_mime_types: string[] | null;
}

interface StorageFile {
  name: string;
  id: string;
  updated_at: string;
  created_at: string;
  last_accessed_at: string;
  metadata: {
    eTag: string;
    size: number;
    mimetype: string;
    cacheControl: string;
    lastModified: string;
    contentLength: number;
    httpStatusCode: number;
  };
}

export const SupabaseStorage = () => {
  const [buckets, setBuckets] = useState<StorageBucket[]>([]);
  const [files, setFiles] = useState<StorageFile[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedBucket, setSelectedBucket] = useState<string>("");
  const [searchTerm, setSearchTerm] = useState("");

  const fetchBuckets = async () => {
    setIsLoading(true);
    try {
      const response = await adminApiService.getStorageBuckets();
      if (response.error) throw new Error(response.error);
      setBuckets((response.data as StorageBucket[]) || []);
    } catch (error) {
      console.error('バケット取得エラー:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchFiles = async (bucketName: string) => {
    try {
      const { data, error } = await supabase.storage
        .from(bucketName)
        .list('', { limit: 100 });
      
      if (error) throw error;
      setFiles((data as unknown as StorageFile[]) || []);
    } catch (error) {
      console.error('ファイル取得エラー:', error);
    }
  };

  const deleteFile = async (bucketName: string, fileName: string) => {
    if (!confirm('このファイルを削除しますか？')) return;
    
    try {
      const { error } = await supabase.storage
        .from(bucketName)
        .remove([fileName]);
      
      if (error) throw error;
      fetchFiles(bucketName); // 再取得
    } catch (error) {
      console.error('ファイル削除エラー:', error);
    }
  };

  const downloadFile = async (bucketName: string, fileName: string) => {
    try {
      const { data, error } = await supabase.storage
        .from(bucketName)
        .download(fileName);
      
      if (error) throw error;
      
      const url = URL.createObjectURL(data);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      a.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('ファイルダウンロードエラー:', error);
    }
  };

  const handleBucketSelect = (bucketName: string) => {
    setSelectedBucket(bucketName);
    fetchFiles(bucketName);
  };

  useEffect(() => {
    fetchBuckets();
  }, []);

  const filteredFiles = files.filter(file =>
    file.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('ja-JP');
  };

  const getMimeTypeBadge = (mimetype: string) => {
    if (mimetype.startsWith('image/')) return 'default';
    if (mimetype.startsWith('video/')) return 'secondary';
    if (mimetype.startsWith('audio/')) return 'outline';
    if (mimetype.includes('pdf')) return 'destructive';
    return 'outline';
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">ストレージ</h1>
          <p className="text-muted-foreground">Supabase Storageのバケットとファイルを管理</p>
        </div>
        <Button onClick={fetchBuckets} disabled={isLoading}>
          <RefreshCw className={cn("mr-2 h-4 w-4", isLoading && "animate-spin")} />
          更新
        </Button>
      </div>

      <div className="flex space-x-4">
        <div className="w-1/3">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <HardDrive className="mr-2 h-5 w-5" />
                バケット一覧
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-96">
                <div className="space-y-2">
                  {buckets.map((bucket) => (
                    <div
                      key={bucket.id}
                      className={cn(
                        "flex items-center justify-between p-2 rounded cursor-pointer hover:bg-accent",
                        selectedBucket === bucket.name && "bg-accent"
                      )}
                      onClick={() => handleBucketSelect(bucket.name)}
                    >
                      <div className="flex items-center">
                        <Folder className="mr-2 h-4 w-4" />
                        <span className="text-sm font-medium">{bucket.name}</span>
                      </div>
                      <Badge variant={bucket.public ? 'default' : 'secondary'}>
                        {bucket.public ? '公開' : '非公開'}
                      </Badge>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>

        <div className="w-2/3">
          {selectedBucket ? (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center">
                    <Folder className="mr-2 h-5 w-5" />
                    {selectedBucket} のファイル
                  </CardTitle>
                  <div className="flex space-x-2">
                    <Input
                      placeholder="ファイルを検索..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-48"
                    />
                    <Button size="sm">
                      <Upload className="mr-2 h-4 w-4" />
                      アップロード
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-96">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>ファイル名</TableHead>
                        <TableHead>タイプ</TableHead>
                        <TableHead>サイズ</TableHead>
                        <TableHead>更新日時</TableHead>
                        <TableHead>操作</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredFiles.map((file, index) => (
                        <TableRow key={file.id || `file-${index}`}>
                          <TableCell className="font-medium">{file.name}</TableCell>
                          <TableCell>
                            <Badge variant={getMimeTypeBadge(file.metadata?.mimetype || 'unknown')}>
                              {file.metadata?.mimetype || 'unknown'}
                            </Badge>
                          </TableCell>
                          <TableCell>{formatFileSize(file.metadata?.size || 0)}</TableCell>
                          <TableCell>{formatDate(file.updated_at)}</TableCell>
                          <TableCell>
                            <div className="flex space-x-1">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => downloadFile(selectedBucket, file.name)}
                              >
                                <Download className="h-3 w-3" />
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => {
                                  const url = supabase.storage
                                    .from(selectedBucket)
                                    .getPublicUrl(file.name);
                                  window.open(url.data.publicUrl, '_blank');
                                }}
                              >
                                <Eye className="h-3 w-3" />
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => deleteFile(selectedBucket, file.name)}
                              >
                                <Trash2 className="h-3 w-3" />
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
          ) : (
            <Card>
              <CardContent className="flex items-center justify-center h-96">
                <div className="text-center text-muted-foreground">
                  <Folder className="mx-auto h-12 w-12 mb-4" />
                  <p>バケットを選択してください</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};
