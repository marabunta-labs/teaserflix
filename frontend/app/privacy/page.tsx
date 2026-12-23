import type { Metadata } from "next";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import CookieSettingsButton from "@/app/components/CookieSettingsButton";
import { HUB_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Política de privacidad y cookies",
  description:
    "Qué datos trata TeaserFlix (cuenta, «me gusta», lista, preferencias), qué servicios de terceros usa y cómo gestionar el consentimiento de Google Analytics.",
  alternates: { canonical: "/privacy" },
};

const link = "text-red-500 hover:text-red-400 transition";
const h2 = "text-white font-bold text-base mb-2";
const p = "text-zinc-400";
const ul = "list-disc list-inside mt-2 text-zinc-400 space-y-1";
const code = "text-zinc-300";

export default function PrivacyPage() {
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

        <h1 className="text-3xl font-black text-white mb-2 tracking-tight">
          Política de privacidad y cookies
        </h1>
        <p className="text-zinc-600 text-sm mb-2">Última actualización: 30 de noviembre de 2026</p>
        <p className="mb-10 text-sm">
          <a href="#english" className={link}>English version below</a>
          <CookieSettingsButton className="ml-4 text-zinc-300 underline underline-offset-2 hover:text-white transition">
            Gestionar cookies
          </CookieSettingsButton>
        </p>

        <div className="space-y-8 text-sm leading-relaxed">
          <section>
            <h2 className={h2}>1. Responsable</h2>
            <p className={p}>
              TeaserFlix es un proyecto de{" "}
              <a href={HUB_URL} className={link}>Marabunta Labs</a>. Contacto: rodolerio@gmail.com.
            </p>
          </section>

          <section>
            <h2 className={h2}>2. Qué datos se tratan</h2>
            <p className={p}>
              <strong className="text-zinc-300">Sin cuenta (invitado).</strong> No guardamos datos
              personales en nuestra base de datos. Tu idioma, tu elección de cookies y las películas
              que ya has visto se guardan solo en el <code className={code}>localStorage</code> de tu
              navegador.
            </p>
            <p className={`${p} mt-3`}>
              <strong className="text-zinc-300">Con cuenta.</strong> Puedes registrarte con correo y
              contraseña o con Google (Supabase Auth). Guardamos en Supabase:
            </p>
            <ul className={ul}>
              <li>tu correo electrónico y los datos de tu sesión de inicio de sesión;</li>
              <li>las películas a las que das «me gusta» o que añades a tu lista;</li>
              <li>tus interacciones con los tráilers (tiempo de visionado, género) para personalizar el feed;</li>
              <li>tus preferencias de géneros y plataformas.</li>
            </ul>
            <p className={`${p} mt-3`}>
              <strong className="text-zinc-300">Sesiones de grupo (menú secreto).</strong> Si
              participas en una sesión de grupo se guarda en Supabase el código de la sesión, tus
              votos y un identificador aleatorio generado en tu navegador, sin datos personales.
            </p>
            <p className={`${p} mt-3`}>
              <strong className="text-zinc-300">Contenido de terceros.</strong> Los datos y pósters
              de las películas se piden a TMDB (a través de nuestro servidor) y los tráilers se
              reproducen con el reproductor incrustado de YouTube, que puede recibir tu dirección IP
              y usar sus propias cookies al reproducir un vídeo.
            </p>
            <p className={`${p} mt-3`}>
              <strong className="text-zinc-300">Analítica web (solo con tu consentimiento).</strong>{" "}
              Si pulsas «Aceptar», usamos Google Analytics 4 para medir de forma agregada cómo se usa
              la web: páginas visitadas, duración de la visita, tipo de dispositivo y navegador, y
              ubicación aproximada (país y ciudad). Google Analytics 4 no registra ni almacena
              direcciones IP. Instala las cookies <code className={code}>_ga</code> y{" "}
              <code className={code}>_ga_&lt;ID&gt;</code> (hasta 2 años). No usamos estos datos para
              publicidad ni para elaborar perfiles personales.
            </p>
            <p className={`${p} mt-3`}>
              <strong className="text-zinc-300">Analítica de producto y errores (solo con tu consentimiento).</strong>{" "}
              Si pulsas «Aceptar», usamos también PostHog (con los datos alojados en la UE) para saber qué funciones se usan y detectar fallos: páginas vistas, acciones como ver, dar «me gusta», guardar o compartir un tráiler, registrarte o completar la configuración inicial, tipo de dispositivo y navegador, y los errores técnicos de la web (mensaje y traza del fallo). PostHog recibe tu dirección IP con cada evento, la usa solo para estimar el país y la ciudad y no la guarda. Guarda en tu navegador un identificador aleatorio (localStorage y la cookie <code className={code}>ph_…_posthog</code>, hasta 1 año) que no está vinculado a tu cuenta ni a tu correo. No grabamos tu pantalla ni usamos estos datos para publicidad. Si pulsas «Rechazar» o no respondes, PostHog no se carga.
            </p>
            <p className={`${p} mt-3`}>
              <strong className="text-zinc-300">Analítica sin cookies.</strong> Esta web usa también
              Vercel Web Analytics, que mide visitas de forma agregada sin cookies ni identificadores
              personales.
            </p>
          </section>

          <section>
            <h2 className={h2}>3. Base legal</h2>
            <p className={p}>
              Tu consentimiento (art. 6.1.a RGPD y art. 22.2 LSSI) para la analítica con Google
              Analytics y PostHog. Puedes retirarlo en cualquier momento con el botón «Gestionar cookies» o
              borrando las cookies del navegador. Rechazar no limita el uso de la web. El resto de
              tratamientos (cuenta, «me gusta», lista y preferencias) se basan en la ejecución del
              servicio que solicitas al crear tu cuenta (art. 6.1.b RGPD).
            </p>
          </section>

          <section>
            <h2 className={h2}>4. Destinatarios y transferencias</h2>
            <p className={p}>
              Google Ireland Limited presta el servicio de Google Analytics y puede transferir datos
              a Google LLC (EE. UU.) bajo el Marco de Privacidad de Datos UE-EE. UU. Además usamos:
            </p>
            <ul className={ul}>
              <li>
                <strong className="text-zinc-300">Supabase</strong>: autenticación y base de datos.{" "}
                <a href="https://supabase.com/privacy" target="_blank" rel="noopener noreferrer" className={link}>Política</a>
              </li>
              <li>
                <strong className="text-zinc-300">Vercel</strong>: alojamiento y analítica sin cookies.{" "}
                <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className={link}>Política</a>
              </li>
              <li>
                <strong className="text-zinc-300">PostHog</strong>: analítica de producto y errores, solo con tu consentimiento (datos alojados en la UE).{" "}
                <a href="https://posthog.com/privacy" target="_blank" rel="noopener noreferrer" className={link}>Política</a>
              </li>
              <li>
                <strong className="text-zinc-300">TMDB</strong>: datos y pósters de películas.{" "}
                <a href="https://www.themoviedb.org/privacy-policy" target="_blank" rel="noopener noreferrer" className={link}>Política</a>
              </li>
              <li>
                <strong className="text-zinc-300">YouTube / Google</strong>: reproducción de tráilers y, si eliges esa opción, inicio de sesión con Google.{" "}
                <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className={link}>Política</a>
              </li>
            </ul>
          </section>

          <section>
            <h2 className={h2}>5. Conservación</h2>
            <p className={p}>
              Los datos de Google Analytics se conservan hasta 14 meses y los de PostHog, hasta 1 año. Los datos de tu cuenta se
              conservan mientras la mantengas; puedes eliminarla en cualquier momento desde tu perfil
              y se borran todos tus datos de nuestros servidores. Los datos del{" "}
              <code className={code}>localStorage</code> los controlas tú desde tu navegador.
            </p>
          </section>

          <section>
            <h2 className={h2}>6. Tus derechos</h2>
            <p className={p}>
              Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación
              y portabilidad escribiendo a rodolerio@gmail.com. Si consideras que tus datos no se han
              tratado correctamente, puedes reclamar ante la Agencia Española de Protección de Datos
              (www.aepd.es).
            </p>
          </section>

          <section>
            <h2 className={h2}>7. Cambios</h2>
            <p className={p}>
              Si esta política cambia, se actualizará en esta página con una nueva fecha.
            </p>
          </section>
        </div>

        <div id="english" lang="en" className="mt-16 pt-10 border-t border-zinc-900">
          <h2 className="text-2xl font-black text-white mb-2 tracking-tight">
            Privacy and cookie policy
          </h2>
          <p className="text-zinc-600 text-sm mb-8">Last updated: 30 November 2026</p>

          <div className="space-y-8 text-sm leading-relaxed">
            <section>
              <h3 className={h2}>1. Controller</h3>
              <p className={p}>
                TeaserFlix is a <a href={HUB_URL} className={link}>Marabunta Labs</a> project.
                Contact: rodolerio@gmail.com.
              </p>
            </section>

            <section>
              <h3 className={h2}>2. What data is processed</h3>
              <p className={p}>
                <strong className="text-zinc-300">Guests.</strong> No personal data is stored in our
                database. Your language, your cookie choice and the movies you have already seen are
                kept only in your browser&apos;s <code className={code}>localStorage</code>.
              </p>
              <p className={`${p} mt-3`}>
                <strong className="text-zinc-300">With an account.</strong> You can sign up with
                email and password or with Google (Supabase Auth). We store in Supabase:
              </p>
              <ul className={ul}>
                <li>your email address and sign-in session data;</li>
                <li>the movies you like or add to your watchlist;</li>
                <li>your interactions with trailers (watch time, genre) to personalise your feed;</li>
                <li>your genre and platform preferences.</li>
              </ul>
              <p className={`${p} mt-3`}>
                <strong className="text-zinc-300">Group sessions (secret menu).</strong> If you join
                a group session, Supabase stores the session code, your votes and a random identifier
                generated in your browser, with no personal data.
              </p>
              <p className={`${p} mt-3`}>
                <strong className="text-zinc-300">Third-party content.</strong> Movie data and
                posters are requested from TMDB (through our server) and trailers play in YouTube&apos;s
                embedded player, which may receive your IP address and use its own cookies when a
                video plays.
              </p>
              <p className={`${p} mt-3`}>
                <strong className="text-zinc-300">Web analytics (only with your consent).</strong>{" "}
                If you click &quot;Accept&quot;, we use Google Analytics 4 to measure, in aggregate,
                how the site is used: pages visited, visit duration, device and browser type, and
                approximate location (country and city). Google Analytics 4 does not log or store IP
                addresses. It sets the <code className={code}>_ga</code> and{" "}
                <code className={code}>_ga_&lt;ID&gt;</code> cookies (up to 2 years). We do not use
                this data for advertising or to build personal profiles.
              </p>
              <p className={`${p} mt-3`}>
                <strong className="text-zinc-300">Product analytics and errors (only with your consent).</strong>{" "}
                If you click &quot;Accept&quot;, we also use PostHog (data hosted in the EU) to see which features are used and to catch bugs: page views, actions such as watching, liking, saving or sharing a trailer, signing up or finishing the initial setup, device and browser type, and technical errors on the site (error message and trace). PostHog receives your IP address with each event, uses it only to estimate country and city, and does not store it. It keeps a random identifier in your browser (localStorage and the <code className={code}>ph_…_posthog</code> cookie, up to 1 year) that is not linked to your account or email. We do not record your screen or use this data for advertising. If you click &quot;Reject&quot; or do not answer, PostHog is not loaded.
              </p>
              <p className={`${p} mt-3`}>
                <strong className="text-zinc-300">Cookie-free analytics.</strong> This site also uses
                Vercel Web Analytics, which counts visits in aggregate without cookies or personal
                identifiers.
              </p>
            </section>

            <section>
              <h3 className={h2}>3. Legal basis</h3>
              <p className={p}>
                Your consent (GDPR art. 6.1(a) and Spanish LSSI art. 22.2) for Google Analytics and PostHog. You
                can withdraw it at any time with the &quot;Manage cookies&quot; button or by clearing
                your browser cookies. Rejecting does not limit your use of the site. Everything else
                (account, likes, watchlist and preferences) is needed to provide the service you ask
                for when you create an account (GDPR art. 6.1(b)).
              </p>
            </section>

            <section>
              <h3 className={h2}>4. Recipients and transfers</h3>
              <p className={p}>
                Google Ireland Limited provides Google Analytics and may transfer data to Google LLC
                (USA) under the EU-US Data Privacy Framework. We also use Supabase (authentication
                and database), Vercel (hosting and cookie-free analytics), PostHog (product analytics and errors, only with your consent; data hosted in the EU), TMDB (movie data) and
                YouTube / Google (trailer playback and optional Google sign-in).
              </p>
            </section>

            <section>
              <h3 className={h2}>5. Retention</h3>
              <p className={p}>
                Google Analytics data is kept for up to 14 months and PostHog data for up to 1 year. Account data is kept while you
                keep your account; you can delete it at any time from your profile, which removes all
                your data from our servers. <code className={code}>localStorage</code> data is under
                your control in your browser.
              </p>
            </section>

            <section>
              <h3 className={h2}>6. Your rights</h3>
              <p className={p}>
                You can exercise your rights of access, rectification, erasure, objection,
                restriction and portability by writing to rodolerio@gmail.com. If you believe your
                data has not been handled properly, you can complain to the Spanish Data Protection
                Agency (www.aepd.es).
              </p>
            </section>

            <section>
              <h3 className={h2}>7. Changes</h3>
              <p className={p}>If this policy changes, this page will be updated with a new date.</p>
            </section>
          </div>
          <p className="mt-6 text-sm">
            <CookieSettingsButton className="text-zinc-300 underline underline-offset-2 hover:text-white transition">
              Manage cookies
            </CookieSettingsButton>
          </p>
        </div>

        <div className="mt-12 pt-8 border-t border-zinc-900 text-zinc-700 text-xs text-center space-y-2">
          <p>
            <Link href="/como-funciona" className="hover:text-zinc-400 transition">Cómo funciona</Link>
            {" · "}
            <Link href="/terms" className="hover:text-zinc-400 transition">Términos</Link>
          </p>
          <p>
            Hecho por{" "}
            <a href={HUB_URL} className="underline underline-offset-2 hover:text-zinc-400 transition">
              Marabunta Labs
            </a>{" "}
            · © {new Date().getFullYear()} TeaserFlix
          </p>
        </div>
      </div>
    </main>
  );
}
