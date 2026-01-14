import { ReactNode } from 'react';
import { useAuthStore } from '../../store/useAuthStore';
import { PERMISSIONS, UserRole } from '../../types/auth';

interface ProtectedComponentProps {
  children: ReactNode;
  requiredRole?: UserRole[];
  requiredPermission?: keyof typeof PERMISSIONS.admin;
  fallback?: ReactNode;
}

export function ProtectedComponent({ 
  children, 
  requiredRole, 
  requiredPermission,
  fallback = null 
}: ProtectedComponentProps) {
  const { user } = useAuthStore();

  if (!user) return <>{fallback}</>;

  // Check Role
  if (requiredRole && !requiredRole.includes(user.role)) {
    return <>{fallback}</>;
  }

  // Check Permission
  if (requiredPermission) {
    const userPermissions = PERMISSIONS[user.role];
    if (!userPermissions[requiredPermission]) {
      return <>{fallback}</>;
    }
  }

  return <>{children}</>;
}
