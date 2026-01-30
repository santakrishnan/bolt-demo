"use client";

import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@santakrishnan/bolt-design";
import Link from "next/link";
import { HeroBanner } from "@/components/blocks/hero-banner";

export default function Home() {
  return (
    <div className="flex flex-col gap-8 p-4 pt-10">
      {/* Hero Banner from Local Registry */}
      <HeroBanner
        backgroundImage="/placeholder.svg"
        description="Demo application showcasing Bolt Design System integration with Next.js 16, React 19, TypeScript, Tailwind CSS v4, and shadcn/ui. Explore components via npm package and registry installation."
        primaryAction={{
          label: "View Login Demo",
          href: "/login",
        }}
        secondaryAction={{
          label: "View Dashboard",
          href: "/dashboard",
        }}
        title="Bolt Design Demo"
      />

      {/* Features Section */}
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Modern Stack</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground text-sm">
              Built with the latest technologies: Next.js 16, React 19,
              TypeScript, and Tailwind CSS v4.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Accessible</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground text-sm">
              All components follow accessibility best practices with proper
              ARIA attributes and keyboard navigation.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Customizable</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground text-sm">
              Theme system with multiple variants, dark mode support, and design
              tokens for easy customization.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Demo Pages */}
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Login Form</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-muted-foreground text-sm">
              A complete authentication form with email/password fields, social
              login options, and responsive design.
            </p>
            <Link href="/login">
              <Button className="w-full" variant="outline">
                View Demo
              </Button>
            </Link>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Dashboard</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-muted-foreground text-sm">
              A full-featured dashboard with sidebar navigation, data tables,
              and statistics cards.
            </p>
            <Link href="/dashboard">
              <Button className="w-full" variant="outline">
                View Demo
              </Button>
            </Link>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Vehicle Selector</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-muted-foreground text-sm">
              Interactive vehicle type selector installed from the Bolt Design
              registry.
            </p>
            <Link href="/vehicle-demo">
              <Button className="w-full" variant="outline">
                View Demo
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Footer CTA */}
      <div className="mt-10 flex flex-col items-center gap-4 rounded-lg border bg-muted/50 p-8 text-center">
        <h2 className="font-bold text-2xl">
          Ready to build something amazing?
        </h2>
        <p className="max-w-xl text-muted-foreground">
          Start using Bolt Design components in your project today. Open source
          and free to use.
        </p>
        <div className="flex gap-3">
          <a
            href="https://github.com/santakrishnan/bolt-design-system"
            rel="noopener noreferrer"
            target="_blank"
          >
            <Button size="lg">View on GitHub</Button>
          </a>
          <a
            href="https://www.npmjs.com/package/@santakrishnan/bolt-design"
            rel="noopener noreferrer"
            target="_blank"
          >
            <Button size="lg" variant="outline">
              npm Package
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
}
