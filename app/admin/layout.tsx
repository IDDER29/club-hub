import { redirect } from 'next/navigation';
import { getCurrentUser, userDisplay } from '@/lib/auth/session';
import { isAdmin } from '@/lib/auth/isAdmin';
import AdminShell from '@/components/AdminShell';

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();

  if (!isAdmin(user)) {
    redirect('/login?next=/admin/dashboard');
  }

  const { name, email, avatarUrl } = userDisplay(user!);

  return (
    <AdminShell name={name} email={email} avatarUrl={avatarUrl}>
      {children}
    </AdminShell>
  );
}
