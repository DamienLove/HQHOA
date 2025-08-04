
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Building, Home, KeyRound, ArrowLeft } from "lucide-react";
import Link from "next/link";

const accountTypes = [
  {
    icon: Building,
    title: "HOA Administrator",
    description: "For board members and property managers who oversee the entire community.",
    href: "/create-account/hoa",
  },
  {
    icon: Home,
    title: "Homeowner / Household",
    description: "For property owners who are members of the HOA.",
    href: "/create-account/resident",
  },
];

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


export default function CreateAccountPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="w-full max-w-lg">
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
              Choose Your Account Type
            </CardTitle>
            <CardDescription>
              Select the option that best describes your role in the community.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {accountTypes.map((type) => (
              <Card
                key={type.title}
                className="transition-shadow hover:shadow-lg"
              >
                <CardHeader className="flex flex-row items-center gap-4">
                  <div className="p-3 rounded-lg bg-primary/10 text-primary">
                    <type.icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-lg">{type.title}</CardTitle>
                    <CardDescription>{type.description}</CardDescription>
                  </div>
                   <Button asChild>
                      <Link href={type.href}>Select</Link>
                   </Button>
                </CardHeader>
              </Card>
            ))}

             <div className="pt-4 text-center">
                <Button variant="ghost" asChild>
                  <Link href="/">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Sign In
                  </Link>
                </Button>
            </div>
          </CardContent>
        </Card>
      </div>
       <footer className="mt-8 text-sm text-muted-foreground">
        © {new Date().getFullYear()} Head HOA. All Rights Reserved.
      </footer>
    </main>
  );
}
