
import { useState } from "react";
import { Button } from "../@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../@/components/ui/card";
import { Input } from "../@/components/ui/input";

function App() {
  const [image, setImage] = useState<File | null>(null);

  const handleImageChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const selectedFile = event.target.files?.[0];

    if (selectedFile) {
      setImage(selectedFile);
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-12 text-white">
      <div className="mx-auto max-w-3xl">
        <header className="mb-10 text-center">
          <h1 className="text-5xl font-bold tracking-tight text-violet-400">
            PIXY
          </h1>

          <p className="mt-3 text-lg text-slate-300">
            Image Authenticity Analyser
          </p>

          <p className="mt-2 text-sm text-slate-400">
            Upload an image to get started.
          </p>
        </header>

        <Card className="border-slate-700 bg-slate-900 text-white">
          <CardHeader>
            <CardTitle>Analyse your image</CardTitle>
            <CardDescription className="text-slate-400">
              Choose an image from your device to begin.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-5">
            <Input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="cursor-pointer border-slate-700 bg-slate-800 text-white"
            />

            {image && (
              <p className="text-sm text-slate-300">
                Selected image: {image.name}
              </p>
            )}

            <Button
              className="w-full bg-violet-600 hover:bg-violet-700"
              disabled={!image}
              onClick={() => alert(`Selected: ${image?.name}`)}
            >
              Analyse Image
            </Button>
          </CardContent>
        </Card>

        <p className="mt-6 text-center text-xs text-slate-500">
          Image analysis results will be added in a later step.
        </p>
      </div>
    </main>
  );
}

export default App;
