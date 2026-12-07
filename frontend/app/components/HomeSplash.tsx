import { HUB_URL } from "@/lib/seo";

// First screen of the home page, rendered on the server. The feed itself is a client-driven,
// full-screen app, so this is what crawlers (and visitors on slow connections) read until it
// hydrates. The logo keeps the exact position of the previous loading screen.
export function HomeSplash() {
  return (
    <div className="grid min-h-screen w-full grid-rows-[1fr_auto_1fr] justify-items-center bg-black px-6 text-center">
      <div />

      <div className="flex flex-col items-center">
        <img src="/logo.gif" alt="" width={800} height={450} className="w-32 h-auto" />
        <h1 className="mt-3 text-xl font-black uppercase tracking-tighter text-white">
          Teaser<span className="text-red-600">flix</span>
          <span className="block mt-1 text-sm font-normal normal-case tracking-normal text-zinc-300">
            Descubre películas deslizando tráilers
          </span>
        </h1>
      </div>

      <div
        className="self-end pt-8"
        style={{ paddingBottom: "max(2rem, env(safe-area-inset-bottom))" }}
      >
        <p className="mx-auto max-w-sm text-sm leading-relaxed text-zinc-400">
          TeaserFlix es un feed infinito de tráilers de cine, al estilo TikTok: desliza para pasar
          al siguiente tráiler y decide en segundos qué película quieres ver. Dale a «me gusta»,
          filtra por género o plataforma de streaming y, si creas una cuenta, guarda tus favoritas
          en una lista. Es gratis y funciona en el móvil y en el ordenador.
        </p>
        <p lang="en" className="mx-auto mt-2 max-w-sm text-xs leading-relaxed text-zinc-500">
          Swipe through endless movie trailers, filter by genre or streaming service and find what
          to watch next.
        </p>
        <p className="mt-5 text-xs text-zinc-500">
          Hecho por{" "}
          <a href={HUB_URL} className="underline underline-offset-2 hover:text-white transition">
            Marabunta Labs
          </a>
          {" · "}
          <a href="/privacy" className="underline underline-offset-2 hover:text-white transition">
            Privacidad
          </a>
          {" · "}
          <a href="/terms" className="underline underline-offset-2 hover:text-white transition">
            Términos
          </a>
          {" · "}
          <a href="/como-funciona" className="underline underline-offset-2 hover:text-white transition">
            Cómo funciona
          </a>
        </p>
      </div>
    </div>
  );
}
