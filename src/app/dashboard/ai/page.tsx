
"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Sparkles, 
  BrainCircuit, 
  ListChecks, 
  BookMarked, 
  Loader2, 
  ChevronRight,
  Info
} from "lucide-react";
import { generatePersonalizedStudyPlan, GeneratePersonalizedStudyPlanOutput } from "@/ai/flows/generate-personalized-study-plan";
import { suggestLearningResources, SuggestLearningResourcesOutput } from "@/ai/flows/suggest-learning-resources";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";

export default function AIAssistantPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [studyPlan, setStudyPlan] = useState<GeneratePersonalizedStudyPlanOutput | null>(null);
  const [resources, setResources] = useState<SuggestLearningResourcesOutput | null>(null);

  // Form states
  const [topic, setTopic] = useState("Modern Web Architecture");
  const [currentUnderstanding, setCurrentUnderstanding] = useState("Know basic React and HTML/CSS but struggling with SSR and Server Components.");
  const [history, setHistory] = useState("Average quiz scores 75%. Completed basics of Javascript.");
  const [goals, setGoals] = useState("Build a production-ready SaaS application.");

  const handleGeneratePlan = async () => {
    setLoading(true);
    try {
      const result = await generatePersonalizedStudyPlan({
        courseTopic: topic,
        currentUnderstanding: currentUnderstanding,
        performanceHistory: history,
        learningGoals: goals
      });
      setStudyPlan(result);
      
      // Also get quick resources for the topic
      const resResult = await suggestLearningResources({
        currentModuleTitle: topic,
        currentModuleDescription: "Web development with modern frameworks",
        studentPerformanceSummary: currentUnderstanding,
        learningStylePreference: "Hands-on, project-based"
      });
      setResources(resResult);

      toast({
        title: "Study Plan Generated",
        description: "Your personalized path is ready to view.",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: "There was an error generating your plan. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-xl bg-primary flex items-center justify-center text-accent">
            <BrainCircuit className="h-7 w-7" />
          </div>
          <div>
            <h1 className="text-3xl font-headline font-bold text-primary">AI Learning Assistant</h1>
            <p className="text-muted-foreground">Personalized study paths and resource curation powered by Gemini.</p>
          </div>
        </div>
      </div>

      <Tabs defaultValue="generator" className="w-full">
        <TabsList className="grid w-full grid-cols-2 max-w-md bg-muted/50">
          <TabsTrigger value="generator">Path Generator</TabsTrigger>
          <TabsTrigger value="results" disabled={!studyPlan}>My Plan</TabsTrigger>
        </TabsList>

        <TabsContent value="generator" className="space-y-6 pt-4">
          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle className="text-xl font-headline">What are you learning?</CardTitle>
              <CardDescription>Tell our AI about your current focus and goals to get a tailored plan.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-2">
                <label className="text-sm font-semibold">Course or Topic</label>
                <Input 
                  value={topic} 
                  onChange={(e) => setTopic(e.target.value)} 
                  placeholder="e.g., Quantum Computing" 
                />
              </div>
              <div className="grid gap-2">
                <label className="text-sm font-semibold">Current Level of Understanding</label>
                <Textarea 
                  value={currentUnderstanding} 
                  onChange={(e) => setCurrentUnderstanding(e.target.value)} 
                  placeholder="What do you already know? What's confusing?" 
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <label className="text-sm font-semibold">Performance History</label>
                  <Input 
                    value={history} 
                    onChange={(e) => setHistory(e.target.value)} 
                    placeholder="Recent quiz scores, grades..." 
                  />
                </div>
                <div className="grid gap-2">
                  <label className="text-sm font-semibold">Learning Goals</label>
                  <Input 
                    value={goals} 
                    onChange={(e) => setGoals(e.target.value)} 
                    placeholder="What's your end goal?" 
                  />
                </div>
              </div>
              <Button 
                onClick={handleGeneratePlan} 
                className="w-full h-12 bg-primary text-white font-bold" 
                disabled={loading}
              >
                {loading ? (
                  <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> Generating Path...</>
                ) : (
                  <><Sparkles className="mr-2 h-5 w-5" /> Generate Personalized Plan</>
                )}
              </Button>
            </CardContent>
          </Card>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="flex flex-col items-center text-center p-6 space-y-3 bg-white rounded-xl border border-border">
              <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                <Info className="h-5 w-5" />
              </div>
              <h4 className="font-bold">Dynamic Breakdown</h4>
              <p className="text-xs text-muted-foreground">Our AI segments complex topics into manageable learning modules.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6 space-y-3 bg-white rounded-xl border border-border">
              <div className="h-10 w-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                <BookMarked className="h-5 w-5" />
              </div>
              <h4 className="font-bold">Resource Curation</h4>
              <p className="text-xs text-muted-foreground">Get specific links and books relevant to your exact skill level.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6 space-y-3 bg-white rounded-xl border border-border">
              <div className="h-10 w-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600">
                <ListChecks className="h-5 w-5" />
              </div>
              <h4 className="font-bold">Progress Assessment</h4>
              <p className="text-xs text-muted-foreground">Every step includes a self-assessment method to verify your growth.</p>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="results" className="space-y-8 pt-4">
          {studyPlan && (
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <h2 className="text-2xl font-headline font-bold">Your Custom Curriculum</h2>
                <div className="space-y-4">
                  {studyPlan.studyPlan.map((step, i) => (
                    <Card key={i} className="border-none shadow-sm relative overflow-hidden group">
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                      <CardHeader className="pb-2">
                        <div className="flex items-center justify-between mb-2">
                          <Badge variant="outline" className="text-[10px] uppercase font-bold">Step {i + 1}</Badge>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Loader2 className="h-3 w-3" />
                            <span>{step.estimatedTimeHours} hours</span>
                          </div>
                        </div>
                        <CardTitle className="text-lg font-bold">{step.topic}</CardTitle>
                        <CardDescription>{step.description}</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <p className="text-xs font-bold uppercase text-muted-foreground mb-2">Suggested Resources</p>
                          <ul className="space-y-1">
                            {step.resources.map((res, j) => (
                              <li key={j} className="text-sm flex items-start gap-2">
                                <ChevronRight className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                                <span>{res}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="p-3 bg-muted/50 rounded-lg">
                          <p className="text-[10px] font-bold uppercase text-muted-foreground mb-1">Assessment Method</p>
                          <p className="text-xs font-medium">{step.assessmentMethod}</p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                <h2 className="text-2xl font-headline font-bold">Recommended Resources</h2>
                <div className="grid gap-4">
                  {resources?.recommendations.map((res, i) => (
                    <Card key={i} className="border-none shadow-sm">
                      <CardHeader className="p-4 pb-0">
                        <div className="flex items-center justify-between mb-1">
                          <Badge className="bg-accent text-primary text-[9px] uppercase hover:bg-accent/80">{res.type}</Badge>
                          <div className="flex items-center text-orange-500 font-bold text-xs">
                             {res.relevanceScore}/5
                          </div>
                        </div>
                        <CardTitle className="text-sm font-bold truncate">{res.title}</CardTitle>
                      </CardHeader>
                      <CardContent className="p-4 pt-2">
                        <p className="text-xs text-muted-foreground line-clamp-2 mb-3">{res.description}</p>
                        <Button size="sm" variant="outline" className="w-full text-xs h-8" asChild>
                          <a href={res.url} target="_blank" rel="noopener noreferrer">View Resource</a>
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
