import { useEffect } from 'react';
import { useLocation } from 'wouter';
import AdminDashboard from '@/components/AdminDashboard';

export default function Admin() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    const adminKey = localStorage.getItem('adminApiKey');
    if (!adminKey) {
      setLocation('/admin/login');
    }
  }, [setLocation]);

  return <AdminDashboard />;
}
