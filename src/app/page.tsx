import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-1 items-center justify-center px-6 py-24">
      <section className="mx-auto flex w-full max-w-3xl flex-col items-start gap-8">
        <div className="space-y-4">
          <p className="text-muted-foreground text-sm font-medium">
            Portfolio foundation
          </p>
          <h1 className="max-w-2xl text-4xl font-semibold tracking-normal text-balance sm:text-5xl">
            {siteConfig.name}
          </h1>
          <p className="text-muted-foreground max-w-xl text-lg leading-8">
            A clean Next.js App Router foundation is ready. The full portfolio
            experience can be built on top of this structure.
          </p>
        </div>

        <Button disabled>Coming soon</Button>
      </section>
    </main>
  );
}
