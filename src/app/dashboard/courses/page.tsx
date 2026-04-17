
import { MOCK_COURSES } from "@/lib/mock-data";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, BookOpen, Users, Star } from "lucide-react";
import { Input } from "@/components/ui/input";
import Link from "next/link";

export default function CoursesPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold text-primary">All Courses</h1>
          <p className="text-muted-foreground">Browse and enroll in new educational opportunities.</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search by topic, instructor, or skill..." className="pl-10" />
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Filter className="mr-2 h-4 w-4" /> Category
          </Button>
          <Button variant="outline" size="sm">
            Rating
          </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_COURSES.map((course) => (
          <Card key={course.id} className="overflow-hidden group border-none shadow-sm hover:shadow-md transition-all">
            <div className="aspect-video relative overflow-hidden">
              <img 
                src={course.image} 
                alt={course.title} 
                className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-3 left-3">
                <Badge className="bg-white/90 text-primary hover:bg-white backdrop-blur-sm border-none font-bold">
                  {course.category}
                </Badge>
              </div>
            </div>
            <CardHeader className="space-y-2">
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Star className="h-3 w-3 text-orange-500 fill-orange-500" />
                  <span className="font-bold text-primary">{course.rating}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1"><BookOpen className="h-3 w-3" /> {course.modulesCount} Modules</span>
                  <span className="flex items-center gap-1"><Users className="h-3 w-3" /> {course.studentsCount}</span>
                </div>
              </div>
              <CardTitle className="text-xl font-headline leading-tight group-hover:text-primary transition-colors">
                {course.title}
              </CardTitle>
              <CardDescription className="line-clamp-2">
                {course.description}
              </CardDescription>
            </CardHeader>
            <CardFooter>
              <Button className="w-full bg-primary text-white font-semibold" asChild>
                <Link href={`/dashboard/courses/${course.id}`}>Continue Learning</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
