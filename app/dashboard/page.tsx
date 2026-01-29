"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@santakrishnan/bolt-design";
import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8 p-4 pt-10">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-2">
          <h1 className="font-bold text-3xl md:text-4xl">Dashboard Demo</h1>
          <p className="text-muted-foreground text-sm md:text-base">
            A simple dashboard layout showcasing Bolt Design components
          </p>
        </div>
        <Link href="/">
          <Button size="sm" variant="ghost">
            Back to Home
          </Button>
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="font-medium text-sm">Total Revenue</CardTitle>
            <svg
              className="h-4 w-4 text-muted-foreground"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <title>Revenue</title>
              <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
          </CardHeader>
          <CardContent>
            <div className="font-bold text-2xl">$45,231.89</div>
            <p className="text-muted-foreground text-xs">
              <Badge className="text-[10px]" variant="secondary">
                +20.1%
              </Badge>{" "}
              from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="font-medium text-sm">Active Users</CardTitle>
            <svg
              className="h-4 w-4 text-muted-foreground"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <title>Users</title>
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </CardHeader>
          <CardContent>
            <div className="font-bold text-2xl">+2,350</div>
            <p className="text-muted-foreground text-xs">
              <Badge className="text-[10px]" variant="secondary">
                +180.1%
              </Badge>{" "}
              from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="font-medium text-sm">Sales</CardTitle>
            <svg
              className="h-4 w-4 text-muted-foreground"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <title>Sales</title>
              <rect height="11" rx="2" ry="2" width="20" x="2" y="9" />
              <path d="M2 9l10-5 10 5" />
            </svg>
          </CardHeader>
          <CardContent>
            <div className="font-bold text-2xl">+12,234</div>
            <p className="text-muted-foreground text-xs">
              <Badge className="text-[10px]" variant="secondary">
                +19%
              </Badge>{" "}
              from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="font-medium text-sm">Active Now</CardTitle>
            <svg
              className="h-4 w-4 text-muted-foreground"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <title>Activity</title>
              <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
            </svg>
          </CardHeader>
          <CardContent>
            <div className="font-bold text-2xl">+573</div>
            <p className="text-muted-foreground text-xs">
              <Badge className="text-[10px]" variant="secondary">
                +201
              </Badge>{" "}
              since last hour
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Overview</CardTitle>
            <CardDescription>
              Monthly revenue overview for the current year
            </CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <div className="flex h-[300px] items-center justify-center rounded-lg border border-dashed">
              <p className="text-muted-foreground text-sm">
                Chart visualization area
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Recent Sales</CardTitle>
            <CardDescription>You made 265 sales this month</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {[
                {
                  name: "Olivia Martin",
                  email: "olivia.martin@email.com",
                  amount: "+$1,999.00",
                },
                {
                  name: "Jackson Lee",
                  email: "jackson.lee@email.com",
                  amount: "+$39.00",
                },
                {
                  name: "Isabella Nguyen",
                  email: "isabella.nguyen@email.com",
                  amount: "+$299.00",
                },
                {
                  name: "William Kim",
                  email: "will@email.com",
                  amount: "+$99.00",
                },
                {
                  name: "Sofia Davis",
                  email: "sofia.davis@email.com",
                  amount: "+$39.00",
                },
              ].map((sale) => (
                <div className="flex items-center" key={sale.email}>
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-muted">
                    <span className="font-medium text-sm">
                      {sale.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                  </div>
                  <div className="ml-4 space-y-1">
                    <p className="font-medium text-sm leading-none">
                      {sale.name}
                    </p>
                    <p className="text-muted-foreground text-sm">
                      {sale.email}
                    </p>
                  </div>
                  <div className="ml-auto font-medium">{sale.amount}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* FAQ Section using Tabs */}
      <Card>
        <CardHeader>
          <CardTitle>Frequently Asked Questions</CardTitle>
          <CardDescription>
            Common questions about the dashboard and features
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs className="w-full" defaultValue="item-1">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="item-1">Getting Started</TabsTrigger>
              <TabsTrigger value="item-2">Components</TabsTrigger>
              <TabsTrigger value="item-3">Themes</TabsTrigger>
              <TabsTrigger value="item-4">Production</TabsTrigger>
              <TabsTrigger value="item-5">Support</TabsTrigger>
            </TabsList>
            <TabsContent className="pt-4" value="item-1">
              <h3 className="mb-2 font-semibold">How do I get started?</h3>
              <p className="text-muted-foreground text-sm">
                Install the Bolt Design package using pnpm, npm, or yarn. Import
                components directly from the package and start building your
                application. All components are fully typed with TypeScript and
                support dark mode out of the box.
              </p>
            </TabsContent>
            <TabsContent className="pt-4" value="item-2">
              <h3 className="mb-2 font-semibold">
                What components are included?
              </h3>
              <p className="text-muted-foreground text-sm">
                The package includes pre-built components like Button, Card,
                Dialog, Dropdown Menu, Input, Label, Select, Tabs, Tooltip, and
                more. All components follow accessibility best practices and are
                built with Radix UI primitives.
              </p>
            </TabsContent>
            <TabsContent className="pt-4" value="item-3">
              <h3 className="mb-2 font-semibold">
                Can I customize the themes?
              </h3>
              <p className="text-muted-foreground text-sm">
                Absolutely! You can switch between 4 built-in themes (Default,
                Modern, Professional, Minimal) or customize the CSS variables to
                create your own theme. All colors use the modern oklch color
                space for better color accuracy and consistency.
              </p>
            </TabsContent>
            <TabsContent className="pt-4" value="item-4">
              <h3 className="mb-2 font-semibold">Is it production-ready?</h3>
              <p className="text-muted-foreground text-sm">
                Yes! All components are tested and optimized for production use.
                They follow best practices for performance, accessibility, and
                TypeScript support. The package is built with Next.js 16, React
                19, and Tailwind CSS v4.
              </p>
            </TabsContent>
            <TabsContent className="pt-4" value="item-5">
              <h3 className="mb-2 font-semibold">Where can I get help?</h3>
              <p className="text-muted-foreground text-sm">
                Check the documentation at localhost:3001/docs for detailed
                guides, component APIs, and examples. You can also open issues
                on GitHub or visit the npm package page for more information.
              </p>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Accordion Demo Section */}
      <Card>
        <CardHeader>
          <CardTitle>Accordion Component Demo</CardTitle>
          <CardDescription>
            Interactive accordion for collapsible content sections
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Accordion className="w-full" collapsible type="single">
            <AccordionItem value="item-1">
              <AccordionTrigger>What is Bolt Design?</AccordionTrigger>
              <AccordionContent>
                Bolt Design is a modern component library built with Next.js 16,
                React 19, TypeScript, and Tailwind CSS v4. It provides a
                comprehensive set of accessible, customizable UI components
                based on Radix UI primitives.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>How does theming work?</AccordionTrigger>
              <AccordionContent>
                The theming system uses CSS custom properties with the modern
                oklch color space. You can choose from 4 pre-built themes
                (Default, Modern, Professional, Minimal) or create your own by
                modifying the CSS variables. All themes support both light and
                dark modes automatically.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>
                What components are available?
              </AccordionTrigger>
              <AccordionContent>
                The library includes Accordion, Alert, Avatar, Badge, Button,
                Card, Checkbox, Dialog, Dropdown Menu, Form, Input, Label,
                Select, Separator, Tabs, Tooltip, and many more. All components
                are fully typed with TypeScript and follow accessibility best
                practices.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger>Is it accessible?</AccordionTrigger>
              <AccordionContent>
                Yes! All components are built on Radix UI primitives which
                provide excellent accessibility out of the box. They include
                proper ARIA attributes, keyboard navigation, focus management,
                and screen reader support. The components follow WAI-ARIA design
                patterns.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-5">
              <AccordionTrigger>Can I use it in production?</AccordionTrigger>
              <AccordionContent>
                Absolutely! The components are production-ready, thoroughly
                tested, and optimized for performance. They're used in
                real-world applications and follow industry best practices for
                React development, TypeScript usage, and web accessibility.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
      </Card>
    </div>
  );
}
