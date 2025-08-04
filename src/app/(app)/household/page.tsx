
'use client';

import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { UserPlus, Edit, Shield } from "lucide-react";

interface Member {
  id: number;
  name: string;
  email: string;
  role: "Homeowner" | "Spouse" | "Child" | "Board Member";
  avatar: string;
}

const initialMembers: Member[] = [
  { id: 1, name: "Jane Doe", email: "jane.doe@email.com", role: "Board Member", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d" },
  { id: 2, name: "John Doe", email: "john.doe@email.com", role: "Spouse", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704c" },
  { id: 3, name: "Jimmy Doe", email: "jimmy.doe@email.com", role: "Child", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704a" },
];

type UserRole = 'HOA' | 'RESIDENT';

export default function HouseholdPage() {
  const [members, setMembers] = useState<Member[]>(initialMembers);
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [isEditMemberDialogOpen, setEditMemberDialogOpen] = useState(false);
  
  const [isAddMemberDialogOpen, setAddMemberDialogOpen] = useState(false);
  const [newMemberName, setNewMemberName] = useState("");
  const [newMemberEmail, setNewMemberEmail] = useState("");
  const [newMemberRole, setNewMemberRole] = useState<Member['role'] | ''>('');


  // Simulate user role. Change to 'RESIDENT' to see the homeowner view.
  const [userRole] = useState<UserRole>('HOA');
  
  const handleEditMemberClick = (member: Member) => {
    setSelectedMember(member);
    setEditMemberDialogOpen(true);
  };
  
  const handlePromoteMember = () => {
    if (!selectedMember || userRole !== 'HOA') return;
    
    setMembers(members.map(m => 
      m.id === selectedMember.id ? { ...m, role: 'Board Member' } : m
    ));
    setEditMemberDialogOpen(false);
    setSelectedMember(null);
  }

  const handleAddMember = () => {
    if (!newMemberName.trim() || !newMemberEmail.trim() || !newMemberRole) return;

    const newMember: Member = {
      id: members.length + 1,
      name: newMemberName,
      email: newMemberEmail,
      role: newMemberRole as Member['role'],
      avatar: `https://i.pravatar.cc/150?u=${new Date().getTime()}`, // unique avatar
    };

    setMembers([...members, newMember]);
    setNewMemberName("");
    setNewMemberEmail("");
    setNewMemberRole("");
    setAddMemberDialogOpen(false);
  };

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
              <h2 className="text-xl font-bold font-headline">Household Members / Tenants</h2>
              <Dialog open={isAddMemberDialogOpen} onOpenChange={setAddMemberDialogOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <UserPlus className="mr-2 h-4 w-4" />
                    Add Member
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Add a New Household Member</DialogTitle>
                    <DialogDescription>Invite a family member or resident to your household by email.</DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="new-member-name">Display Name</Label>
                        <Input 
                            id="new-member-name"
                            value={newMemberName}
                            onChange={(e) => setNewMemberName(e.target.value)}
                            placeholder="e.g. John"
                        />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="new-member-email">Email Address</Label>
                        <Input 
                            id="new-member-email"
                            type="email"
                            value={newMemberEmail}
                            onChange={(e) => setNewMemberEmail(e.target.value)}
                            placeholder="e.g. john.doe@email.com"
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="new-member-role">Role</Label>
                        <Select onValueChange={(value) => setNewMemberRole(value as Member['role'])} value={newMemberRole}>
                            <SelectTrigger id="new-member-role">
                                <SelectValue placeholder="Select a role" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Spouse">Spouse</SelectItem>
                                <SelectItem value="Child">Child</SelectItem>
                                <SelectItem value="Homeowner">Homeowner</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                  </div>
                  <DialogFooter>
                    <DialogClose asChild>
                        <Button variant="secondary">Cancel</Button>
                    </DialogClose>
                    <Button onClick={handleAddMember} disabled={!newMemberName || !newMemberEmail || !newMemberRole}>Add Member</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {members.map((member) => (
                <Card key={member.id} className="transition-shadow hover:shadow-lg">
                   <CardContent className="p-6 flex flex-col items-center text-center relative">
                     {userRole === 'HOA' && (
                        <Button variant="ghost" size="icon" className="absolute top-2 right-2" onClick={() => handleEditMemberClick(member)}>
                            <Edit className="h-4 w-4" />
                        </Button>
                     )}
                    <Avatar className="h-24 w-24 mb-4 border-4 border-primary/20">
                      <AvatarImage src={member.avatar} alt={member.name} />
                      <AvatarFallback>{member.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
                    </Avatar>
                    <h3 className="text-lg font-semibold font-headline">{member.name}</h3>
                    <p className="text-muted-foreground mb-4 flex items-center gap-2">
                       {member.role === "Board Member" && <Shield className="h-4 w-4 text-primary" />}
                       {member.role}
                    </p>
                    <Button variant="secondary" className="w-full">View Profile</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </main>
      
      {selectedMember && (
         <Dialog open={isEditMemberDialogOpen} onOpenChange={setEditMemberDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit Member: {selectedMember.name}</DialogTitle>
            </DialogHeader>
            <div className="py-4 text-center">
              <p className="text-muted-foreground mb-4">What would you like to do with this member?</p>
              <Button onClick={handlePromoteMember} disabled={selectedMember.role === 'Board Member'}>
                <Shield className="mr-2"/>
                Promote to Board Member
              </Button>
            </div>
             <DialogFooter>
                <DialogClose asChild>
                    <Button variant="secondary" onClick={() => setSelectedMember(null)}>Close</Button>
                </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
