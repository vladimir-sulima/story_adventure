import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-6xl font-bold mb-6">Story Adventure</h1>
        <p className="text-xl text-muted-foreground mb-8">
          Create your own AI-powered interactive stories
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/stories">
            <Button size="lg">Get Started</Button>
          </Link>
          <Link href="/login">
            <Button size="lg" variant="outline">
              Sign In
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
