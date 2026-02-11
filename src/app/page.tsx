'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Dumbbell,
  CalendarDays,
  Timer,
  TrendingUp,
  CircleDollarSign,
  WifiOff,
  UserX,
  ShieldCheck,
  Play,
  ArrowRight,
} from 'lucide-react';

const valueProps = [
  { icon: CircleDollarSign, label: '100% Free' },
  { icon: WifiOff, label: 'Works Offline' },
  { icon: UserX, label: 'No Signup Required' },
  { icon: ShieldCheck, label: 'Privacy-First' },
];

const features = [
  {
    icon: CalendarDays,
    title: 'Build Schedules',
    description:
      'Create custom workout plans with our schedule builder. Choose from 30+ exercises with detailed demos and instructions.',
  },
  {
    icon: Timer,
    title: 'Track Workouts',
    description:
      'Log weights, reps, and sets in real-time. Built-in rest timer and auto-save keep you focused on lifting.',
  },
  {
    icon: TrendingUp,
    title: 'Monitor Progress',
    description:
      'See personal records, volume trends, and workout history. All your fitness data stored locally on your device.',
  },
];

const steps = [
  {
    number: 1,
    title: 'Create Your Schedule',
    description: 'Pick exercises, set your reps and sets, organize by training days.',
  },
  {
    number: 2,
    title: 'Track Your Workouts',
    description: 'Start a session, log your weights and reps, use the rest timer between sets.',
  },
  {
    number: 3,
    title: 'See Your Progress',
    description: 'View personal records, workout history, and track your body metrics over time.',
  },
];

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="min-h-[85vh] flex flex-col items-center justify-center text-center px-4 md:px-8 bg-gradient-to-b from-primary/5 via-background to-background">
        <div className="bg-primary/10 p-4 rounded-2xl mb-6">
          <Dumbbell className="w-10 h-10 text-primary" />
        </div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground max-w-3xl">
          Free Workout Schedule Builder
        </h1>
        <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-2xl">
          Build, track, and share your workout schedules. No signup. No cost. Works offline.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <Button size="lg" asChild>
            <Link href="/create-schedule">
              Create Schedule
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/create-schedule?sample=true">View Sample</Link>
          </Button>
        </div>
      </section>

      {/* Value Propositions */}
      <section className="flex flex-wrap justify-center gap-3 py-10 px-4">
        {valueProps.map((item) => (
          <Badge
            key={item.label}
            variant="secondary"
            className="px-4 py-2 text-sm gap-2"
          >
            <item.icon className="w-4 h-4" />
            {item.label}
          </Badge>
        ))}
      </section>

      {/* Features Grid */}
      <section className="py-16 px-4 md:px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-10">
            Why Gym Schedule Builder?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feature) => (
              <Card key={feature.title}>
                <CardHeader>
                  <div className="bg-primary/10 p-3 rounded-xl w-fit mb-2">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-4 md:px-8 bg-muted/50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-10">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step) => (
              <div key={step.number} className="flex flex-col items-center text-center">
                <div className="bg-primary text-primary-foreground rounded-full w-12 h-12 flex items-center justify-center font-bold text-lg mb-4">
                  {step.number}
                </div>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Video Placeholder */}
      <section className="py-16 px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8">See It In Action</h2>
          <div className="aspect-video bg-muted rounded-xl flex flex-col items-center justify-center border border-border">
            <Play className="w-12 h-12 text-muted-foreground mb-3" />
            <p className="text-muted-foreground">Demo video coming soon</p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 md:px-8 bg-primary/5 text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to Build Your Schedule?</h2>
        <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
          Start planning your workouts in minutes. No account needed, completely free.
        </p>
        <Button size="lg" asChild>
          <Link href="/create-schedule">
            Get Started — It&apos;s Free
            <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </Button>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 text-center border-t border-border">
        <p className="text-sm text-muted-foreground">
          Gym Schedule Builder &middot; Free &amp; Open Source &middot; {new Date().getFullYear()}
        </p>
      </footer>
    </main>
  );
}
