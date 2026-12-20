"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useGetMe } from "@/hooks/useAuth";
import { canAccess, getDefaultRoute } from "@/config/nav";
import TopNav from "@/components/layout/top-bar";
import { AdminShellSkeleton } from "@/components/skeleton/skeleton";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data: me, isLoading, isError } = useGetMe();
  const pathname = usePathname();
  const router = useRouter();

  const allowed = canAccess(me?.role, pathname);

  useEffect(() => {
    if (isLoading) return;

    if (isError || !me) {
      router.replace(`/login?from=${encodeURIComponent(pathname)}`);
      return;
    }

    if (!allowed) {
      router.replace(getDefaultRoute(me.role) ?? "/");
    }
  }, [isLoading, isError, me, allowed, pathname, router]);

  if (isLoading || !me || !allowed) {
    return <AdminShellSkeleton />;
  }

  return (
    <>
      <div className="flex h-dvh flex-col overflow-hidden">
        <TopNav />
        <main className="scroll-thin container mx-auto mt-4 mb-2 min-h-0 w-full max-w-[98%] flex-1 overflow-y-auto rounded-md bg-white px-12 pt-6 pb-2">
          {children}
        </main>
      </div>
    </>
  );
}
