import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { UserPlus, Edit } from "lucide-react";

const members = [
  { id: 1, name: "Jane Doe", role: "Homeowner", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d" },
  { id: 2, name: "John Doe", role: "Spouse", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704c" },
  { id: 3, name: "Jimmy Doe", role: "Child", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704a" },
];

export default function HouseholdPage() {
  return (
    <div className="flex flex-col h-full">
      <header className="p-4 border-b">
        <h1 className="text-2xl font-bold font-headline">My Household</h1>
        <p className="text-muted-foreground">Manage your household profile and members.</p>
      </header>
      <main className="flex-1 overflow-y-auto p-4 md:p-6">
        <div className="space-y-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Household Profile</CardTitle>
                <CardDescription>123 Main Street, Anytown, USA 12345</CardDescription>
              </div>
              <Button variant="outline" size="icon">
                <Edit className="h-4 w-4" />
                <span className="sr-only">Edit Household</span>
              </Button>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Primary Contact</p>
                  <p className="font-semibold">Jane Doe</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Contact Email</p>
                  <p className="font-semibold">jane.doe@email.com</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Lot Number</p>
                  <p className="font-semibold">A-42</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold font-headline">Household Members</h2>
              <Button>
                <UserPlus className="mr-2 h-4 w-4" />
                Add Member
              </Button>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {members.map((member) => (
                <Card key={member.id} className="transition-shadow hover:shadow-lg">
                  <CardContent className="p-6 flex flex-col items-center text-center">
                    <Avatar className="h-24 w-24 mb-4 border-4 border-primary/20">
                      <AvatarImage src={member.avatar} alt={member.name} />
                      <AvatarFallback>{member.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
                    </Avatar>
                    <h3 className="text-lg font-semibold font-headline">{member.name}</h3>
                    <p className="text-muted-foreground mb-4">{member.role}</p>
                    <Button variant="secondary" className="w-full">View Profile</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
