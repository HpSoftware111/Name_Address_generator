import { Wand2 } from 'lucide-react';
import Link from 'next/link';

export function Header() {
  return (
    <header className="py-4 px-4 sm:px-6 lg:px-8 bg-card shadow-sm sticky top-0 z-40">
      <div className="container mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-foreground">
          <Wand2 className="h-6 w-6 text-accent" />
          <h1 className="text-xl font-bold font-headline">Wix Name Wizard</h1>
        </Link>
      </div>
    </header>
  );
}
