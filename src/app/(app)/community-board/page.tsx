import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { PlusCircle, MessageSquare, ThumbsUp } from "lucide-react";

const posts = [
  {
    id: 1,
    author: "Jane Doe",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
    handle: "@jane.doe",
    time: "2h ago",
    title: "Annual Community Garage Sale",
    content: "Hi neighbors! Just a reminder that our annual garage sale is this Saturday. Let's make it a great one! Clear out your clutter and find some treasures. See you all there!",
    likes: 24,
    comments: 5,
  },
  {
    id: 2,
    author: "John Smith",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704e",
    handle: "@john.smith",
    time: "5h ago",
    title: "Pool Maintenance Update",
    content: "The community pool will be closed for maintenance tomorrow morning from 8 AM to 12 PM. We apologize for any inconvenience this may cause. It will reopen in the afternoon.",
    likes: 12,
    comments: 2,
  },
  {
    id: 3,
    author: "Emily White",
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704f",
    handle: "@emily.white",
    time: "1d ago",
    title: "Lost Cat: Mittens",
    content: "Has anyone seen our cat, Mittens? She's a small gray tabby with white paws. She slipped out last night near Oak Street. She's very friendly but might be scared. Please contact us if you see her.",
    likes: 45,
    comments: 15,
  },
];

export default function CommunityBoardPage() {
  return (
    <div className="flex flex-col h-full">
      <header className="flex items-center justify-between p-4 border-b">
        <h1 className="text-2xl font-bold font-headline">Community Board</h1>
        <Button>
          <PlusCircle className="mr-2" />
          New Post
        </Button>
      </header>
      <main className="flex-1 overflow-y-auto p-4 md:p-6">
        <div className="space-y-6">
          {posts.map((post) => (
            <Card key={post.id} className="overflow-hidden shadow-md transition-shadow hover:shadow-lg">
              <CardHeader className="flex flex-row items-start gap-4 p-4">
                <Avatar>
                  <AvatarImage src={post.avatar} alt={post.author} />
                  <AvatarFallback>{post.author.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-baseline gap-2">
                    <p className="font-semibold font-headline">{post.author}</p>
                    <p className="text-sm text-muted-foreground">{post.handle} · {post.time}</p>
                  </div>
                   <CardTitle className="text-lg pt-1">{post.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="px-6 pb-4 text-foreground/80">
                <p>{post.content}</p>
              </CardContent>
              <CardFooter className="bg-muted/50 px-6 py-3 flex items-center justify-start gap-6">
                <Button variant="ghost" size="sm" className="flex items-center gap-2 text-muted-foreground">
                  <ThumbsUp className="h-4 w-4" />
                  <span>{post.likes}</span>
                </Button>
                <Button variant="ghost" size="sm" className="flex items-center gap-2 text-muted-foreground">
                  <MessageSquare className="h-4 w-4" />
                  <span>{post.comments} Comments</span>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
