
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ClipboardCheck, PlusCircle } from "lucide-react";

const projects = [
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


export default function ProjectsPage() {
  return (
    <div className="flex flex-col h-full">
      <header className="flex items-center justify-between p-4 border-b">
        <h1 className="text-2xl font-bold font-headline">Community Projects</h1>
        <Button>
          <PlusCircle className="mr-2" />
          New Project
        </Button>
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
