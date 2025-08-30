"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { 
  CircleSmall, 
  Component, 
  PanelTopDashed, 
  Columns3,
  MoveUpLeft
} from "lucide-react";

interface Problem {
  id: string;
  title: string;
  description: string;
  example: string;
  icon: React.ComponentType<{ className?: string }>;
}

const problems: Problem[] = [
  {
    id: "fragmented",
    title: "Fragmented systems",
    description: "Multiple platforms don't talk to each other",
    example: "Staff juggle 4+ different apps per customer interaction",
    icon: Component
  },
  {
    id: "long-queues",
    title: "Long customer queues",
    description: "Manual processes create bottlenecks",
    example: "Average wait time: 12+ minutes during peak hours",
    icon: PanelTopDashed
  },
  {
    id: "data-silos",
    title: "Data lives in silos",
    description: "No unified view of customer journey",
    example: "Customer history scattered across 6 different databases",
    icon: Columns3
  },
  {
    id: "missed-revenue",
    title: "Missed revenue opportunities",
    description: "Unable to identify upsell moments",
    example: "85% of cross-sell opportunities go unnoticed",
    icon: MoveUpLeft
  }
];

const outcomes = [
  "Cut operational costs by 40%",
  "Serve customers 3x faster",
  "Grow revenue per customer by 25%"
];

export default function ProblemSolution() {
  const [expandedProblem, setExpandedProblem] = useState<string | null>(null);
  const [isImageLoaded, setIsImageLoaded] = useState(false);

  const handleScrollToFeatures = () => {
    const featuresElement = document.getElementById('features');
    if (featuresElement) {
      featuresElement.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  const handleProblemHover = (problemId: string) => {
    setExpandedProblem(problemId);
  };

  const handleProblemLeave = () => {
    setExpandedProblem(null);
  };

  return (
    <div className="w-full px-4 py-16 sm:py-20">
      <Card className="mx-auto w-full max-w-7xl bg-card border-border rounded-lg shadow-sm">
        <CardContent className="p-8 lg:p-12">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Problems Column */}
            <div className="space-y-8">
              <div className="space-y-3">
                <h2 className="text-2xl sm:text-3xl font-display font-bold text-foreground">
                  The Challenge Today
                </h2>
                <p className="text-muted-foreground text-base">
                  Businesses struggle with disconnected systems that slow everything down
                </p>
              </div>

              <div className="space-y-4">
                {problems.map((problem) => {
                  const IconComponent = problem.icon;
                  return (
                    <TooltipProvider key={problem.id}>
                      <Tooltip open={expandedProblem === problem.id}>
                        <TooltipTrigger asChild>
                          <div
                            className="group flex items-start gap-3 p-4 rounded-lg border border-transparent hover:border-border hover:bg-muted/30 transition-all duration-200 cursor-pointer"
                            onMouseEnter={() => handleProblemHover(problem.id)}
                            onMouseLeave={handleProblemLeave}
                            onFocus={() => handleProblemHover(problem.id)}
                            onBlur={handleProblemLeave}
                            tabIndex={0}
                            role="button"
                            aria-describedby={`problem-${problem.id}-tooltip`}
                          >
                            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-muted flex items-center justify-center mt-0.5">
                              <IconComponent className="w-4 h-4 text-muted-foreground" />
                            </div>
                            <div className="flex-1 space-y-1">
                              <h3 className="font-medium text-foreground group-hover:text-primary transition-colors">
                                {problem.title}
                              </h3>
                              <p className="text-sm text-muted-foreground">
                                {problem.description}
                              </p>
                              <AnimatePresence>
                                {expandedProblem === problem.id && (
                                  <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    exit={{ opacity: 0, height: 0 }}
                                    transition={{ duration: 0.2 }}
                                    className="overflow-hidden"
                                  >
                                    <div className="pt-2 text-xs text-muted-foreground font-medium border-t border-border/50 mt-2">
                                      Example: {problem.example}
                                    </div>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                          </div>
                        </TooltipTrigger>
                        <TooltipContent 
                          id={`problem-${problem.id}-tooltip`}
                          side="right"
                          className="max-w-xs"
                        >
                          <p className="text-sm">
                            <strong>Example:</strong> {problem.example}
                          </p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                  );
                })}
              </div>
            </div>

            {/* Visual Connector */}
            <div className="hidden lg:block absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-px h-32 bg-gradient-to-b from-transparent via-border to-transparent opacity-50" />

            {/* Solution Column */}
            <div className="space-y-8">
              <Card className="bg-accent/30 border-accent-foreground/10 p-8">
                <div className="space-y-6">
                  <div className="space-y-3">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent text-sm font-medium text-accent-foreground">
                      <CircleSmall className="w-4 h-4" />
                      Our Solution
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-display font-bold text-foreground">
                      Zergo OS
                    </h2>
                    <p className="text-muted-foreground text-base">
                      One unified platform that connects all your business operations, 
                      eliminates silos, and accelerates every customer interaction.
                    </p>
                  </div>

                  {/* Outcomes List */}
                  <div className="space-y-3">
                    {outcomes.map((outcome, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-chart-2 flex-shrink-0" />
                        <p className="text-sm font-medium text-foreground">
                          {outcome}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Micro Visual */}
                  <div className="relative h-32 bg-muted/50 rounded-lg overflow-hidden">
                    {!isImageLoaded && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                      </div>
                    )}
                    <img
                      src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=200&fit=crop&crop=entropy"
                      alt="Unified dashboard visualization"
                      className={`w-full h-full object-cover transition-opacity duration-300 ${
                        isImageLoaded ? 'opacity-100' : 'opacity-0'
                      }`}
                      onLoad={() => setIsImageLoaded(true)}
                    />
                  </div>

                  {/* CTA */}
                  <Button 
                    onClick={handleScrollToFeatures}
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium"
                  >
                    See How Zergo Unifies
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}