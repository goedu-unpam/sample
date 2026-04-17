
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { GraduationCap, BookOpen, Users, Sparkles, ChevronRight, CheckCircle2 } from 'lucide-react';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Navigation */}
      <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-border/50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded bg-primary text-white">
              <GraduationCap className="h-5 w-5" />
            </div>
            <span className="text-xl font-headline font-bold text-primary">GoLearn</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <Link href="#features" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Features</Link>
            <Link href="#about" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">About</Link>
            <Link href="#pricing" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Pricing</Link>
          </nav>
          <div className="flex items-center gap-4">
            <Button variant="ghost" asChild>
              <Link href="/login">Log in</Link>
            </Button>
            <Button className="bg-primary text-white hover:bg-primary/90" asChild>
              <Link href="/register">Get Started</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-grow pt-16">
        {/* Hero Section */}
        <section className="py-20 lg:py-32 overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="max-w-2xl space-y-8">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/20 text-primary text-sm font-semibold">
                  <Sparkles className="h-4 w-4" />
                  <span>AI-Powered Learning Paths Now Live</span>
                </div>
                <h1 className="text-5xl lg:text-7xl font-headline font-bold text-primary leading-tight">
                  Master Your Future with <span className="text-accent underline decoration-primary underline-offset-8">GoLearn</span>
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  The unified educational platform that combines secure content management, interactive discussions, and personalized AI-driven study plans.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" className="h-14 px-8 bg-primary text-white text-lg" asChild>
                    <Link href="/register">Join for Free <ChevronRight className="ml-2 h-5 w-5" /></Link>
                  </Button>
                  <Button size="lg" variant="outline" className="h-14 px-8 text-lg" asChild>
                    <Link href="#features">Explore Courses</Link>
                  </Button>
                </div>
                <div className="flex items-center gap-6 pt-4">
                  <div className="flex -space-x-3">
                    {[1, 2, 3, 4].map(i => (
                      <div key={i} className="h-10 w-10 rounded-full border-2 border-white bg-muted overflow-hidden">
                        <img src={`https://picsum.photos/seed/user${i}/100/100`} alt="User" />
                      </div>
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    <span className="font-bold text-primary">10,000+</span> students already learning
                  </p>
                </div>
              </div>
              <div className="relative">
                <div className="absolute -top-10 -right-10 w-72 h-72 bg-accent/30 rounded-full blur-3xl -z-10" />
                <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl -z-10" />
                <div className="rounded-2xl border border-border bg-white p-4 shadow-2xl relative overflow-hidden">
                   <img 
                    src="https://picsum.photos/seed/learn/800/600" 
                    alt="GoLearn Dashboard Preview" 
                    className="rounded-lg w-full h-auto"
                    data-ai-hint="online learning"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <h2 className="text-4xl font-headline font-bold text-primary">Everything You Need to Excel</h2>
              <p className="text-lg text-muted-foreground">Comprehensive tools designed for students, teachers, and administrators alike.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: "Smart Recommendations",
                  desc: "AI-driven algorithms suggest courses and materials tailored to your performance.",
                  icon: Sparkles,
                  color: "bg-blue-50 text-blue-600"
                },
                {
                  title: "Interactive Forums",
                  desc: "Engage in meaningful discussions with peers and experts in structured topic forums.",
                  icon: MessageSquare,
                  color: "bg-emerald-50 text-emerald-600"
                },
                {
                  title: "Progress Tracking",
                  desc: "Visualize your journey with detailed analytics and completion reporting.",
                  icon: BookOpen,
                  color: "bg-purple-50 text-purple-600"
                },
                {
                  title: "Quiz & Exams",
                  desc: "Built-in testing modules with automated grading and instant feedback.",
                  icon: CheckCircle2,
                  color: "bg-orange-50 text-orange-600"
                },
                {
                  title: "Role-Based Access",
                  desc: "Secure environments for students, instructors, and system admins.",
                  icon: Users,
                  color: "bg-pink-50 text-pink-600"
                },
                {
                  title: "Modern UI/UX",
                  desc: "Clean, accessible design focused on reducing cognitive load for better learning.",
                  icon: LayoutDashboard,
                  color: "bg-cyan-50 text-cyan-600"
                }
              ].map((feature, i) => (
                <div key={i} className="p-8 rounded-2xl border border-border hover:shadow-lg transition-all hover:-translate-y-1">
                  <div className={`h-12 w-12 rounded-xl ${feature.color} flex items-center justify-center mb-6`}>
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-headline font-bold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-12">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded bg-accent text-primary">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <span className="text-2xl font-headline font-bold text-white">GoLearn</span>
              </div>
              <p className="text-primary-foreground/70">
                Empowering learners worldwide through intelligent education technology.
              </p>
            </div>
            <div>
              <h4 className="font-headline font-bold text-lg mb-6 text-white">Platform</h4>
              <ul className="space-y-4 text-primary-foreground/70">
                <li><Link href="#" className="hover:text-accent transition-colors">Courses</Link></li>
                <li><Link href="#" className="hover:text-accent transition-colors">Curriculum</Link></li>
                <li><Link href="#" className="hover:text-accent transition-colors">Discussion</Link></li>
                <li><Link href="#" className="hover:text-accent transition-colors">AI Assistant</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-headline font-bold text-lg mb-6 text-white">Company</h4>
              <ul className="space-y-4 text-primary-foreground/70">
                <li><Link href="#" className="hover:text-accent transition-colors">About Us</Link></li>
                <li><Link href="#" className="hover:text-accent transition-colors">Careers</Link></li>
                <li><Link href="#" className="hover:text-accent transition-colors">Privacy Policy</Link></li>
                <li><Link href="#" className="hover:text-accent transition-colors">Terms of Service</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-headline font-bold text-lg mb-6 text-white">Contact</h4>
              <ul className="space-y-4 text-primary-foreground/70">
                <li>support@golearn.edu</li>
                <li>1-800-GO-LEARN</li>
                <li>New York, NY</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 mt-16 pt-8 text-center text-primary-foreground/50 text-sm">
            © {new Date().getFullYear()} GoLearn Education Inc. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

import { MessageSquare, LayoutDashboard } from 'lucide-react';
