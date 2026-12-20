"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { settingsNav } from "@/lib/settings/datas";

const SettingsNav = () => {
    const pathname = usePathname();

    return (
        <nav aria-label="Settings" className="rounded-lg bg-[#E9E9EB]/30 lg:min-h-full">
            <ul className="-mx-4 flex snap-x gap-2 overflow-x-auto px-4 py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:mx-0 lg:snap-none lg:flex-col lg:gap-3 lg:overflow-visible lg:px-4 lg:py-4 2xl:gap-4">
                {settingsNav.map(({ label, description, href, icon: Icon }) => {
                    const active = pathname === href || pathname.startsWith(`${href}/`);
                    return (
                        <li key={href} className="shrink-0 snap-start">
                            <Link
                                href={href}
                                aria-current={active ? "page" : undefined}
                                className={cn(
                                    "flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 sm:gap-3 sm:text-base",
                                    active
                                        ? "border-r-3 border-r-[#112233] bg-white font-medium text-primary"
                                        : "text-foreground hover:bg-gray-100 hover:text-gray-900",
                                )}
                            >
                                <Icon className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
                                <span className="whitespace-nowrap lg:whitespace-normal">
                                    {label}
                                    <span
                                        className={cn(
                                            "hidden text-xs font-normal lg:block",
                                            active ? "text-primary/70" : "text-gray-600",
                                        )}
                                    >
                                        {description}
                                    </span>
                                </span>
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}
export default SettingsNav
