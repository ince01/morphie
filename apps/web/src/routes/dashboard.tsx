import {
  createFileRoute,
  Link,
  Outlet,
  useNavigate,
} from "@tanstack/react-router";
import { useSession, signOut } from "~/lib/auth-client";
import { Button } from "~/components/ui/button";
import {
  Sparkles,
  Image,
  FolderOpen,
  Settings,
  LogOut,
  Smile,
  User,
  PanelLeft,
  Coins,
} from "lucide-react";

export const Route = createFileRoute("/dashboard")({
  component: DashboardLayout,
});

function DashboardLayout() {
  const navigate = useNavigate();
  const { data: session, isPending } = useSession();

  // Redirect to sign-in if not authenticated
  if (!isPending && !session) {
    navigate({ to: "/auth/sign-in" });
    return null;
  }

  if (isPending) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Loading...</div>
      </div>
    );
  }

  const handleSignOut = async () => {
    await signOut();
    navigate({ to: "/" });
  };

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="hidden w-64 flex-col border-r bg-muted/30 md:flex">
        <div className="flex h-16 items-center gap-2 border-b px-6">
          <Sparkles className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold">Morphie</span>
        </div>

        <nav className="flex-1 space-y-1 p-4">
          <p className="mb-2 px-3 text-xs font-semibold uppercase text-muted-foreground">
            Create
          </p>
          <NavLink
            to="/dashboard/create/avatar"
            icon={<User className="h-4 w-4" />}
          >
            Avatar
          </NavLink>
          <NavLink
            to="/dashboard/create/emoji"
            icon={<Smile className="h-4 w-4" />}
          >
            Emoji
          </NavLink>
          <NavLink
            to="/dashboard/create/profile-pic"
            icon={<Image className="h-4 w-4" />}
          >
            Profile Picture
          </NavLink>
          <NavLink
            to="/dashboard/create/banner"
            icon={<PanelLeft className="h-4 w-4" />}
          >
            Banner
          </NavLink>

          <p className="mb-2 mt-6 px-3 text-xs font-semibold uppercase text-muted-foreground">
            Library
          </p>
          <NavLink
            to="/dashboard/gallery"
            icon={<FolderOpen className="h-4 w-4" />}
          >
            Gallery
          </NavLink>

          <p className="mb-2 mt-6 px-3 text-xs font-semibold uppercase text-muted-foreground">
            Account
          </p>
          <NavLink
            to="/dashboard/settings"
            icon={<Settings className="h-4 w-4" />}
          >
            Settings
          </NavLink>
        </nav>

        <div className="border-t p-4">
          <div className="mb-4 flex items-center gap-2 rounded-lg bg-primary/10 p-3">
            <Coins className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium">
              {(session?.user as { credits?: number } | undefined)?.credits ?? 0} credits
            </span>
          </div>
          <Button
            variant="ghost"
            className="w-full justify-start gap-2"
            onClick={handleSignOut}
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </Button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1">
        <header className="flex h-16 items-center justify-between border-b px-6">
          <h1 className="text-lg font-semibold">Dashboard</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">
              {session?.user?.email}
            </span>
          </div>
        </header>

        <div className="p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

function NavLink({
  to,
  icon,
  children,
}: {
  to: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <Link
      to={to}
      className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground [&.active]:bg-accent [&.active]:text-accent-foreground"
    >
      {icon}
      {children}
    </Link>
  );
}
