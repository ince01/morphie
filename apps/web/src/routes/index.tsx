import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "~/components/ui/button";
import { Sparkles, Image, Palette, Share2 } from "lucide-react";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link to="/" className="flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">Morphie</span>
          </Link>
          <nav className="flex items-center gap-4">
            <Link to="/auth/sign-in">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link to="/auth/sign-up">
              <Button>Get Started</Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1">
        <section className="container mx-auto px-4 py-24 text-center">
          <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">
            Create Stunning AI
            <span className="text-primary"> Avatars & Emojis</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            Generate personalized avatars, profile pictures, and emojis in
            seconds. Choose from multiple styles and export optimized for any
            social platform.
          </p>
          <div className="mt-10 flex items-center justify-center gap-4">
            <Link to="/auth/sign-up">
              <Button size="lg" className="gap-2">
                <Sparkles className="h-4 w-4" />
                Start Creating
              </Button>
            </Link>
            <Link to="/auth/sign-in">
              <Button size="lg" variant="outline">
                Sign In
              </Button>
            </Link>
          </div>
        </section>

        {/* Features Section */}
        <section className="border-t bg-muted/50 py-24">
          <div className="container mx-auto px-4">
            <h2 className="text-center text-3xl font-bold">
              Everything You Need
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
              Powerful features to create the perfect avatar for any platform
            </p>

            <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              <FeatureCard
                icon={<Sparkles className="h-6 w-6" />}
                title="AI-Powered"
                description="Generate unique avatars from text descriptions or photos using advanced AI"
              />
              <FeatureCard
                icon={<Palette className="h-6 w-6" />}
                title="Multiple Styles"
                description="Choose from realistic, cartoon, anime, pixel art, and more styles"
              />
              <FeatureCard
                icon={<Image className="h-6 w-6" />}
                title="Platform Optimized"
                description="Export with perfect dimensions for Instagram, Twitter, Discord, and more"
              />
              <FeatureCard
                icon={<Share2 className="h-6 w-6" />}
                title="Easy Sharing"
                description="Download instantly or share directly to your favorite platforms"
              />
            </div>
          </div>
        </section>

        {/* Styles Preview */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <h2 className="text-center text-3xl font-bold">
              Choose Your Style
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
              From photorealistic to pixel art, find the perfect style for your
              avatar
            </p>

            <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                "Realistic",
                "Cartoon",
                "Anime",
                "Minimalist",
                "Pixel Art",
                "3D Render",
                "Watercolor",
                "Comic Book",
              ].map((style) => (
                <div
                  key={style}
                  className="group relative aspect-square overflow-hidden rounded-lg bg-muted"
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-lg font-medium text-muted-foreground">
                      {style}
                    </span>
                  </div>
                  <div className="absolute inset-0 bg-primary/10 opacity-0 transition-opacity group-hover:opacity-100" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="border-t bg-primary py-24 text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold">Ready to Create?</h2>
            <p className="mx-auto mt-4 max-w-2xl opacity-90">
              Join thousands of users creating unique avatars and emojis with
              AI. Start with 10 free credits.
            </p>
            <div className="mt-10">
              <Link to="/auth/sign-up">
                <Button size="lg" variant="secondary" className="gap-2">
                  <Sparkles className="h-4 w-4" />
                  Get Started Free
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container mx-auto flex items-center justify-between px-4 text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Morphie. All rights reserved.</p>
          <nav className="flex gap-4">
            <a href="#" className="hover:text-foreground">
              Privacy
            </a>
            <a href="#" className="hover:text-foreground">
              Terms
            </a>
          </nav>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-lg border bg-card p-6">
      <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3 text-primary">
        {icon}
      </div>
      <h3 className="mb-2 font-semibold">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
