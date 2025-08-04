
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Building, LogIn } from "lucide-react";

const Logo = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-8 w-8"
  >
    <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </svg>
);

const ResidentIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-8 w-8"
  >
    <path d="M5.5 9.5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2z" />
    <path d="M9 16v-5a3 3 0 0 1 6 0v5" />
    <path d="m12 13-1-1" />
    <path d="m12 13 1-1" />
  </svg>
);


export default function LoginPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
       <div className="w-full max-w-md text-center mb-8">
         <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 rounded-lg bg-primary/20 text-primary">
              <Logo />
            </div>
            <h1 className="text-4xl font-bold font-headline tracking-tighter">HOAme</h1>
          </div>
          <p className="text-muted-foreground">Your all-in-one portal for community management.</p>
       </div>
      <div className="grid w-full max-w-4xl grid-cols-1 gap-8 md:grid-cols-2">
        <Card className="transform transition-transform hover:scale-105 hover:shadow-xl">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
              <ResidentIcon />
            </div>
            <CardTitle className="text-2xl font-headline">Resident Login</CardTitle>
            <CardDescription>Access your personal dashboard, pay dues, and connect with neighbors.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full" size="lg" asChild>
              <a href="/community-board">
                <LogIn className="mr-2 h-5 w-5" />
                Sign in as a Resident
              </a>
            </Button>
          </CardContent>
        </Card>
        <Card className="transform transition-transform hover:scale-105 hover:shadow-xl">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 text-accent">
               <Building className="h-8 w-8" />
            </div>
            <CardTitle className="text-2xl font-headline">HOA Login</CardTitle>
            <CardDescription>Manage community profiles, finances, documents, and communications.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full" variant="accent" size="lg" asChild>
              <a href="/hoa">
                <LogIn className="mr-2 h-5 w-5" />
                Sign in as HOA Admin
              </a>
            </Button>
          </CardContent>
        </Card>
      </div>
       <footer className="mt-8 text-sm text-muted-foreground">
        © {new Date().getFullYear()} HOAme. All Rights Reserved.
      </footer>
    </main>
  );
}
