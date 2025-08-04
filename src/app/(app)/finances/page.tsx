"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { CartesianGrid, XAxis, YAxis, BarChart, Bar } from "recharts";
import { DollarSign, Landmark, Receipt, TrendingUp } from "lucide-react";

const payments = [
  { id: "INV-001", date: "2024-06-01", amount: 150.00, status: "Paid" },
  { id: "INV-002", date: "2024-05-01", amount: 150.00, status: "Paid" },
  { id: "INV-003", date: "2024-04-01", amount: 150.00, status: "Paid" },
  { id: "INV-004", date: "2024-03-01", amount: 150.00, status: "Paid" },
];

const hoaSpending = [
  { id: 1, date: "2024-06-15", payee: "GreenScape Landscaping", category: "Groundskeeping", amount: 2500.00 },
  { id: 2, date: "2024-06-10", payee: "AquaClear Pools", category: "Pool Maintenance", amount: 800.00 },
  { id: 3, date: "2024-06-05", payee: "City Water & Power", category: "Utilities", amount: 1250.75 },
  { id: 4, date: "2024-05-20", payee: "Allied Insurance", category: "Insurance", amount: 5500.00 },
];

const reservesData = [
  { year: "2020", amount: 120000 },
  { year: "2021", amount: 135000 },
  { year: "2022", amount: 152000 },
  { year: "2023", amount: 175000 },
  { year: "2024", amount: 198000 },
];

const chartConfig = {
  amount: { label: "Amount", color: "hsl(var(--primary))" },
};

export default function FinancesPage() {
  return (
    <div className="flex flex-col h-full">
      <header className="p-4 border-b">
        <h1 className="text-2xl font-bold font-headline">HOA Finances</h1>
        <p className="text-muted-foreground">Manage your payments and view community financial health.</p>
      </header>
      <main className="flex-1 overflow-y-auto p-4 md:p-6">
        <Tabs defaultValue="payments">
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="payments"><Receipt className="mr-2 h-4 w-4" />My Payments</TabsTrigger>
            <TabsTrigger value="reserves"><Landmark className="mr-2 h-4 w-4" />HOA Reserves</TabsTrigger>
            <TabsTrigger value="spending"><DollarSign className="mr-2 h-4 w-4" />HOA Spending</TabsTrigger>
          </TabsList>
          
          <TabsContent value="payments">
            <Card>
              <CardHeader>
                <CardTitle>My Payments</CardTitle>
                <CardDescription>View your HOA payment history. Your next payment is due on July 1, 2024.</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Invoice</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {payments.map(p => (
                      <TableRow key={p.id}>
                        <TableCell className="font-medium">{p.id}</TableCell>
                        <TableCell>{p.date}</TableCell>
                        <TableCell>${p.amount.toFixed(2)}</TableCell>
                        <TableCell><Badge variant={p.status === "Paid" ? "default" : "destructive" } className="bg-green-500 hover:bg-green-600 text-white">{p.status}</Badge></TableCell>
                        <TableCell className="text-right">
                          <Button variant="outline" size="sm">View Invoice</Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                <div className="mt-6 text-right">
                    <Button><DollarSign className="mr-2 h-4 w-4"/>Make a Payment</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reserves">
            <div className="grid gap-6 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Total Reserves</CardTitle>
                        <CardDescription>Current total funds held in reserve for major projects and emergencies.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="text-5xl font-bold font-headline text-primary">$198,000.00</div>
                        <div className="flex items-center text-green-600 mt-2">
                           <TrendingUp className="h-4 w-4 mr-1"/>
                           <span>13.1% increase from last year</span>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Reserve Growth</CardTitle>
                        <CardDescription>Reserves balance over the last 5 years.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ChartContainer config={chartConfig} className="h-[200px] w-full">
                            <BarChart accessibilityLayer data={reservesData}>
                                <CartesianGrid vertical={false} />
                                <XAxis dataKey="year" tickLine={false} tickMargin={10} axisLine={false} />
                                <YAxis tickLine={false} tickMargin={10} axisLine={false} tickFormatter={(value) => `$${value / 1000}k`} />
                                <ChartTooltip content={<ChartTooltipContent />} />
                                <Bar dataKey="amount" fill="var(--color-amount)" radius={4} />
                            </BarChart>
                        </ChartContainer>
                    </CardContent>
                </Card>
            </div>
          </TabsContent>

          <TabsContent value="spending">
            <Card>
              <CardHeader>
                <CardTitle>HOA Payments</CardTitle>
                <CardDescription>Recent payments made by the HOA for services and maintenance.</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Payee</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead className="text-right">Amount</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {hoaSpending.map(p => (
                      <TableRow key={p.id}>
                        <TableCell>{p.date}</TableCell>
                        <TableCell className="font-medium">{p.payee}</TableCell>
                        <TableCell><Badge variant="secondary">{p.category}</Badge></TableCell>
                        <TableCell className="text-right">${p.amount.toFixed(2)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
