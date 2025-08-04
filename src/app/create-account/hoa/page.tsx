
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, UserPlus } from "lucide-react";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";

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
    <path d="M2 13.5V6.5C2 5.39543 2.89543 4.5 4 4.5H12" />
    <path d="M20 4.5H12" />
    <path d="M20 4.5V17.5C20 18.6046 19.1046 19.5 18 19.5H12" />
    <path d="M12 4.5V19.5" />
    <path d="M12 19.5H4C2.89543 19.5 2 18.6046 2 17.5V13.5" />
    <path d="M8 12H16" />
    <path d="M8 9H16" />
  </svg>
);

export default function CreateHoaAccountPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-2xl">
        <Card>
          <CardHeader className="text-center">
             <div className="flex items-center justify-center gap-3 mb-4">
              <div className="p-3 rounded-lg bg-primary/20 text-primary">
                <Logo />
              </div>
              <h1 className="text-4xl font-bold font-headline tracking-tighter">
                Head HOA
              </h1>
            </div>
            <CardTitle className="text-2xl font-headline">
              Create an Administrator Account
            </CardTitle>
            <CardDescription>
              Establish your HOA's presence and start managing your community.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input id="fullName" placeholder="Jane Doe" required />
                </div>
                 <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" placeholder="admin@example.com" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input id="password" type="password" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm Password</Label>
                  <Input id="confirmPassword" type="password" required />
                </div>
              </div>
              <Separator />
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="hoaName">HOA Name</Label>
                  <Input id="hoaName" placeholder="Sunnyvale Meadows HOA" required />
                </div>
                 <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="communityAddress">Community Address</Label>
                  <Input id="communityAddress" placeholder="100 Community Drive, Anytown, USA" required />
                </div>
               </div>

              <Button className="w-full" size="lg" asChild>
                <Link href="/hoa">
                  <UserPlus className="mr-2 h-5 w-5" />
                  Create Account
                </Link>
              </Button>
            </form>
          </CardContent>
           <CardFooter className="flex-col gap-4">
            <div className="pt-4 text-center">
                <Button variant="ghost" asChild>
                  <Link href="/create-account">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Account Types
                  </Link>
                </Button>
            </div>
          </CardFooter>
        </Card>
      </div>
       <footer className="mt-8 text-sm text-muted-foreground">
        © {new Date().getFullYear()} Head HOA. All Rights Reserved.
      </footer>
    </main>
  );
}
