
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MOCK_FORUM_POSTS } from "@/lib/mock-data";
import { MessageSquare, ThumbsUp, Share2, MoreVertical, Plus } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function ForumPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-headline font-bold text-primary">Discussion Forum</h1>
          <p className="text-muted-foreground">Connect with students and teachers in your learning community.</p>
        </div>
        <Button className="bg-primary text-white font-bold">
          <Plus className="mr-2 h-4 w-4" /> New Discussion
        </Button>
      </div>

      <div className="space-y-4">
        {MOCK_FORUM_POSTS.map((post) => (
          <Card key={post.id} className="border-none shadow-sm">
            <CardHeader className="flex flex-row items-center gap-4 py-4">
              <Avatar>
                <AvatarImage src={`https://picsum.photos/seed/${post.author}/100/100`} />
                <AvatarFallback>{post.author.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm">{post.author}</span>
                  <span className="text-[10px] uppercase font-bold text-muted-foreground bg-muted px-1.5 py-0.5 rounded">
                    Student
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">{post.date}</p>
              </div>
              <Button variant="ghost" size="icon" className="text-muted-foreground">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm leading-relaxed">{post.content}</p>
              <div className="flex items-center gap-6 pt-2 border-t border-border/50">
                <button className="flex items-center gap-2 text-xs font-bold text-muted-foreground hover:text-primary transition-colors">
                  <MessageSquare className="h-4 w-4" /> {post.replies} Replies
                </button>
                <button className="flex items-center gap-2 text-xs font-bold text-muted-foreground hover:text-primary transition-colors">
                  <ThumbsUp className="h-4 w-4" /> Like
                </button>
                <button className="flex items-center gap-2 text-xs font-bold text-muted-foreground hover:text-primary transition-colors">
                  <Share2 className="h-4 w-4" /> Share
                </button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Reply (Simplified) */}
      <Card className="border-dashed border-2 bg-muted/20">
        <CardContent className="p-4 flex items-center gap-3">
          <Avatar className="h-8 w-8">
             <AvatarFallback>U</AvatarFallback>
          </Avatar>
          <Input placeholder="Start a new discussion or ask a question..." className="border-none bg-transparent focus-visible:ring-0 text-sm" />
          <Button size="sm" variant="ghost" className="text-primary font-bold">Post</Button>
        </CardContent>
      </Card>
    </div>
  );
}
