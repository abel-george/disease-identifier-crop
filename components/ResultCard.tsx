import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "lucide-react"; // Wait, I don't have Badge. I'll use simple spans or install badge. I'll use standard Tailwind classes for badges.

interface AnalysisResult {
    crop: string;
    status: "Healthy" | "Diseased" | "Unknown";
    disease?: string;
    symptoms?: string[];
    causes?: string[];
    treatment?: string[];
    prevention?: string[];
}

interface ResultCardProps {
    result: AnalysisResult;
}

export default function ResultCard({ result }: ResultCardProps) {
    const isHealthy = result.status === "Healthy";
    const statusColor = isHealthy ? "text-green-600" : result.status === "Diseased" ? "text-red-600" : "text-yellow-600";
    const borderColor = isHealthy ? "border-green-200" : result.status === "Diseased" ? "border-red-200" : "border-yellow-200";

    return (
        <Card className={`w-full max-w-2xl mt-8 border-2 ${borderColor} shadow-lg transition-all duration-500 animate-in fade-in slide-in-from-bottom-4`}>
            <CardHeader className="bg-muted/30">
                <div className="flex justify-between items-center">
                    <div>
                        <CardTitle className="text-2xl font-bold flex items-center gap-2">
                            <span className="capitalize">{result.crop || "Unknown Crop"}</span>
                            <span className={`text-sm px-3 py-1 rounded-full border ${statusColor} bg-background font-semibold`}>
                                {result.status}
                            </span>
                        </CardTitle>
                        {result.disease && (
                            <CardDescription className="text-lg font-medium mt-1 text-primary">
                                {result.disease}
                            </CardDescription>
                        )}
                    </div>
                </div>
            </CardHeader>

            <CardContent className="p-6 space-y-6">
                {result.symptoms && result.symptoms.length > 0 && (
                    <div className="space-y-3">
                        <h4 className="font-semibold text-foreground/80 flex items-center gap-2">
                            🔍 Visible Symptoms
                        </h4>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            {result.symptoms.map((symptom, i) => (
                                <li key={i} className="flex items-start gap-2 text-sm bg-accent/10 p-2 rounded-md">
                                    <span className="text-primary mt-1">•</span>
                                    <span>{symptom}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {result.causes && result.causes.length > 0 && (
                        <div className="space-y-3">
                            <h4 className="font-semibold text-foreground/80">🌱 Possible Causes</h4>
                            <ul className="space-y-2">
                                {result.causes.map((cause, i) => (
                                    <li key={i} className="text-sm text-muted-foreground flex gap-2">
                                        • {cause}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {result.treatment && result.treatment.length > 0 && (
                        <div className="space-y-3">
                            <h4 className="font-semibold text-foreground/80">💊 Treatment</h4>
                            <ul className="space-y-2">
                                {result.treatment.map((item, i) => (
                                    <li key={i} className="text-sm text-muted-foreground flex gap-2">
                                        • {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>

                {result.prevention && result.prevention.length > 0 && (
                    <div className="mt-6 pt-6 border-t border-border">
                        <h4 className="font-semibold text-foreground/80 mb-3">🛡️ Prevention Tips</h4>
                        <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
                            <ul className="space-y-2">
                                {result.prevention.map((tip, i) => (
                                    <li key={i} className="text-sm flex gap-2">
                                        <span className="text-primary font-bold">✓</span> {tip}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
