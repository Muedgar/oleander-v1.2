import { ScrollResetLink } from "@/components/layout/scroll-reset-link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col items-center justify-center gap-6 px-6 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
        Page not found
      </p>
      <h1 className="text-4xl font-semibold tracking-tight">
        This page does not exist.
      </h1>
      <Button asChild>
        <ScrollResetLink href="/">Return home</ScrollResetLink>
      </Button>
    </main>
  );
}
