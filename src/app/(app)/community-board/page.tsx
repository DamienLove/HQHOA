'use client';

import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger, DialogClose } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PlusCircle, MessageSquare, ThumbsUp, Paperclip, File as FileIcon, Image as ImageIcon } from "lucide-react";
import Image from "next/image";

interface Post {
    id: number;
    author: string;
    avatar: string;
    handle: string;
    time: string;
    title: string;
    content: string;
    attachment?: {
        name: string;
        url: string;
        type: 'image' | 'document';
    };
    likes: number;
    comments: number;
}


const initialPosts: Post[] = [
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
    attachment: {
        name: "mittens.jpg",
        url: "https://placehold.co/600x400.png",
        type: 'image'
    },
    likes: 45,
    comments: 15,
  },
];

export default function CommunityBoardPage() {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [newPostTitle, setNewPostTitle] = useState("");
  const [newPostContent, setNewPostContent] = useState("");
  const [newPostAttachment, setNewPostAttachment] = useState<File | null>(null);
  const [isDialogOpen, setDialogOpen] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setNewPostAttachment(e.target.files[0]);
    }
  };
  
  const handleCreatePost = () => {
    if (!newPostTitle.trim() || !newPostContent.trim()) return;

    let attachmentData: Post['attachment'] | undefined = undefined;
    if (newPostAttachment) {
        attachmentData = {
            name: newPostAttachment.name,
            url: URL.createObjectURL(newPostAttachment),
            type: newPostAttachment.type.startsWith('image/') ? 'image' : 'document'
        }
    }

    const newPost: Post = {
      id: posts.length + 1,
      author: "Jane Doe",
      avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
      handle: "@jane.doe",
      time: "Just now",
      title: newPostTitle,
      content: newPostContent,
      attachment: attachmentData,
      likes: 0,
      comments: 0,
    };

    setPosts([newPost, ...posts]);
    setNewPostTitle("");
    setNewPostContent("");
    setNewPostAttachment(null);
    setDialogOpen(false);
  };

  return (
    <div className="flex flex-col h-full">
      <header className="flex items-center justify-between p-4 border-b">
        <h1 className="text-2xl font-bold font-headline">Community Board</h1>
        <Dialog open={isDialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <PlusCircle className="mr-2" />
              New Post
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Create a New Post</DialogTitle>
              <DialogDescription>
                Share an update or announcement with your community.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="title" className="text-right">
                  Title
                </Label>
                <Input
                  id="title"
                  value={newPostTitle}
                  onChange={(e) => setNewPostTitle(e.target.value)}
                  className="col-span-3"
                  placeholder="e.g. Lost Dog"
                />
              </div>
              <div className="grid grid-cols-4 items-start gap-4">
                <Label htmlFor="content" className="text-right pt-2">
                  Content
                </Label>
                <Textarea
                  id="content"
                  value={newPostContent}
                  onChange={(e) => setNewPostContent(e.target.value)}
                  className="col-span-3"
                  placeholder="What's on your mind?"
                  rows={5}
                />
              </div>
               <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="attachment" className="text-right">
                  <span className="flex items-center justify-end gap-2">
                     <Paperclip className="h-4 w-4"/>
                     Attachment
                  </span>
                </Label>
                 <Input
                  id="attachment"
                  type="file"
                  onChange={handleFileChange}
                  className="col-span-3"
                />
              </div>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                 <Button type="button" variant="secondary">Cancel</Button>
              </DialogClose>
              <Button type="button" onClick={handleCreatePost}>Create Post</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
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
              <CardContent className="px-6 pb-4 text-foreground/80 space-y-4">
                <p>{post.content}</p>
                {post.attachment && (
                  <div className="pt-2">
                    {post.attachment.type === 'image' ? (
                      <Image
                        src={post.attachment.url}
                        alt={post.attachment.name}
                        width={600}
                        height={400}
                        className="rounded-lg border object-cover w-full"
                        data-ai-hint="community post image"
                      />
                    ) : (
                       <a href={post.attachment.url} download={post.attachment.name} className="flex items-center gap-3 rounded-lg border p-3 hover:bg-muted/50 transition-colors">
                          <FileIcon className="h-6 w-6 text-primary"/>
                          <div>
                            <p className="font-medium">{post.attachment.name}</p>
                            <p className="text-sm text-muted-foreground">Click to download</p>
                          </div>
                       </a>
                    )}
                  </div>
                )}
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
