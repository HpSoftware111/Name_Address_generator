import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PenLine, Sparkles, ClipboardCheck } from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      icon: <PenLine className="h-10 w-10 text-accent" />,
      title: "1. Describe Your Idea",
      description: "Provide a simple description of your project, brand, or idea. The more detail, the better!"
    },
    {
      icon: <Sparkles className="h-10 w-10 text-accent" />,
      title: "2. Generate Names",
      description: "Our AI-powered wizard will magically generate a list of creative and fitting names based on your input."
    },
    {
      icon: <ClipboardCheck className="h-10 w-10 text-accent" />,
      title: "3. Choose & Use",
      description: "Pick your favorite name from the list and copy it with a single click. It's that easy!"
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-headline">A Simple Touch of Magic</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center flex flex-col items-center">
              <div className="flex-shrink-0 mb-4">
                {step.icon}
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2 font-headline">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
