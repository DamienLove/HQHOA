
'use client';

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Building, Users, Home, Mail, Phone, UserPlus } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger, DialogClose } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";


interface Household {
    id: number;
    address: string;
    lot: string;
    primaryContact: string;
    members: number;
}

const initialHouseholds: Household[] = [
  { id: 1, address: "123 Main Street", lot: "A-42", primaryContact: "Jane Doe", members: 3 },
  { id: 2, address: "125 Main Street", lot: "A-43", primaryContact: "John Smith", members: 2 },
  { id: 3, address: "127 Main Street", lot: "A-44", primaryContact: "Emily White", members: 4 },
  { id: 4, address: "201 Oak Avenue", lot: "B-12", primaryContact: "Michael Brown", members: 1 },
  { id: 5, address: "203 Oak Avenue", lot: "B-13", primaryContact: "Jessica Davis", members: 5 },
];

export default function HoaProfilePage() {
    const [households, setHouseholds] = useState<Household[]>(initialHouseholds);
    const [isInviteDialogOpen, setInviteDialogOpen] = useState(false);
    const [newHouseholdAddress, setNewHouseholdAddress] = useState("");
    const [newHouseholdLot, setNewHouseholdLot] = useState("");
    const [newHouseholdContactName, setNewHouseholdContactName] = useState("");
    const [newHouseholdContactEmail, setNewHouseholdContactEmail] = useState("");


    const handleInviteHousehold = () => {
        if (!newHouseholdAddress.trim() || !newHouseholdLot.trim() || !newHouseholdContactName.trim() || !newHouseholdContactEmail.trim()) {
            return;
        }

        const newHousehold: Household = {
            id: households.length + 1,
            address: newHouseholdAddress,
            lot: newHouseholdLot,
            primaryContact: newHouseholdContactName,
            members: 1, // Starts with one member
        };

        setHouseholds([newHousehold, ...households]);
        setNewHouseholdAddress("");
        setNewHouseholdLot("");
        setNewHouseholdContactName("");
        setNewHouseholdContactEmail("");
        setInviteDialogOpen(false);
    }

  return (
    <div className="flex flex-col h-full">
      <header className="flex items-center justify-between p-4 border-b">
        <div>
            <h1 className="text-2xl font-bold font-headline">HOA Master Profile</h1>
            <p className="text-muted-foreground">Manage the entire community and connected households.</p>
        </div>
        <Dialog open={isInviteDialogOpen} onOpenChange={setInviteDialogOpen}>
            <DialogTrigger asChild>
                <Button>
                    <UserPlus className="mr-2"/>
                    Invite Household
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Invite a New Household</DialogTitle>
                    <DialogDescription>
                        Send an invitation to a new resident to join the community portal.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="space-y-2">
                        <Label htmlFor="address">Street Address</Label>
                        <Input id="address" value={newHouseholdAddress} onChange={(e) => setNewHouseholdAddress(e.target.value)} placeholder="e.g. 123 Oak Lane" />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="lot">Lot Number</Label>
                        <Input id="lot" value={newHouseholdLot} onChange={(e) => setNewHouseholdLot(e.target.value)} placeholder="e.g. C-14" />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="contactName">Primary Contact Name</Label>
                        <Input id="contactName" value={newHouseholdContactName} onChange={(e) => setNewHouseholdContactName(e.target.value)} placeholder="e.g. Sarah Jones" />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="contactEmail">Primary Contact Email</Label>
                        <Input id="contactEmail" type="email" value={newHouseholdContactEmail} onChange={(e) => setNewHouseholdContactEmail(e.target.value)} placeholder="e.g. sarah.j@email.com" />
                    </div>
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button variant="secondary">Cancel</Button>
                    </DialogClose>
                    <Button onClick={handleInviteHousehold}>Send Invite</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
      </header>
      <main className="flex-1 overflow-y-auto p-4 md:p-6 space-y-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building className="h-6 w-6 text-primary" />
              <span>Sunnyvale Meadows HOA</span>
            </CardTitle>
            <CardDescription>Master profile for the entire Homeowners Association.</CardDescription>
          </CardHeader>
          <CardContent className="grid md:grid-cols-3 gap-4 text-sm">
             <div>
                <p className="text-muted-foreground flex items-center gap-1"><Home className="h-4 w-4" /> Community Address</p>
                <p className="font-semibold">100 Community Drive, Anytown, USA</p>
              </div>
              <div>
                <p className="text-muted-foreground flex items-center gap-1"><Mail className="h-4 w-4" /> Management Email</p>
                <p className="font-semibold">mgmt@sunnyvalemeadows.com</p>
              </div>
              <div>
                <p className="text-muted-foreground flex items-center gap-1"><Phone className="h-4 w-4" /> Emergency Contact</p>
                <p className="font-semibold">(555) 123-4567</p>
              </div>
          </CardContent>
        </Card>

        <div>
            <h2 className="text-xl font-bold font-headline mb-4">Connected Households ({households.length})</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {households.map((household) => (
                <Card key={household.id} className="transition-shadow hover:shadow-lg">
                  <CardHeader>
                      <CardTitle className="text-lg">{household.address}</CardTitle>
                      <CardDescription>Lot #{household.lot}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="text-sm">
                        <p className="text-muted-foreground">Primary Contact</p>
                        <p className="font-semibold">{household.primaryContact}</p>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2 text-muted-foreground">
                            <Users className="h-4 w-4" />
                            <span>{household.members} Members</span>
                        </div>
                        <Button variant="outline" size="sm">View Household</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
      </main>
    </div>
  );
}
