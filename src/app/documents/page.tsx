import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Download, FileArchive, FileImage } from "lucide-react";

const documents = [
  { id: 1, title: "Master Insurance Policy 2024", type: "PDF", size: "2.5 MB", icon: FileText, date: "2024-01-15" },
  { id: 2, title: "HOA Bylaws (Amended 2023)", type: "PDF", size: "1.2 MB", icon: FileText, date: "2023-08-20" },
  { id: 3, title: "Architectural Guidelines", type: "PDF", size: "800 KB", icon: FileText, date: "2023-05-10" },
  { id: 4, title: "Community Plat Map", type: "Image", size: "5.1 MB", icon: FileImage, date: "2022-11-01" },
  { id: 5, title: "Meeting Minutes Archive", type: "ZIP", size: "15.7 MB", icon: FileArchive, date: "2024-06-01" },
  { id: 6, title: "Reserve Study 2024", type: "PDF", size: "3.1 MB", icon: FileText, date: "2024-03-22" },
];

export default function DocumentsPage() {
  return (
    <div className="flex flex-col h-full">
      <header className="p-4 border-b">
        <h1 className="text-2xl font-bold font-headline">HOA Documents</h1>
        <p className="text-muted-foreground">Access important community documents and insurance files.</p>
      </header>
      <main className="flex-1 overflow-y-auto p-4 md:p-6">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {documents.map((doc) => (
            <Card key={doc.id} className="flex flex-col justify-between transition-shadow hover:shadow-lg">
              <CardHeader className="flex flex-row items-start gap-4 space-y-0">
                <div className="p-3 rounded-lg bg-primary/10 text-primary">
                  <doc.icon className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <CardTitle className="text-lg">{doc.title}</CardTitle>
                  <CardDescription>
                    {doc.type} · {doc.size} · {new Date(doc.date).toLocaleDateString()}
                  </CardDescription>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                 <Button className="w-full" variant="secondary">
                   <Download className="mr-2 h-4 w-4" />
                   Download
                 </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
