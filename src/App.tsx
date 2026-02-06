import { useState } from 'react';
import { ImageUpload } from '@/components/beanspect/ImageUpload';
import { PredictionResult } from '@/components/beanspect/PredictionResult';
import { OriginMap } from '@/components/beanspect/OriginMap';
import { analyzeImage } from '@/services/api';
import type { PredictionResponse } from '@/services/api';
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";
import { Separator } from "@/components/ui/separator";
import { Coffee, MapPin, Activity } from "lucide-react";
import { ModeToggle } from "@/components/mode-toggle";

function App() {
  const [data, setData] = useState<PredictionResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleImageSelected = async (file: File) => {
    setIsLoading(true);
    setData(null);

    try {
      const result = await analyzeImage(file);
      setData(result);
      toast.success("Analysis complete!");
    } catch (error) {
      console.error(error);
      toast.error("Failed to analyze image. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground font-sans transition-colors duration-300">
      {/* Header */}
      <header className="bg-card/80 backdrop-blur-md border-b sticky top-0 z-50 transition-colors duration-300">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary text-primary-foreground p-2 rounded-lg shadow-sm">
              <Coffee className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">BeanSpect<span className="text-primary">GIS</span></h1>
              <p className="text-xs text-muted-foreground">AI Coffee Identification & Origin Mapping</p>
            </div>
          </div>
          <ModeToggle />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* Left Column: Upload & Map */}
          <div className="lg:col-span-7 space-y-8">
            <section className="space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="bg-primary/10 p-2 rounded-full">
                  <Activity className="h-5 w-5 text-primary" />
                </div>
                <h2 className="text-xl font-semibold">Image Analysis</h2>
              </div>
              <ImageUpload onImageSelected={handleImageSelected} isLoading={isLoading} />
            </section>

            {data && (
              <section className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <Separator />
                <div className="flex items-center gap-2 mb-2">
                  <div className="bg-primary/10 p-2 rounded-full">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <h2 className="text-xl font-semibold">Origin Map</h2>
                </div>
                <OriginMap data={data} />
              </section>
            )}
          </div>

          {/* Right Column: Results */}
          <div className="lg:col-span-5">
            {isLoading ? (
              <div className="h-full flex flex-col items-center justify-center min-h-[400px] space-y-4 bg-card rounded-xl border p-8 shadow-sm">
                <div className="relative">
                  <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
                  <Coffee className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-primary h-6 w-6" />
                </div>
                <h3 className="text-lg font-medium animate-pulse">Analyzing coffee beans...</h3>
                <p className="text-sm text-muted-foreground text-center max-w-xs">
                  Our AI is examining the texture, shape, and color to identify the species.
                </p>
              </div>
            ) : data ? (
              <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                <PredictionResult data={data} />
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center min-h-[300px] bg-card/50 rounded-xl border-2 border-dashed p-8 text-center text-muted-foreground hover:bg-card/80 transition-colors">
                <Coffee className="h-16 w-16 mb-4 opacity-20" />
                <p>Upload an image to see identification results and origin data.</p>
              </div>
            )}
          </div>

        </div>
      </main>

      <footer className="bg-card border-t mt-12 py-8 transition-colors duration-300">
        <div className="container mx-auto px-4 text-center text-muted-foreground text-sm">
          <p>&copy; 2026 BeanSpect GIS. Powered by Go Fiber, TensorFlow & React.</p>
        </div>
      </footer>
      <Toaster />
    </div>
  );
}

export default App;
