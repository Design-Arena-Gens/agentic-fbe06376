import { NewsExporter } from "@/components/news-exporter";

export default function Home() {
  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-gradient-to-br from-zinc-100 via-white to-blue-50 px-6 py-16 font-sans dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950">
      <div className="mx-auto w-full max-w-4xl">
        <NewsExporter />
      </div>
    </main>
  );
}
