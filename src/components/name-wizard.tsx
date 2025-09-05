'use client';

import { useActionState, useEffect, useRef } from 'react';
import { useFormStatus } from 'react-dom';
import { generateNamesAction } from '@/app/actions';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Copy, Wand2, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const initialState = {
  names: [],
  error: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} size="lg" className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90 transition-all duration-300 transform hover:scale-105">
      {pending ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Wand2 className="mr-2 h-5 w-5" />}
      Generate Names
    </Button>
  );
}

function CopyButton({ textToCopy }: { textToCopy: string }) {
  const { toast } = useToast();

  const handleCopy = () => {
    navigator.clipboard.writeText(textToCopy);
    toast({
      title: 'Copied to clipboard!',
      description: `"${textToCopy}" has been copied.`,
    });
  };

  return (
    <Button variant="ghost" size="icon" onClick={handleCopy} className="text-muted-foreground hover:text-accent hover:bg-accent/10">
      <Copy className="h-4 w-4" />
      <span className="sr-only">Copy {textToCopy}</span>
    </Button>
  );
}

export function NameWizard() {
  const [state, formAction] = useActionState(generateNamesAction, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.error) {
      toast({
        variant: 'destructive',
        title: 'Uh oh! Something went wrong.',
        description: state.error,
      });
    }
  }, [state, toast]);

  useEffect(() => {
    if (state.names && state.names.length > 0) {
      resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [state.names]);

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <Card className="max-w-3xl mx-auto shadow-xl border-2 border-primary/20 bg-card overflow-hidden">
          <CardHeader className="text-center p-8 bg-primary/5">
            <CardTitle className="text-3xl md:text-4xl font-bold font-headline text-primary-foreground">Unleash Your Creativity</CardTitle>
            <CardDescription className="text-lg md:text-xl text-primary-foreground/80 mt-2">
              Describe your idea, and let our AI wizard suggest the perfect names for it.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-8">
            <form ref={formRef} action={formAction} className="space-y-6">
              <div className="space-y-2">
                <Textarea
                  id="description"
                  name="description"
                  aria-label="Description for name generation"
                  placeholder="e.g., A mobile app for tracking daily water intake and sending reminders."
                  className="min-h-[120px] resize-none text-base p-4 focus:ring-accent"
                  required
                />
              </div>
              <div className="flex justify-center">
                <SubmitButton />
              </div>
            </form>

            <div ref={resultsRef} className="mt-12">
              {state.names && state.names.length > 0 && (
                <div className="animate-in fade-in-0 duration-500">
                  <h3 className="text-2xl font-bold text-center mb-6 font-headline">Your Magical Names</h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {state.names.map((name, index) => (
                      <li
                        key={index}
                        className="bg-background border rounded-lg p-4 flex justify-between items-center transition-all duration-300 animate-in fade-in-0 zoom-in-95"
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        <span className="font-semibold text-lg">{name}</span>
                        <CopyButton textToCopy={name} />
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
