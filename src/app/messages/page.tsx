import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { Search, Send, PlusCircle } from "lucide-react";

const conversations = [
  { id: 1, name: "Pool Committee", lastMessage: "Let's discuss the new pump proposal.", time: "2:45 PM", avatar: "https://placehold.co/40x40.png", dataAiHint: "group meeting" },
  { id: 2, name: "Block B Neighbors", lastMessage: "Sounds good, see you then!", time: "1:30 PM", avatar: "https://placehold.co/40x40.png", dataAiHint: "friendly neighbors" },
  { id: 3, name: "Gardening Club", lastMessage: "I'll bring extra gloves.", time: "Yesterday", avatar: "https://placehold.co/40x40.png", dataAiHint: "community garden" },
  { id: 4, name: "John & Jane Smith", lastMessage: "Can we borrow a cup of sugar?", time: "2 days ago", avatar: "https://placehold.co/40x40.png", dataAiHint: "happy couple" },
];

const messages = [
  { id: 1, user: "Alice", message: "Hey everyone, just wanted to get your thoughts on the new pool pump.", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d", isCurrentUser: false },
  { id: 2, user: "Bob", message: "I've reviewed the specs. The energy savings look promising.", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704e", isCurrentUser: false },
  { id: 3, user: "You", message: "Let's discuss the new pump proposal. I've scheduled a meeting for tomorrow at 10 AM to finalize.", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704c", isCurrentUser: true },
];

export default function MessagesPage() {
  return (
    <div className="flex h-full border-t md:border-t-0">
      {/* Conversation List */}
      <aside className="w-full md:w-1/3 lg:w-1/4 h-full border-r flex flex-col">
        <div className="p-4 border-b">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold font-headline">Messages</h2>
            <Button variant="ghost" size="icon">
              <PlusCircle className="h-5 w-5" />
            </Button>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search messages" className="pl-9" />
          </div>
        </div>
        <ScrollArea className="flex-1">
          <div className="space-y-1 p-2">
            {conversations.map((convo, index) => (
              <button key={convo.id} className={cn(
                "w-full text-left p-3 rounded-lg flex items-start gap-3 transition-colors",
                index === 0 ? "bg-primary/10" : "hover:bg-muted"
              )}>
                <Avatar className="h-10 w-10 border">
                  <AvatarImage src={convo.avatar} data-ai-hint={convo.dataAiHint} alt={convo.name} />
                  <AvatarFallback>{convo.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex justify-between items-center">
                    <p className="font-semibold font-headline">{convo.name}</p>
                    <p className="text-xs text-muted-foreground">{convo.time}</p>
                  </div>
                  <p className="text-sm text-muted-foreground truncate">{convo.lastMessage}</p>
                </div>
              </button>
            ))}
          </div>
        </ScrollArea>
      </aside>

      {/* Chat Window */}
      <main className="hidden md:flex flex-1 flex-col h-full">
        <header className="p-4 border-b flex items-center gap-3">
          <Avatar className="h-10 w-10 border">
             <AvatarImage src="https://placehold.co/40x40.png" data-ai-hint="group meeting" alt="Pool Committee" />
             <AvatarFallback>PC</AvatarFallback>
          </Avatar>
          <div>
            <h3 className="font-semibold font-headline text-lg">Pool Committee</h3>
            <p className="text-sm text-muted-foreground">Alice, Bob, You</p>
          </div>
        </header>
        <ScrollArea className="flex-1 p-6 bg-muted/30">
          <div className="space-y-6">
            {messages.map((msg) => (
              <div key={msg.id} className={cn("flex items-end gap-3", msg.isCurrentUser && "justify-end")}>
                {!msg.isCurrentUser && (
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={msg.avatar} alt={msg.user} />
                    <AvatarFallback>{msg.user.charAt(0)}</AvatarFallback>
                  </Avatar>
                )}
                <div className={cn(
                  "max-w-xs lg:max-w-md p-3 rounded-xl",
                  msg.isCurrentUser 
                    ? "bg-primary text-primary-foreground rounded-br-none" 
                    : "bg-card text-card-foreground rounded-bl-none border"
                )}>
                  <p className="text-sm">{msg.message}</p>
                </div>
                 {msg.isCurrentUser && (
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={msg.avatar} alt={msg.user} />
                    <AvatarFallback>{msg.user.charAt(0)}</AvatarFallback>
                  </Avatar>
                )}
              </div>
            ))}
          </div>
        </ScrollArea>
        <footer className="p-4 border-t">
          <div className="relative">
            <Input placeholder="Type your message..." className="pr-12 h-12" />
            <Button size="icon" className="absolute right-2 top-1/2 -translate-y-1/2">
              <Send className="h-5 w-5" />
            </Button>
          </div>
        </footer>
      </main>
    </div>
  );
}
