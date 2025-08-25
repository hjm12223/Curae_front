import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '@/contexts/AuthContext';
import DashboardContent from '@/components/dashboard/DashboardContent';
import LoadingSpinner from '@/components/common/LoadingSpinner';

export default function DashboardPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const { isAuthenticated, loading } = useAuth();

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (mounted && !loading && !isAuthenticated) {
      router.replace('/');
    }
  }, [mounted, loading, isAuthenticated, router]);

  if (!mounted || loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <LoadingSpinner fullScreen={true} message="대시보드로 이동 중..." />
      </div>
    );
  }

  if (!isAuthenticated) return null;

  return <DashboardContent />;
}

