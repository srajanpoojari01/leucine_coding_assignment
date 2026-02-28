import type { ReactNode } from 'react';
import {
    Bell,
    Activity,
    Package,
    Settings,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface AppLayoutProps {
    children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
    const NavLinks = () => (
        <>
            <a href="#" className="flex items-center gap-3 rounded-lg px-3 py-2 text-primary bg-muted/50 transition-all hover:text-primary">
                <Package className="h-4 w-4" />
                Equipment
            </a>
            <a href="#" className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary">
                <Activity className="h-4 w-4" />
                Maintenance
            </a>
            <a href="#" className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary">
                <Settings className="h-4 w-4" />
                Settings
            </a>
        </>
    );

    return (
        <div className="flex min-h-screen w-full flex-col bg-muted/10">
            <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6 shadow-sm">
                <div className="flex items-center gap-2 font-semibold">
                    <Package className="h-6 w-6 text-primary" />
                    <span className="text-xl tracking-tight">Leucine EMS</span>
                </div>
                <div className="flex w-full items-center gap-4 md:ml-auto md:gap-2 lg:gap-4">
                    <div className="ml-auto flex-1 sm:flex-initial">
                    </div>
                    <Button variant="outline" size="icon" className="rounded-full">
                        <Bell className="h-5 w-5 text-muted-foreground" />
                        <span className="sr-only">Toggle notifications</span>
                    </Button>
                </div>
            </header>
            <div className="flex flex-1">
                <aside className="hidden w-64 flex-col border-r bg-background md:flex">
                    <nav className="grid items-start px-4 text-sm font-medium lg:px-6 py-6 gap-2">
                        <NavLinks />
                    </nav>
                </aside>
                <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-8 lg:p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
