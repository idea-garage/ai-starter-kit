import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Button } from "@/features/shared/ui/button";
import { ScrollArea } from "@/features/shared/ui/scroll-area";
import { Separator } from "@/features/shared/ui/separator";
import {
  Database,
  Shield,
  Code,
  Clock,
  Hash,
  Zap,
  HardDrive,
  AlertTriangle,
  ChevronDown,
  ChevronRight,
  Settings,
  Users,
  BarChart3,
  FileText,
  Server
} from "lucide-react";

interface SidebarItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  href?: string;
  children?: SidebarItem[];
}

const sidebarItems: SidebarItem[] = [
  {
    id: "dashboard",
    label: "ダッシュボード",
    icon: BarChart3,
    href: "/admin"
  },
  {
    id: "users",
    label: "ユーザー管理",
    icon: Users,
    href: "/admin/users"
  },
  {
    id: "settings",
    label: "設定",
    icon: Settings,
    href: "/admin/settings"
  },
  {
    id: "supabase",
    label: "Supabase",
    icon: Database,
    children: [
      {
        id: "tables",
        label: "テーブル・ビュー",
        icon: FileText,
        href: "/admin/supabase/tables"
      },
      {
        id: "rls",
        label: "RLS",
        icon: Shield,
        href: "/admin/supabase/rls"
      },
      {
        id: "rpc",
        label: "RPC",
        icon: Code,
        href: "/admin/supabase/rpc"
      },
      {
        id: "cron",
        label: "Cron",
        icon: Clock,
        href: "/admin/supabase/cron"
      },
      {
        id: "indexes",
        label: "Index",
        icon: Hash,
        href: "/admin/supabase/indexes"
      },
      {
        id: "functions",
        label: "エッジファンクション",
        icon: Zap,
        href: "/admin/supabase/functions"
      },
      {
        id: "storage",
        label: "ストレージ",
        icon: HardDrive,
        href: "/admin/supabase/storage"
      }
    ]
  },
  {
    id: "logs",
    label: "エラーログ",
    icon: AlertTriangle,
    href: "/admin/logs"
  }
];

interface AdminSidebarProps {
  className?: string;
}

export const AdminSidebar = ({ className }: AdminSidebarProps) => {
  const [expandedItems, setExpandedItems] = useState<string[]>(["supabase"]);
  const navigate = useNavigate();
  const location = useLocation();

  const toggleExpanded = (itemId: string) => {
    setExpandedItems(prev =>
      prev.includes(itemId)
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const handleItemClick = (item: SidebarItem) => {
    if (item.href) {
      navigate(item.href);
    } else if (item.children) {
      toggleExpanded(item.id);
    }
  };

  const renderSidebarItem = (item: SidebarItem, level = 0) => {
    const isExpanded = expandedItems.includes(item.id);
    const hasChildren = item.children && item.children.length > 0;
    const isActive = location.pathname === item.href;

    return (
      <div key={item.id}>
        <Button
          variant={isActive ? "secondary" : "ghost"}
          className={cn(
            "w-full justify-start h-8 px-2",
            level > 0 && "ml-4",
            "hover:bg-accent",
            isActive && "bg-accent"
          )}
          onClick={() => handleItemClick(item)}
        >
          {hasChildren && (
            <div className="mr-2">
              {isExpanded ? (
                <ChevronDown className="h-4 w-4" />
              ) : (
                <ChevronRight className="h-4 w-4" />
              )}
            </div>
          )}
          <item.icon className="mr-2 h-4 w-4" />
          <span className="text-sm">{item.label}</span>
        </Button>
        
        {hasChildren && isExpanded && (
          <div className="ml-2">
            {item.children?.map(child => renderSidebarItem(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className={cn("flex h-full w-64 flex-col border-r bg-background", className)}>
      <div className="flex h-16 items-center border-b px-6">
        <Database className="mr-2 h-6 w-6" />
        <h2 className="text-lg font-semibold">管理画面</h2>
      </div>
      
      <ScrollArea className="flex-1 px-4 py-4">
        <div className="space-y-1">
          {sidebarItems.map(item => renderSidebarItem(item))}
        </div>
      </ScrollArea>
      
      <div className="border-t p-4">
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Server className="h-4 w-4" />
          <span>Supabase Admin</span>
        </div>
      </div>
    </div>
  );
};
