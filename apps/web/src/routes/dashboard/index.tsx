import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "~/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import { User, Smile, Image, PanelLeft, Plus } from "lucide-react";

export const Route = createFileRoute("/dashboard/")({
  component: DashboardIndex,
});

function DashboardIndex() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">
          What would you like to create?
        </h2>
        <p className="text-muted-foreground">
          Choose a type and let AI generate something unique for you
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <CreateCard
          to="/dashboard/create/avatar"
          icon={<User className="h-8 w-8" />}
          title="Avatar"
          description="Create a personalized avatar from text or photo"
        />
        <CreateCard
          to="/dashboard/create/emoji"
          icon={<Smile className="h-8 w-8" />}
          title="Emoji"
          description="Design custom emojis in various styles"
        />
        <CreateCard
          to="/dashboard/create/profile-pic"
          icon={<Image className="h-8 w-8" />}
          title="Profile Picture"
          description="Generate profile pics optimized for social platforms"
        />
        <CreateCard
          to="/dashboard/create/banner"
          icon={<PanelLeft className="h-8 w-8" />}
          title="Banner"
          description="Create cover photos and headers"
        />
      </div>

      <div>
        <h3 className="mb-4 text-lg font-semibold">Recent Creations</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Placeholder for recent creations */}
          <div className="flex aspect-square items-center justify-center rounded-lg border-2 border-dashed">
            <div className="text-center text-muted-foreground">
              <Plus className="mx-auto mb-2 h-8 w-8" />
              <p className="text-sm">No creations yet</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CreateCard({
  to,
  icon,
  title,
  description,
}: {
  to: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <Link to={to}>
      <Card className="h-full transition-colors hover:border-primary">
        <CardHeader>
          <div className="mb-2 inline-flex rounded-lg bg-primary/10 p-3 text-primary">
            {icon}
          </div>
          <CardTitle className="text-lg">{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent>
          <Button className="w-full">
            <Plus className="mr-2 h-4 w-4" />
            Create {title}
          </Button>
        </CardContent>
      </Card>
    </Link>
  );
}
