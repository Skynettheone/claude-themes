import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

/** shadcn's button classes for static markup, conflict-resolved by cn as <Button> does. */
export const buttonClass = (options?: Parameters<typeof buttonVariants>[0]) =>
  cn(buttonVariants(options));
