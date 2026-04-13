import React, { useState } from "react";
import { generateBrandVisuals, GenerationResult } from "@/src/services/gemini";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { Sparkles, Image as ImageIcon, Layout, Share2, Download, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function BrandBuilder() {
  const [description, setDescription] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [results, setResults] = useState<GenerationResult[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!description.trim()) {
      setError("Please describe your product first.");
      return;
    }

    setIsGenerating(true);
    setError(null);
    try {
      const visuals = await generateBrandVisuals(description);
      setResults(visuals);
    } catch (err) {
      setError("Failed to generate visuals. Please try again.");
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-white p-4 md:p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b-4 border-brand-black pb-6">
          <div>
            <h1 className="text-4xl md:text-6xl font-display">Brand Builder</h1>
            <p className="text-lg opacity-70 font-medium">Imagine your product across the world.</p>
          </div>
          <Badge variant="outline" className="brutal-border bg-brand-accent text-brand-black px-4 py-1 text-lg">
            NANO-BANANA ENGINE
          </Badge>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Input Section */}
          <section className="lg:col-span-4 space-y-6">
            <Card className="brutal-border rounded-none">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5" />
                  Product DNA
                </CardTitle>
                <CardDescription>
                  Describe your product in detail. Mention colors, materials, and the vibe.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  placeholder="e.g. A sleek, minimalist electric espresso machine made of brushed copper and matte black ceramic..."
                  className="min-h-[200px] brutal-border rounded-none focus-visible:ring-brand-accent"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
                {error && (
                  <div className="flex items-center gap-2 text-destructive font-bold text-sm">
                    <AlertCircle className="w-4 h-4" />
                    {error}
                  </div>
                )}
                <Button 
                  onClick={handleGenerate} 
                  disabled={isGenerating}
                  className="w-full brutal-button h-14 text-xl"
                >
                  {isGenerating ? "Generating..." : "Generate Brand World"}
                </Button>
              </CardContent>
            </Card>

            <Card className="brutal-border rounded-none bg-brand-black text-brand-white">
              <CardContent className="p-6 space-y-4">
                <h3 className="text-xl font-display text-brand-accent">Guidelines</h3>
                <ul className="space-y-2 text-sm opacity-80 list-disc pl-4">
                  <li>No people will be included in images.</li>
                  <li>Consistent product features across mediums.</li>
                  <li>High-impact professional photography.</li>
                </ul>
              </CardContent>
            </Card>
          </section>

          {/* Results Section */}
          <section className="lg:col-span-8">
            {isGenerating ? (
              <div className="space-y-8">
                <div className="grid grid-cols-1 gap-8">
                  {[1, 2, 3].map((i) => (
                    <Card key={i} className="brutal-border rounded-none overflow-hidden">
                      <Skeleton className="h-[400px] w-full" />
                      <div className="p-4 space-y-2">
                        <Skeleton className="h-6 w-1/4" />
                        <Skeleton className="h-4 w-full" />
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            ) : results.length > 0 ? (
              <Tabs defaultValue="Billboard" className="w-full">
                <TabsList className="w-full brutal-border rounded-none h-14 bg-brand-white p-1">
                  {results.map((res) => (
                    <TabsTrigger 
                      key={res.medium} 
                      value={res.medium}
                      className="flex-1 font-display uppercase data-[state=active]:bg-brand-accent data-[state=active]:text-brand-black rounded-none"
                    >
                      {res.medium}
                    </TabsTrigger>
                  ))}
                </TabsList>
                <AnimatePresence mode="wait">
                  {results.map((res) => (
                    <TabsContent key={res.medium} value={res.medium} className="mt-6">
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                      >
                        <Card className="brutal-border rounded-none overflow-hidden group">
                          <div className="relative aspect-video md:aspect-[21/9] overflow-hidden bg-muted">
                            <img 
                              src={res.imageUrl} 
                              alt={res.medium} 
                              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute top-4 left-4">
                              <Badge className="bg-brand-black text-brand-white brutal-border border-brand-white">
                                {res.medium} VIEW
                              </Badge>
                            </div>
                          </div>
                          <CardContent className="p-6 bg-brand-white border-t-2 border-brand-black">
                            <div className="flex justify-between items-start gap-4">
                              <div className="space-y-1">
                                <h3 className="text-2xl font-display">{res.medium} Mockup</h3>
                                <p className="text-sm opacity-70 italic">Generated using Nano-Banana v2.5</p>
                              </div>
                              <div className="flex gap-2">
                                <Button variant="outline" size="icon" className="brutal-border rounded-none hover:bg-brand-accent">
                                  <Download className="w-4 h-4" />
                                </Button>
                                <Button variant="outline" size="icon" className="brutal-border rounded-none hover:bg-brand-accent">
                                  <Share2 className="w-4 h-4" />
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    </TabsContent>
                  ))}
                </AnimatePresence>
              </Tabs>
            ) : (
              <div className="h-[600px] brutal-border flex flex-col items-center justify-center text-center p-12 space-y-6 bg-muted/20">
                <div className="w-24 h-24 rounded-full border-4 border-dashed border-brand-black flex items-center justify-center animate-spin-slow">
                  <ImageIcon className="w-10 h-10 opacity-20" />
                </div>
                <div className="space-y-2">
                  <h2 className="text-3xl font-display">No Brand Assets Yet</h2>
                  <p className="max-w-md opacity-60">
                    Enter your product description on the left to start building your brand's visual identity across multiple mediums.
                  </p>
                </div>
              </div>
            )}
          </section>
        </div>

        {/* Footer */}
        <footer className="border-t-4 border-brand-black pt-8 pb-12 flex flex-col md:flex-row justify-between items-center gap-4 text-sm font-bold uppercase tracking-widest">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-brand-accent animate-pulse" />
            SYSTEM STATUS: OPERATIONAL
          </div>
          <div>© 2026 BRAND BUILDER AI ENGINE</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-brand-accent underline">Documentation</a>
            <a href="#" className="hover:text-brand-accent underline">API Access</a>
          </div>
        </footer>
      </div>
    </div>
  );
}
