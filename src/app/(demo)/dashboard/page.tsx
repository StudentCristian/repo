"use client";
import Link from "next/link";
import { useUser } from "@clerk/nextjs";
import { ContentLayout } from "@/components/admin-panel/content-layout";
import { Loading } from "@/components/ui/loading";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from "@/components/ui/breadcrumb";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger
} from "@/components/ui/tooltip";
import { useSidebar } from "@/hooks/use-sidebar";
import { useStore } from "@/hooks/use-store";

export default function DashboardPage() { // ← Cambio el nombre de la función
  const { user, isLoaded } = useUser();
  const sidebar = useStore(useSidebar, (x) => x);

  if (!isLoaded) {
    return (
      <ContentLayout title="Dashboard">
        <Loading text="Loading dashboard..." />
      </ContentLayout>
    );
  }

  if (!user) {
    return (
      <ContentLayout title="Dashboard">
        <div className="flex items-center justify-center min-h-[200px]">
          <p className="text-muted-foreground">Please sign in to access the dashboard.</p>
        </div>
      </ContentLayout>
    );
  }

  if (!sidebar) return null;
  const { settings, setSettings } = sidebar;

  return (
    <ContentLayout title="Dashboard">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/">Home</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Dashboard</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="space-y-6 mt-6">
        <div>
          <h1 className="text-2xl font-bold">Welcome, {user.firstName || 'User'}!</h1>
          <p className="text-muted-foreground mt-2">
            {/* ← Corregir las comillas simples */}
            Here&apos;s what&apos;s happening with your account today.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <div className="p-4 border rounded-lg">
            <h3 className="font-semibold mb-2">Account Status</h3>
            <p className="text-sm text-muted-foreground">
              Email: {user.emailAddresses[0]?.emailAddress}
            </p>
            <p className="text-sm text-muted-foreground">
              {/* ← Corregir el manejo de createdAt */}
              Joined: {user.createdAt 
                ? new Intl.DateTimeFormat('en-US', {
                    year: 'numeric',
                    month: 'long', 
                    day: 'numeric'
                  }).format(new Date(user.createdAt))
                : 'Date unknown'}
            </p>
          </div>
          
          <div className="p-4 border rounded-lg">
            <h3 className="font-semibold mb-2">Quick Stats</h3>
            <p className="text-sm text-muted-foreground">Posts: 0</p>
            <p className="text-sm text-muted-foreground">Categories: 0</p>
            <p className="text-sm text-muted-foreground">Tags: 0</p>
          </div>
        </div>

        <div className="border rounded-lg p-4">
          <h3 className="font-semibold mb-4">Sidebar Settings</h3>
          <TooltipProvider>
            <div className="flex gap-6">
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="flex items-center space-x-2">
                    <Switch
                      id="is-hover-open"
                      onCheckedChange={(x) => setSettings({ isHoverOpen: x })}
                      checked={settings.isHoverOpen}
                    />
                    <Label htmlFor="is-hover-open">Hover Open</Label>
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Enable hover to open sidebar</p>
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="flex items-center space-x-2">
                    <Switch
                      id="is-disabled"
                      onCheckedChange={(x) => setSettings({ disabled: x })}
                      checked={settings.disabled}
                    />
                    <Label htmlFor="is-disabled">Disable Sidebar</Label>
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Disable sidebar functionality</p>
                </TooltipContent>
              </Tooltip>
            </div>
          </TooltipProvider>
        </div>
      </div>
    </ContentLayout>
  );
}