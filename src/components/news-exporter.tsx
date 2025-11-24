"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

type NewsItem = {
  title: string;
  description: string;
  link: string;
  publishedAt: string;
};

type FetchState = {
  loading: boolean;
  error: string | null;
};

const NEWS_QUERY = "IA en el deporte";

export function NewsExporter() {
  const [items, setItems] = useState<NewsItem[]>([]);
  const [state, setState] = useState<FetchState>({ loading: true, error: null });

  const fetchNews = useCallback(async () => {
    setState({ loading: true, error: null });
    try {
      const response = await fetch("/api/news");
      if (!response.ok) {
        throw new Error("No se pudieron obtener las noticias");
      }
      const data = await response.json();
      setItems(data.news ?? []);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Error desconocido al cargar noticias";
      setState({ loading: false, error: message });
      return;
    }
    setState({ loading: false, error: null });
  }, []);

  useEffect(() => {
    fetchNews();
  }, [fetchNews]);

  const handleDownload = useCallback(async () => {
    try {
      const response = await fetch("/api/news/export");
      if (!response.ok) {
        throw new Error("No se pudo generar el archivo");
      }

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "noticias-ia-deportes.xlsx";
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Error desconocido al descargar";
      setState((current) => ({ ...current, error: message }));
    }
  }, []);

  const headline = useMemo(() => {
    if (state.loading) {
      return "Buscando noticias más recientes…";
    }
    if (items.length === 0) {
      return "No se encontraron noticias sobre IA en el deporte.";
    }
    return `Últimas ${items.length} noticias sobre ${NEWS_QUERY}`;
  }, [items.length, state.loading]);

  const formatDate = useCallback((value: string) => {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return "Fecha no disponible";
    }
    return new Intl.DateTimeFormat("es-ES", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(date);
  }, []);

  return (
    <section className="flex w-full flex-col gap-8 rounded-2xl border border-zinc-200 bg-white p-8 shadow-lg shadow-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:shadow-none">
      <header className="flex flex-col items-start gap-3">
        <p className="inline-flex items-center gap-2 rounded-full bg-zinc-100 px-4 py-1 text-sm font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
          Automatización de noticias
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Inteligencia Artificial aplicada al deporte
        </h1>
        <p className="text-base text-zinc-600 dark:text-zinc-300">
          Consulta los titulares más recientes y descarga un archivo Excel con el título y
          resumen de cada noticia.
        </p>
      </header>

      <div className="flex flex-wrap items-center gap-3">
        <button
          onClick={fetchNews}
          disabled={state.loading}
          className="inline-flex items-center justify-center rounded-full bg-blue-600 px-5 py-2 text-sm font-medium text-white shadow transition hover:bg-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {state.loading ? "Actualizando…" : "Actualizar noticias"}
        </button>
        <button
          onClick={handleDownload}
          className="inline-flex items-center justify-center rounded-full border border-blue-600 px-5 py-2 text-sm font-medium text-blue-600 transition hover:bg-blue-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 dark:hover:bg-zinc-800"
        >
          Descargar Excel
        </button>
        <span className="text-sm text-zinc-500 dark:text-zinc-400">
          Fuente: Google News (RSS)
        </span>
      </div>

      {state.error ? (
        <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-900/20 dark:text-red-200">
          {state.error}
        </p>
      ) : (
        <div className="space-y-6">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            {headline}
          </h2>
          <ul className="grid gap-4 md:grid-cols-2">
            {Array.isArray(items) &&
              items.map((item) => (
                <li
                  key={`${item.title}-${item.publishedAt}`}
                  className="flex h-full flex-col justify-between rounded-2xl border border-zinc-200 bg-zinc-50/70 p-5 transition hover:border-blue-200 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-800/60 dark:hover:border-blue-500/30"
                >
                  <div className="space-y-3">
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base font-semibold text-blue-700 hover:text-blue-500 dark:text-blue-300 dark:hover:text-blue-200"
                    >
                      {item.title}
                    </a>
                    <p className="text-sm text-zinc-600 dark:text-zinc-300">
                      {item.description}
                    </p>
                  </div>
                  <p className="mt-4 text-xs text-zinc-500 dark:text-zinc-400">
                    Publicado: {formatDate(item.publishedAt)}
                  </p>
                </li>
              ))}
          </ul>
        </div>
      )}
    </section>
  );
}
