'use client';

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FileText, Download, FileArchive, FileImage, Upload } from "lucide-react";

interface Document {
  id: number;
  title: string;
  type: string;
  size: string;
  icon: React.ElementType;
  date: string;
  url?: string;
}

// In a real application, this would come from your authentication context
type UserRole = 'HOA' | 'RESIDENT';

const initialDocuments: Document[] = [
  { id: 1, title: "Master Insurance Policy 2024", type: "PDF", size: "2.5 MB", icon: FileText, date: "2024-01-15" },
  { id: 2, title: "HOA Bylaws (Amended 2023)", type: "PDF", size: "1.2 MB", icon: FileText, date: "2023-08-20" },
  { id: 3, title: "Architectural Guidelines", type: "PDF", size: "800 KB", icon: FileText, date: "2023-05-10" },
  { id: 4, title: "Community Plat Map", type: "Image", size: "5.1 MB", icon: FileImage, date: "2022-11-01" },
  { id: 5, title: "Meeting Minutes Archive", type: "ZIP", size: "15.7 MB", icon: FileArchive, date: "2024-06-01" },
  { id: 6, title: "Reserve Study 2024", type: "PDF", size: "3.1 MB", icon: FileText, date: "2024-03-22" },
];

const getFileIcon = (fileType: string) => {
  if (fileType.startsWith('image/')) return FileImage;
  if (fileType === 'application/zip') return FileArchive;
  return FileText;
}

const getFileType = (fileType: string) => {
    if (fileType.startsWith('image/')) return 'Image';
    if (fileType === 'application/pdf') return 'PDF';
    if (fileType === 'application/zip') return 'ZIP';
    return 'Document';
}

const formatBytes = (bytes: number, decimals = 2) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
}


export default function DocumentsPage() {
  const [documents, setDocuments] = useState<Document[]>(initialDocuments);
  const [newDocumentFile, setNewDocumentFile] = useState<File | null>(null);
  const [newDocumentTitle, setNewDocumentTitle] = useState("");
  const [isUploadDialogOpen, setUploadDialogOpen] = useState(false);
  
  // Simulate the user's role. In a real app, you'd get this from an auth hook.
  const [userRole] = useState<UserRole>('HOA');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
        setNewDocumentFile(e.target.files[0]);
        if (!newDocumentTitle) {
            setNewDocumentTitle(e.target.files[0].name.replace(/\.[^/.]+$/, ""));
        }
    }
  }

  const handleUploadDocument = () => {
    if (!newDocumentFile || !newDocumentTitle.trim()) return;

    const newDoc: Document = {
      id: documents.length + 1,
      title: newDocumentTitle,
      type: getFileType(newDocumentFile.type),
      size: formatBytes(newDocumentFile.size),
      icon: getFileIcon(newDocumentFile.type),
      date: new Date().toISOString().split('T')[0],
      url: URL.createObjectURL(newDocumentFile),
    };

    setDocuments([newDoc, ...documents]);
    setNewDocumentFile(null);
    setNewDocumentTitle("");
    setUploadDialogOpen(false);
  }

  return (
    <div className="flex flex-col h-full">
      <header className="p-4 border-b flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-headline">HOA Documents</h1>
          <p className="text-muted-foreground">Access important community documents and insurance files.</p>
        </div>
        {userRole === 'HOA' && (
         <Dialog open={isUploadDialogOpen} onOpenChange={setUploadDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Upload className="mr-2" />
              Upload Document
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Upload New Document</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="doc-title">Document Title</Label>
                <Input 
                  id="doc-title" 
                  value={newDocumentTitle}
                  onChange={(e) => setNewDocumentTitle(e.target.value)}
                  placeholder="e.g. Annual Budget 2025" 
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="doc-file">File</Label>
                <Input 
                  id="doc-file" 
                  type="file" 
                  onChange={handleFileChange}
                />
              </div>
            </div>
            <DialogFooter>
                <DialogClose asChild>
                    <Button variant="secondary">Cancel</Button>
                </DialogClose>
                <Button onClick={handleUploadDocument} disabled={!newDocumentFile || !newDocumentTitle.trim()}>
                    <Upload className="mr-2" />
                    Upload
                </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        )}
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
                 <Button asChild className="w-full" variant="secondary">
                   <a href={doc.url} download={doc.title}>
                     <Download className="mr-2 h-4 w-4" />
                     Download
                   </a>
                 </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
