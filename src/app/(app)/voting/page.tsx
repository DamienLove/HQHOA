
'use client';

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PlusCircle, FileText } from "lucide-react";

const polls = [
  {
    id: 1,
    title: "Election for 2025 Board of Directors",
    status: "Active",
    endDate: "2024-07-30",
    description: "Cast your vote for the new board members for the upcoming year.",
  },
  {
    id: 2,
    title: "Approval for New Playground Equipment",
    status: "Active",
    endDate: "2024-08-15",
    description: "Vote on the proposal to purchase and install new equipment for the community playground.",
  },
  {
    id: 3,
    title: "Amendment to Pet Policy Bylaw",
    status: "Closed",
    endDate: "2024-06-01",
    description: "The vote to amend the bylaw regarding pet leash rules has concluded.",
  },
   {
    id: 4,
    title: "Community Landscaping Contractor Vote",
    status: "Closed",
    endDate: "2024-05-20",
    description: "Selection of the landscaping contractor for the 2024-2025 season.",
  },
];

const statusStyles = {
    Active: "bg-green-500 hover:bg-green-600",
    Closed: "bg-muted-foreground",
}

type UserRole = 'HOA' | 'RESIDENT';

export default function VotingPage() {
  // Simulate user role. In a real app, you'd get this from an auth hook.
  const [userRole] = useState<UserRole>('RESIDENT');

  return (
    <div className="flex flex-col h-full">
      <header className="flex items-center justify-between p-4 border-b">
        <div>
            <h1 className="text-2xl font-bold font-headline">Voting & Ballots</h1>
            <p className="text-muted-foreground">Participate in community decisions and view past results.</p>
        </div>
        {userRole === 'HOA' && (
          <Button>
            <PlusCircle className="mr-2" />
            New Ballot
          </Button>
        )}
      </header>
      <main className="flex-1 overflow-y-auto p-4 md:p-6">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {polls.map((poll) => (
            <Card key={poll.id} className="flex flex-col justify-between transition-shadow hover:shadow-lg">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{poll.title}</CardTitle>
                  <Badge className={`${statusStyles[poll.status as keyof typeof statusStyles]} text-white`}>{poll.status}</Badge>
                </div>
                <CardDescription className="pt-2">{poll.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                 <div className="text-sm text-muted-foreground">
                    Voting closes: {new Date(poll.endDate).toLocaleDateString()}
                 </div>
                <Button variant="outline" className="w-full mt-4" disabled={poll.status === 'Closed'}>
                  <FileText className="mr-2 h-4 w-4" />
                  {poll.status === 'Active' ? 'View Ballot' : 'View Results'}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
