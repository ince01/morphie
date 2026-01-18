import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import { api, ApiError } from "~/lib/api";
import { STYLES } from "@morphie/shared/styles";
import { Sparkles, Loader2, Download, Upload } from "lucide-react";
import type { Creation } from "@morphie/shared";

export const Route = createFileRoute("/dashboard/create/avatar")({
  component: CreateAvatarPage,
});

const styleOptions = Object.values(STYLES).filter((s) =>
  s.supportedTypes.includes("avatar")
);

function CreateAvatarPage() {
  const [prompt, setPrompt] = useState("");
  const [style, setStyle] = useState("cartoon");
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Creation | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError("Please enter a description");
      return;
    }

    setError("");
    setIsGenerating(true);
    setResult(null);

    try {
      const creation = await api.post<Creation>("/creations", {
        type: "avatar",
        prompt: prompt.trim(),
        style,
      });
      setResult(creation);
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError("Failed to generate avatar");
      }
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Create Avatar</h2>
        <p className="text-muted-foreground">
          Describe your ideal avatar and let AI bring it to life
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Input Section */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Description</CardTitle>
              <CardDescription>
                Describe what you want your avatar to look like
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="prompt">Prompt</Label>
                <Input
                  id="prompt"
                  placeholder="A friendly robot with blue eyes and a warm smile..."
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label>Or upload a photo</Label>
                <div className="flex items-center justify-center rounded-lg border-2 border-dashed p-6">
                  <div className="text-center">
                    <Upload className="mx-auto h-8 w-8 text-muted-foreground" />
                    <p className="mt-2 text-sm text-muted-foreground">
                      Drag & drop or click to upload
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Style</CardTitle>
              <CardDescription>Choose an artistic style</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-2">
                {styleOptions.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setStyle(s.id)}
                    className={`rounded-lg border p-3 text-left transition-colors ${
                      style === s.id
                        ? "border-primary bg-primary/10"
                        : "hover:border-primary/50"
                    }`}
                  >
                    <div className="font-medium">{s.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {s.description}
                    </div>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {error && (
            <div className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
              {error}
            </div>
          )}

          <Button
            onClick={handleGenerate}
            disabled={isGenerating || !prompt.trim()}
            className="w-full"
            size="lg"
          >
            {isGenerating ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                Generate Avatar
              </>
            )}
          </Button>
        </div>

        {/* Preview Section */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Preview</CardTitle>
              <CardDescription>
                Your generated avatar will appear here
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="aspect-square overflow-hidden rounded-lg bg-muted">
                {result ? (
                  <img
                    src={result.outputUrl}
                    alt="Generated avatar"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-muted-foreground">
                    {isGenerating ? (
                      <div className="text-center">
                        <Loader2 className="mx-auto h-8 w-8 animate-spin" />
                        <p className="mt-2 text-sm">Creating your avatar...</p>
                      </div>
                    ) : (
                      <p className="text-sm">
                        Enter a description and click generate
                      </p>
                    )}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {result && (
            <Card>
              <CardHeader>
                <CardTitle>Export</CardTitle>
                <CardDescription>
                  Download for your favorite platforms
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button className="w-full" variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  Download Original
                </Button>
                <Button className="w-full" variant="outline">
                  Export for Social Platforms
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
