"use client";

import { useState } from "react";
import ImageUpload from "@/components/ImageUpload";
import ResultCard from "@/components/ResultCard";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Sprout, Leaf, AlertCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"; // Need to create Alert, will use simple div for now or create component
import { ThemeProvider } from "@/components/theme-provider";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

// Inline ThemeToggle for simplicity
function ThemeToggle() {
    const { setTheme, theme } = useTheme();
    return (
        <Button variant="ghost" size="icon" onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
            <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
        </Button>
    );
}

export default function Home() {
    const [image, setImage] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<any>(null);
    const [error, setError] = useState<string | null>(null);

    const analyzeImage = async () => {
        if (!image) return;

        setLoading(true);
        setError(null);
        setResult(null);

        try {
            const response = await fetch("/api/analyze", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ image }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Analysis failed");
            }

            setResult(data);
        } catch (err: any) {
            setError(err.message || "Failed to connect to the server");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-background text-foreground flex flex-col">
            {/* Header */}
            <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10 w-full">
                <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="p-2 bg-primary rounded-lg">
                            <Sprout className="w-6 h-6 text-primary-foreground" />
                        </div>
                        <h1 className="text-xl font-bold tracking-tight">AgriScanner</h1>
                    </div>
                    <ThemeToggle />
                </div>
            </header>

            {/* Main Content */}
            <div className="flex-1 max-w-4xl mx-auto w-full px-4 py-8 md:py-12 flex flex-col items-center">

                {/* Helper Instructions - Student level friendly */}
                <div className="text-center mb-10 space-y-2 max-w-2xl">
                    <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
                        Identify <span className="text-primary">Crop Diseases</span> Instantly
                    </h2>
                    <p className="text-muted-foreground text-lg">
                        Upload a photo of your crop leaf to detect diseases, get treatment advice, and protect your harvest.
                    </p>
                </div>

                {/* Upload Section */}
                <div className="w-full space-y-8 flex flex-col items-center">
                    <ImageUpload image={image} onImageChange={(img) => { setImage(img); setResult(null); setError(null); }} />

                    <Button
                        size="lg"
                        className="w-full max-w-xs text-lg font-semibold shadow-lg shadow-primary/20"
                        onClick={analyzeImage}
                        disabled={!image || loading}
                    >
                        {loading ? "Analyzing..." : "Analyze Image"}
                        {!loading && <Leaf className="ml-2 w-5 h-5" />}
                    </Button>

                    {/* Error Message */}
                    {error && (
                        <div className="w-full max-w-xl p-4 bg-destructive/10 text-destructive border border-destructive/20 rounded-md flex items-center gap-3">
                            <AlertCircle className="w-5 h-5" />
                            <p className="font-medium">{error}</p>
                        </div>
                    )}

                    {/* Loading Skeleton */}
                    {loading && (
                        <div className="w-full max-w-2xl mt-8 space-y-4">
                            <Skeleton className="h-64 w-full rounded-lg" />
                            <div className="space-y-2">
                                <Skeleton className="h-4 w-3/4" />
                                <Skeleton className="h-4 w-1/2" />
                            </div>
                        </div>
                    )}

                    {/* Results */}
                    {result && !loading && (
                        <ResultCard result={result} />
                    )}
                </div>
            </div>

            {/* Footer */}
            <footer className="border-t border-border mt-auto py-6 bg-muted/20">
                <div className="max-w-7xl mx-auto px-4 text-center text-sm text-muted-foreground">
                    <p>&copy; {new Date().getFullYear()} Crop Disease App. Supporting healthy harvests worldwide.</p>
                </div>
            </footer>
        </main>
    );
}
