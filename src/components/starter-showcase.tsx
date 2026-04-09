"use client";

import { BellRing, Info, LayoutPanelTop, Sparkles } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarImage,
} from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

type StarterShowcaseProps = {
  badge: string;
  title: string;
  description: string;
  menuTriggerLabel: string;
  dialogTriggerLabel: string;
  sheetTriggerLabel: string;
};

export function StarterShowcase({
  badge,
  title,
  description,
  menuTriggerLabel,
  dialogTriggerLabel,
  sheetTriggerLabel,
}: Readonly<StarterShowcaseProps>) {
  return (
    <section className="grid gap-4 lg:grid-cols-[1.15fr_1fr]">
      <Card className="border border-border/70 bg-card/90">
        <CardHeader>
          <Badge variant="outline" className="w-fit">
            {badge}
          </Badge>
          <CardTitle>{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Alert>
            <Sparkles className="size-4" />
            <AlertTitle>Ready to extend</AlertTitle>
            <AlertDescription>
              This boilerplate now includes generated shadcn components in your
              `src/components/ui` directory.
            </AlertDescription>
          </Alert>

          <Tabs defaultValue="components" className="w-full">
            <TabsList className="w-full justify-start">
              <TabsTrigger value="components">Components</TabsTrigger>
              <TabsTrigger value="layout">Layout</TabsTrigger>
              <TabsTrigger value="profile">Profile</TabsTrigger>
            </TabsList>
            <TabsContent value="components" className="pt-2">
              <p className="text-sm text-muted-foreground">
                Start with `Card`, `Dialog`, `Sheet`, `DropdownMenu`, `Tabs`,
                `Avatar`, `Tooltip`, and `Alert`.
              </p>
            </TabsContent>
            <TabsContent value="layout" className="pt-2">
              <p className="text-sm text-muted-foreground">
                Use Sheet + Dropdown Menu for mobile-friendly navigation and
                compact action menus.
              </p>
            </TabsContent>
            <TabsContent value="profile" className="pt-2">
              <AvatarGroup>
                <Avatar>
                  <AvatarImage src="https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=80&h=80&fit=crop" />
                  <AvatarFallback>AL</AvatarFallback>
                </Avatar>
                <Avatar>
                  <AvatarImage src="https://images.unsplash.com/photo-1544725176-7c40e5a2c9f9?w=80&h=80&fit=crop" />
                  <AvatarFallback>ST</AvatarFallback>
                </Avatar>
                <Avatar>
                  <AvatarFallback>+3</AvatarFallback>
                </Avatar>
              </AvatarGroup>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <Card className="border border-border/70 bg-card/90">
        <CardHeader>
          <CardTitle>Interactive patterns</CardTitle>
          <CardDescription>
            Quick examples for menus, modals, side panels, tooltips and loading
            states.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger
                render={<Button variant="outline" size="sm" />}
              >
                {menuTriggerLabel}
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="min-w-56">
                <DropdownMenuGroup>
                  <DropdownMenuLabel>Starter actions</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <LayoutPanelTop className="size-4" />
                    Add section
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <BellRing className="size-4" />
                    Configure notifications
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>

            <Dialog>
              <DialogTrigger render={<Button variant="outline" size="sm" />}>
                {dialogTriggerLabel}
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Dialog example</DialogTitle>
                  <DialogDescription>
                    Use this pattern for confirmations and focused workflows.
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter showCloseButton>
                  <Button>Save changes</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>

            <Sheet>
              <SheetTrigger
                render={<Button size="sm">{sheetTriggerLabel}</Button>}
              />
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Sheet example</SheetTitle>
                  <SheetDescription>
                    Great for mobile navigation and contextual side panels.
                  </SheetDescription>
                </SheetHeader>
              </SheetContent>
            </Sheet>

            <Tooltip>
              <TooltipTrigger
                render={<Button size="icon-sm" variant="ghost" />}
              >
                <Info className="size-4" />
              </TooltipTrigger>
              <TooltipContent>Tooltip from shadcn component set</TooltipContent>
            </Tooltip>
          </div>

          <div className="space-y-2">
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
          </div>
        </CardContent>
        <CardFooter>
          <p className="text-xs text-muted-foreground">
            Generated components are ready under `src/components/ui`.
          </p>
        </CardFooter>
      </Card>
    </section>
  );
}
