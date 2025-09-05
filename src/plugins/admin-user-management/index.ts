/**
 * 管理者ユーザー管理プラグイン
 * ユーザー管理機能を提供
 */

export { AdminService } from './services/admin.service.ts';

export { UserManagement } from './components/UserManagement.tsx';

export type {
  UserInfo,
  ChangeStatusRequest,
  DeleteUserRequest,
  SuspendUserRequest,
  ManagementResponse,
  UserListResponse,
  ManagementAction
} from './types.ts';