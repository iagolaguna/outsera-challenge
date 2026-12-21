import type { Metadata } from 'next';
import { Dashboard } from '@/features/dashboard/components/dashboard/dashboard';

export const metadata: Metadata = {
  title: 'Dashboard · Golden Raspberry Awards',
};

export default function DashboardPage() {
  return <Dashboard />;
}
