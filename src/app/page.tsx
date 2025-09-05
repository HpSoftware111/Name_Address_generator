import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { NameWizard } from '@/components/name-wizard';
import { HowItWorks } from '@/components/how-it-works';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1">
        <NameWizard />
        <HowItWorks />
      </main>
      <Footer />
    </div>
  );
}
