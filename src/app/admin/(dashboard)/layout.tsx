import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/admin/app-sidebar";
import { Separator } from "@/components/ui/separator";
import { Providers } from "@/app/providers";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <Providers>
      <SidebarProvider className="h-svh overflow-hidden">
        <AppSidebar />
        <SidebarInset className="overflow-y-auto">
          <header className="sticky top-0 z-10 flex h-14 shrink-0 items-center gap-2 border-b border-ink/10 bg-wheat-dim px-4 shadow-sm">
            <div className="h-0.5 absolute inset-x-0 top-0 bg-gradient-to-r from-soil/40 via-amber to-soil/40" />
            <SidebarTrigger />
            <Separator orientation="vertical" className="mr-2 h-4 bg-ink/10" />
            <p className="text-sm font-medium text-ink/60">Admin</p>
          </header>
          <div className="flex-1 p-4 sm:p-5 md:p-6">{children}</div>
        </SidebarInset>
      </SidebarProvider>
    </Providers>
  );
}
