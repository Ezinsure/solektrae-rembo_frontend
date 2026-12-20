import { Skeleton } from "@/components/ui/skeleton";

export function TopNavSkeleton() {
    return (
        <header className="flex h-16 shrink-0 items-center justify-between border-b bg-white px-4 sm:px-8">
            <Skeleton className="h-12 w-12 rounded-full" />
            <div className="flex items-center gap-8">
                <div className="hidden items-center gap-3 md:flex">
                    <Skeleton className="h-8 w-30 rounded-2xl" />
                    <Skeleton className="h-8 w-30 rounded-2xl" />
                    <Skeleton className="h-8 w-30 rounded-2xl" />
                </div>
            </div>
            <Skeleton className="h-9 w-9 rounded-full" />
        </header>
    );
}


export function PageSkeleton() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                <div className="space-y-2">
                    <Skeleton className="h-7 w-40" />
                    <Skeleton className="h-4 w-64 max-w-full" />
                </div>
                <div className="flex flex-col gap-2 sm:flex-row">
                    <Skeleton className="h-9 w-56 rounded-lg" />
                    <Skeleton className="h-9 w-52 rounded-lg" />
                </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="rounded-2xl border border-gray-200 p-5">
                        <div className="flex items-center justify-between">
                            <Skeleton className="h-4 w-28" />
                            <Skeleton className="h-8 w-8 rounded-full" />
                        </div>
                        <Skeleton className="mt-4 h-8 w-20" />
                        <Skeleton className="mt-3 h-3 w-36" />
                    </div>
                ))}
            </div>

            {/* Charts */}
            <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
                <div className="rounded-2xl border border-gray-200 p-5 sm:p-6">
                    <Skeleton className="h-5 w-36" />
                    <Skeleton className="mt-2 h-3 w-52" />
                    <Skeleton className="mt-6 h-52 w-full rounded-xl" />
                </div>
                <div className="rounded-2xl border border-gray-200 p-5 sm:p-6">
                    <Skeleton className="h-5 w-44" />
                    <Skeleton className="mt-2 h-3 w-40" />
                    <div className="mt-6 space-y-4">
                        {Array.from({ length: 5 }).map((_, i) => (
                            <div key={i} className="space-y-2">
                                <div className="flex justify-between">
                                    <Skeleton className="h-3 w-24" />
                                    <Skeleton className="h-3 w-12" />
                                </div>
                                <Skeleton className="h-2 w-full rounded-full" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="rounded-2xl border border-gray-200">
                <div className="space-y-2 p-5 sm:p-6">
                    <Skeleton className="h-5 w-52" />
                    <Skeleton className="h-3 w-72 max-w-full" />
                </div>
                <div className="divide-y divide-gray-100 border-t border-gray-200">
                    {Array.from({ length: 4 }).map((_, i) => (
                        <div key={i} className="flex items-center gap-4 px-5 py-3 sm:px-6">
                            <Skeleton className="h-9 w-9 shrink-0 rounded-full" />
                            <div className="flex-1 space-y-2">
                                <Skeleton className="h-4 w-40 max-w-full" />
                                <Skeleton className="h-3 w-28" />
                            </div>
                            <Skeleton className="hidden h-4 w-12 md:block" />
                            <Skeleton className="hidden h-4 w-12 md:block" />
                            <Skeleton className="hidden h-2 w-24 rounded-full lg:block" />
                            <Skeleton className="h-8 w-16 rounded-md" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export function AdminShellSkeleton() {
    return (
        <div className="flex h-dvh flex-col overflow-hidden" role="status" aria-busy="true">
            <span className="sr-only">Loading…</span>
            <TopNavSkeleton />
            <div className="container mx-auto mb-2 mt-4 min-h-0 w-full max-w-[98%] flex-1 overflow-hidden rounded-md bg-white px-4 pb-2 pt-6 sm:px-12">
                <PageSkeleton />
            </div>
        </div>
    );
}