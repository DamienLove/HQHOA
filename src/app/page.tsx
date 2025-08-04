
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Building, Home, LogIn } from "lucide-react";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-muted/40 p-4">
       <div className="w-full max-w-md text-center mb-8">
         <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 rounded-lg bg-primary/20 text-primary">
              <Home className="h-8 w-8" />
            </div>
            <h1 className="text-4xl font-bold font-headline">HOAS Connect</h1>
          </div>
          <p className="text-muted-foreground">Your all-in-one portal for community management.</p>
       </div>
      <div className="grid w-full max-w-4xl grid-cols-1 gap-8 md:grid-cols-2">
        <Card className="transform transition-transform hover:scale-105 hover:shadow-xl">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Home className="h-8 w-8" />
            </div>
            <CardTitle className="text-2xl font-headline">Resident Login</CardTitle>
            <CardDescription>Access your personal dashboard, pay dues, and connect with neighbors.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full" size="lg">
              <LogIn className="mr-2 h-5 w-5" />
              Sign in as a Resident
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
            <Button className="w-full" variant="accent" size="lg">
               <LogIn className="mr-2 h-5 w-5" />
              Sign in as HOA Admin
            </Button>
          </CardContent>
        </Card>
      </div>
       <footer className="mt-8 text-sm text-muted-foreground">
        © {new Date().getFullYear()} HOAS Connect. All Rights Reserved.
      </footer>
    </main>
  );
}
