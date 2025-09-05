import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/features/shared/ui/card";
import { Button } from "@/features/shared/ui/button";
import { Badge } from "@/features/shared/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/features/shared/ui/table";
import { ScrollArea } from "@/features/shared/ui/scroll-area";
import { RefreshCw, Clock, Play, Pause, Trash2, Plus } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { cn } from "@/lib/utils";

interface CronJob {
  jobid: number;
  schedule: string;
  command: string;
  nodename: string;
  nodeport: number;
  database: string;
  username: string;
  active: boolean;
  jobname: string;
  description?: string;
}

export const SupabaseCron = () => {
  const [jobs, setJobs] = useState<CronJob[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchCronJobs = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase.rpc('get_cron_jobs');
      if (error) throw error;
      setJobs(data || []);
    } catch (error) {
      console.error('Cronジョブ取得エラー:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleJobStatus = async (jobId: number, active: boolean) => {
    try {
      const { error } = await supabase.rpc('toggle_cron_job', {
        job_id: jobId,
        active: !active
      });
      if (error) throw error;
      fetchCronJobs(); // 再取得
    } catch (error) {
      console.error('ジョブ状態変更エラー:', error);
    }
  };

  const deleteJob = async (jobId: number) => {
    if (!confirm('このCronジョブを削除しますか？')) return;
    
    try {
      const { error } = await supabase.rpc('delete_cron_job', { job_id: jobId });
      if (error) throw error;
      fetchCronJobs(); // 再取得
    } catch (error) {
      console.error('ジョブ削除エラー:', error);
    }
  };

  useEffect(() => {
    fetchCronJobs();
  }, []);

  const getScheduleBadgeVariant = (schedule: string) => {
    if (schedule.includes('@every')) return 'default';
    if (schedule.includes('@daily')) return 'secondary';
    if (schedule.includes('@weekly')) return 'outline';
    return 'default';
  };

  const formatSchedule = (schedule: string) => {
    const scheduleMap: { [key: string]: string } = {
      '@every 1h': '毎時',
      '@daily': '毎日',
      '@weekly': '毎週',
      '@monthly': '毎月',
      '@yearly': '毎年'
    };
    
    return scheduleMap[schedule] || schedule;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Cron ジョブ</h1>
          <p className="text-muted-foreground">スケジュールされたタスクを管理</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Plus className="mr-2 h-4 w-4" />
            ジョブ追加
          </Button>
          <Button onClick={fetchCronJobs} disabled={isLoading}>
            <RefreshCw className={cn("mr-2 h-4 w-4", isLoading && "animate-spin")} />
            更新
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Clock className="mr-2 h-5 w-5" />
            Cron ジョブ一覧
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-96">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ジョブ名</TableHead>
                  <TableHead>スケジュール</TableHead>
                  <TableHead>コマンド</TableHead>
                  <TableHead>データベース</TableHead>
                  <TableHead>状態</TableHead>
                  <TableHead>操作</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {jobs.map((job) => (
                  <TableRow key={job.jobid}>
                    <TableCell className="font-medium">
                      {job.jobname || `Job ${job.jobid}`}
                    </TableCell>
                    <TableCell>
                      <Badge variant={getScheduleBadgeVariant(job.schedule)}>
                        {formatSchedule(job.schedule)}
                      </Badge>
                    </TableCell>
                    <TableCell className="max-w-xs">
                      <div className="truncate text-sm text-muted-foreground">
                        {job.command}
                      </div>
                    </TableCell>
                    <TableCell>{job.database}</TableCell>
                    <TableCell>
                      <Badge variant={job.active ? 'default' : 'secondary'}>
                        {job.active ? 'アクティブ' : '停止中'}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-1">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => toggleJobStatus(job.jobid, job.active)}
                        >
                          {job.active ? (
                            <Pause className="h-3 w-3" />
                          ) : (
                            <Play className="h-3 w-3" />
                          )}
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => deleteJob(job.jobid)}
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

      {jobs.length === 0 && (
        <Card>
          <CardContent className="flex items-center justify-center h-32">
            <div className="text-center text-muted-foreground">
              <Clock className="mx-auto h-8 w-8 mb-2" />
              <p>Cronジョブがありません</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
