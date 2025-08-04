
'use client';

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ClipboardCheck, PlusCircle, Lightbulb } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger, DialogClose } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface Project {
  id: number;
  title: string;
  status: "In Progress" | "Completed" | "Planning";
  progress: number;
  budget: number;
  spent: number;
  description: string;
}

const initialProjects: Project[] = [
  {
    id: 1,
    title: "Clubhouse Renovation",
    status: "In Progress",
    progress: 65,
    budget: 50000,
    spent: 32500,
    description: "Complete overhaul of the main clubhouse interior and facilities.",
  },
  {
    id: 2,
    title: "Pool Resurfacing",
    status: "Completed",
    progress: 100,
    budget: 25000,
    spent: 24500,
    description: "Resurfacing the community pool and replacing the pump system.",
  },
  {
    id: 3,
    title: "Security Camera Installation",
    status: "Planning",
    progress: 10,
    budget: 15000,
    spent: 1500,
    description: "Installation of new high-definition security cameras at all entrances.",
  },
    {
    id: 4,
    title: "Community Garden Expansion",
    status: "In Progress",
    progress: 40,
    budget: 8000,
    spent: 3200,
    description: "Adding 10 new plots and an automated irrigation system to the garden.",
  },
];

const statusColors = {
  "In Progress": "bg-blue-500",
  "Completed": "bg-green-500",
  "Planning": "bg-yellow-500",
};

type UserRole = 'HOA' | 'RESIDENT';

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [isDialogOpen, setDialogOpen] = useState(false);
  
  const [newProjectTitle, setNewProjectTitle] = useState("");
  const [newProjectDescription, setNewProjectDescription] = useState("");
  const [newProjectBudget, setNewProjectBudget] = useState("");

  // Simulate user role. Change to 'RESIDENT' to see the homeowner view.
  const [userRole] = useState<UserRole>('HOA');

  const handleCreateProject = () => {
    if (!newProjectTitle.trim() || !newProjectDescription.trim() || userRole !== 'HOA') return;

    const newProject: Project = {
        id: projects.length + 1,
        title: newProjectTitle,
        description: newProjectDescription,
        budget: Number(newProjectBudget) || 0,
        spent: 0,
        progress: 0,
        status: "Planning",
    };

    setProjects([newProject, ...projects]);
    setNewProjectTitle("");
    setNewProjectDescription("");
    setNewProjectBudget("");
    setDialogOpen(false);
  }
  
  const handleSuggestProject = () => {
     if (!newProjectTitle.trim() || !newProjectDescription.trim() || userRole !== 'RESIDENT') return;
     // In a real app, this would likely send a notification or create a suggestion entry
     console.log("Project Suggestion:", { title: newProjectTitle, description: newProjectDescription });
     alert("Thank you for your suggestion! It has been sent to the HOA board for review.");
     setNewProjectTitle("");
     setNewProjectDescription("");
     setDialogOpen(false);
  }


  return (
    <div className="flex flex-col h-full">
      <header className="flex items-center justify-between p-4 border-b">
        <h1 className="text-2xl font-bold font-headline">Community Projects</h1>
        <Dialog open={isDialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              {userRole === 'HOA' ? (
                <>
                  <PlusCircle className="mr-2" /> New Project
                </>
              ) : (
                <>
                  <Lightbulb className="mr-2" /> Suggest New Project
                </>
              )}
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{userRole === 'HOA' ? 'Create New Project' : 'Suggest a New Project'}</DialogTitle>
              <DialogDescription>
                {userRole === 'HOA' 
                  ? 'Define the details of the new community project.' 
                  : 'Have an idea for a project? Share it with the HOA board.'}
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="proj-title">Title</Label>
                <Input 
                  id="proj-title"
                  value={newProjectTitle}
                  onChange={(e) => setNewProjectTitle(e.target.value)}
                  placeholder="e.g. Playground Upgrade"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="proj-desc">Description</Label>
                <Textarea 
                  id="proj-desc"
                  value={newProjectDescription}
                  onChange={(e) => setNewProjectDescription(e.target.value)}
                  placeholder="Describe the project or your suggestion."
                  rows={4}
                />
              </div>
              {userRole === 'HOA' && (
                <div className="space-y-2">
                  <Label htmlFor="proj-budget">Budget ($)</Label>
                  <Input 
                    id="proj-budget"
                    type="number"
                    value={newProjectBudget}
                    onChange={(e) => setNewProjectBudget(e.target.value)}
                    placeholder="e.g. 15000"
                  />
                </div>
              )}
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="secondary">Cancel</Button>
              </DialogClose>
              <Button onClick={userRole === 'HOA' ? handleCreateProject : handleSuggestProject}>
                 {userRole === 'HOA' ? 'Create Project' : 'Submit Suggestion'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </header>
      <main className="flex-1 overflow-y-auto p-4 md:p-6">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Card key={project.id} className="flex flex-col justify-between transition-shadow hover:shadow-lg">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{project.title}</CardTitle>
                   <Badge className={`${statusColors[project.status as keyof typeof statusColors]} text-white`}>{project.status}</Badge>
                </div>
                <CardDescription className="pt-2">{project.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                     <span className="text-sm text-muted-foreground">Progress</span>
                     <span className="text-sm font-semibold">{project.progress}%</span>
                  </div>
                  <Progress value={project.progress} className="h-2" />
                </div>
                 <div>
                  <div className="flex justify-between items-center text-sm">
                     <span className="text-muted-foreground">Budget</span>
                     <span className="font-semibold">${project.spent.toLocaleString()} / ${project.budget.toLocaleString()}</span>
                  </div>
                </div>
                <Button variant="outline" className="w-full mt-4">
                  <ClipboardCheck className="mr-2 h-4 w-4" />
                  View Details
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
