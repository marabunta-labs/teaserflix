import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import CookieSettingsButton from "@/app/components/CookieSettingsButton";
import KofiLink from "@/app/components/KofiLink";
import { HUB_URL, OG_IMAGE, SITE_NAME } from "@/lib/seo";

const title = "Cómo funciona: descubre películas con tráilers";
const description =
  "Qué es TeaserFlix, cómo usarlo paso a paso, qué puedes hacer con él y respuestas a las preguntas frecuentes. Tráilers de películas para deslizar, gratis.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/como-funciona" },
  openGraph: {
    type: "website",
    url: "/como-funciona",
    siteName: SITE_NAME,
    locale: "es_ES",
    title: `${title} | ${SITE_NAME}`,
    description,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ${SITE_NAME}`,
    description,
    images: [OG_IMAGE.url],
    creator: "@marabunta_labs",
  },
};

const steps = [
  "Abre TeaserFlix: el primer tráiler empieza a reproducirse a pantalla completa. Puedes entrar como invitado.",
  "Desliza hacia arriba para ver el siguiente tráiler (en el ordenador, usa la flecha ↓). Si no te convence, sigue deslizando.",
  "Controla la reproducción con gestos: un toque pausa o reanuda, un doble toque da «me gusta», tocar el lado izquierdo o derecho retrocede o avanza 10 segundos y mantener pulsado reproduce a doble velocidad.",
  "Toca el título o la sinopsis para abrir la ficha: reparto, duración, nota, plataformas donde verla en España y películas similares.",
  "Si te registras, guarda las que quieras ver más tarde con el marcador o deslizando a la derecha, y consúltalas desde cualquier dispositivo.",
  "Afina el feed con los filtros de género y plataforma, o busca una película por su título.",
];

const features = [
  "Ver tráilers sin parar, con una mezcla de películas de actualidad y populares.",
  "Dar «me gusta» y compartir un tráiler con un enlace que abre la ficha de esa película.",
  "Filtrar por plataforma (Netflix, Prime Video, Disney+, Max, Apple TV+, Paramount+, Filmin, SkyShowtime y Movistar+) y por 16 géneros.",
  "Recibir recomendaciones personalizadas con una cuenta: TeaserFlix aprende de lo que ves entero, lo que te gusta y lo que te saltas.",
  "Cambiar entre español e inglés en cualquier momento.",
];

const faqs = [
  {
    q: "¿TeaserFlix es gratis?",
    a: "Sí. Puedes ver los tráilers, usar los filtros y buscar películas sin pagar nada, con o sin cuenta.",
  },
  {
    q: "¿Necesito crear una cuenta?",
    a: "No. Puedes entrar como invitado y empezar a ver tráilers al momento. Con una cuenta (correo y contraseña, o Google) puedes guardar películas en tu lista, recibir recomendaciones personalizadas y acceder a tus datos desde cualquier dispositivo.",
  },
  {
    q: "¿De dónde salen las películas y los tráilers?",
    a: "La información y los pósters proceden de The Movie Database (TMDB) y los tráilers se reproducen desde YouTube. TeaserFlix usa la API de TMDB, pero no está avalado ni certificado por TMDB.",
  },
  {
    q: "¿Puedo ver solo las películas de mi plataforma?",
    a: "Sí. En los filtros eliges una o varias plataformas y uno o varios géneros. La disponibilidad se basa en los datos de TMDB para España.",
  },
  {
    q: "¿Funciona en el móvil y en el ordenador?",
    a: "Sí. En el móvil se usa con el dedo; en el ordenador puedes usar las flechas ↑ y ↓ para cambiar de tráiler, la barra espaciadora para pausar y las flechas ← y → para saltar 10 segundos.",
  },
  {
    q: "¿Puedo usar TeaserFlix en inglés?",
    a: "Sí. Pulsa el botón ES/EN de la barra superior: la interfaz, los títulos y las sinopsis cambian de idioma sin recargar el feed.",
  },
];

const linkClass = "text-red-500 hover:text-red-400 transition";

export default function HowItWorksPage() {
  return (
    <main className="min-h-screen bg-black text-zinc-300 px-6 py-12">
      <div className="max-w-2xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-1 text-zinc-500 hover:text-white text-sm mb-10 transition"
        >
          <ChevronLeft size={16} />
          Volver a TeaserFlix
        </Link>

        <h1 className="text-3xl font-black text-white mb-4 tracking-tight">
          Cómo funciona TeaserFlix
        </h1>
        <p className="text-zinc-400 text-sm leading-relaxed mb-10">
          TeaserFlix es una aplicación web gratuita para descubrir películas viendo sus tráilers,
          uno a uno y a pantalla completa, como en un feed de vídeos cortos. Aquí te contamos qué es,
          cómo se usa y qué hace con tus datos.
        </p>

        <div className="space-y-10 text-sm leading-relaxed">
          <section>
            <h2 className="text-white font-bold text-lg mb-2">Qué es TeaserFlix</h2>
            <p className="text-zinc-400">
              TeaserFlix muestra un feed infinito de tráilers de cine. En lugar de buscar y leer
              fichas, deslizas y decides en segundos si una película te interesa. La información y
              los pósters vienen de TMDB y los tráilers se reproducen desde YouTube. Funciona en el
              móvil y en el ordenador, en español y en inglés, y no necesitas cuenta para empezar.
            </p>
          </section>

          <section>
            <h2 className="text-white font-bold text-lg mb-2">Cómo usarlo, paso a paso</h2>
            <ol className="list-decimal pl-5 text-zinc-400 space-y-2">
              {steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </section>

          <section>
            <h2 className="text-white font-bold text-lg mb-2">Qué puedes hacer</h2>
            <ul className="list-disc pl-5 text-zinc-400 space-y-2">
              {features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-white font-bold text-lg mb-2">Tus datos y tu privacidad</h2>
            <p className="text-zinc-400">
              Como invitado no guardamos datos personales en nuestra base de datos: tu idioma y las
              películas que ya has visto se quedan en tu navegador. Si creas una cuenta guardamos tu
              correo electrónico, tus «me gusta», tu lista y tus preferencias en Supabase para
              personalizar tu feed. Google Analytics solo se activa si aceptas las cookies. Todos los
              detalles están en la{" "}
              <Link href="/privacy" className={linkClass}>
                política de privacidad y cookies
              </Link>
              .
            </p>
          </section>

          <section>
            <h2 className="text-white font-bold text-lg mb-3">Preguntas frecuentes</h2>
            <div className="space-y-5">
              {faqs.map(({ q, a }) => (
                <div key={q}>
                  <h3 className="text-zinc-200 font-semibold mb-1">{q}</h3>
                  <p className="text-zinc-400">{a}</p>
                </div>
              ))}
            </div>
          </section>

          <section lang="en">
            <h2 className="text-white font-bold text-lg mb-2">English summary</h2>
            <p className="text-zinc-400">
              TeaserFlix is a free web app for discovering movies through their trailers. Swipe up
              to move from one full-screen trailer to the next, like the ones you love, filter by
              streaming platform or genre and search by title. Create an account to save movies to a
              watchlist and get personalized recommendations, or just use it as a guest. Movie data
              comes from TMDB and trailers are played via YouTube. The app works in Spanish and
              English and is made by Marabunta Labs.
            </p>
          </section>
        </div>

        <div className="mt-10">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full bg-red-600 px-8 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-red-700"
          >
            Abrir TeaserFlix
          </Link>
        </div>

        <footer className="mt-12 pt-8 border-t border-zinc-900 text-zinc-600 text-xs text-center space-y-2">
          <p>
            <Link href="/privacy" className="hover:text-zinc-400 transition">
              Privacidad y cookies
            </Link>
            {" · "}
            <Link href="/terms" className="hover:text-zinc-400 transition">
              Términos
            </Link>
            <CookieSettingsButton className="ml-3 underline underline-offset-2 hover:text-zinc-400 transition">
              Gestionar cookies
            </CookieSettingsButton>
          </p>
          <p>
            <KofiLink className="underline underline-offset-2 hover:text-zinc-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-zinc-300 transition" />
          </p>
          <p>
            Hecho por{" "}
            <a href={HUB_URL} className="hover:text-zinc-400 transition underline underline-offset-2">
              Marabunta Labs
            </a>
          </p>
          <p>
            Datos de películas de TMDB. This product uses the TMDB API but is not endorsed or
            certified by TMDB.
          </p>
          <p>© {new Date().getFullYear()} Marabunta Labs · TeaserFlix</p>
        </footer>
      </div>
    </main>
  );
}
