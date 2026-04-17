
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { 
  MOCK_USER, 
  MOCK_COURSES, 
  MOCK_ASSIGNMENTS 
} from "@/lib/mock-data";
import { 
  Calendar, 
  CheckCircle2, 
  Clock, 
  Trophy, 
  ArrowUpRight, 
  Sparkles 
} from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function DashboardPage() {
  const stats = [
    { label: "Courses Active", value: "4", icon: Clock, color: "text-blue-500" },
    { label: "Completed", value: "12", icon: CheckCircle2, color: "text-emerald-500" },
    { label: "Study Points", value: "2,450", icon: Trophy, color: "text-orange-500" },
    { label: "Current Rank", value: "Top 5%", icon: ArrowUpRight, color: "text-purple-500" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold text-primary">Welcome back, {MOCK_USER.name} 👋</h1>
          <p className="text-muted-foreground">Here's what's happening in your learning journey today.</p>
        </div>
        <Button className="bg-accent text-primary font-semibold hover:bg-accent/80">
          <Calendar className="mr-2 h-4 w-4" /> Schedule Session
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <Card key={i} className="border-none shadow-sm overflow-hidden group">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <div className={`p-2 rounded-lg bg-muted/50 ${stat.color} group-hover:scale-110 transition-transform`}>
                  <stat.icon className="h-5 w-5" />
                </div>
              </div>
              <div className="space-y-1">
                <h3 className="text-2xl font-bold font-headline">{stat.value}</h3>
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Active Courses */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-headline font-bold">Continue Learning</h2>
            <Link href="/dashboard/courses" className="text-sm font-semibold text-primary hover:underline">View all</Link>
          </div>
          <div className="grid gap-4">
            {MOCK_COURSES.slice(0, 2).map((course) => (
              <Card key={course.id} className="group cursor-pointer hover:shadow-md transition-all border-none">
                <CardContent className="p-0 flex flex-col md:flex-row h-full">
                  <div className="md:w-48 h-32 md:h-auto relative">
                    <img 
                      src={course.image} 
                      alt={course.title} 
                      className="object-cover w-full h-full md:rounded-l-lg"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="px-2 py-0.5 rounded bg-muted text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                          {course.category}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold group-hover:text-primary transition-colors">{course.title}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-1 mb-4">{course.description}</p>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="font-bold">65%</span>
                      </div>
                      <Progress value={65} className="h-1.5" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* AI Path Recommender (Simplified visual) */}
          <Card className="bg-primary border-none text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Sparkles className="h-24 w-24" />
            </div>
            <CardHeader>
              <div className="flex items-center gap-2 mb-2">
                <div className="p-1 rounded bg-accent/20 text-accent">
                  <Sparkles className="h-4 w-4" />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-accent">GoLearn Insight</span>
              </div>
              <CardTitle className="font-headline text-2xl">Your Next Learning Step</CardTitle>
              <CardDescription className="text-primary-foreground/70">
                Based on your performance in "Web Architecture", we recommend diving into "Advanced GraphQL API Patterns" next.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="secondary" className="bg-accent text-primary hover:bg-accent/90 border-none font-bold" asChild>
                <Link href="/dashboard/ai">Open Learning Path</Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar Widgets */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-headline font-bold">Upcoming</h2>
          </div>
          <Card className="border-none shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Assignments</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {MOCK_ASSIGNMENTS.map((assignment) => (
                <div key={assignment.id} className="flex gap-3">
                  <div className="h-10 w-10 shrink-0 rounded-lg bg-muted flex items-center justify-center">
                    <Clock className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold truncate">{assignment.title}</p>
                    <p className="text-xs text-muted-foreground">{assignment.course} • {assignment.dueDate}</p>
                  </div>
                </div>
              ))}
              <Button variant="outline" className="w-full text-xs" asChild>
                <Link href="/dashboard/assignments">View Calendar</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm bg-gradient-to-br from-accent/5 to-transparent">
            <CardHeader>
              <CardTitle className="text-sm font-bold">Recent Discussion</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-3 rounded-lg bg-white border border-border/50 text-sm">
                <p className="font-semibold text-primary mb-1 truncate">Jamie Smith</p>
                <p className="text-muted-foreground line-clamp-2">Does anyone have the link to the week 4 reading list? I can't find it in the module...</p>
                <div className="mt-2 flex items-center justify-between text-[10px]">
                  <span className="text-accent-foreground font-bold">5 replies</span>
                  <span className="text-muted-foreground">2h ago</span>
                </div>
              </div>
              <Button variant="link" className="p-0 h-auto text-xs text-primary font-bold">Join Conversation</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
