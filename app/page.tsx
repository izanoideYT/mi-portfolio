"use client";

import { useState } from "react";

export default function Home() {
  const [language, setLanguage] = useState<"es" | "en">("es");
  const [menuOpen, setMenuOpen] = useState(false);

  const isSpanish = language === "es";

  return (
    <main className="min-h-screen bg-zinc-950 text-white">

      {/* NAVBAR */}
      <nav className="relative mx-auto max-w-6xl px-6 py-6">

        <div className="flex items-center justify-between">

          {/* LOGO */}
          <a
            href="/"
            className="text-xl font-bold tracking-tight transition hover:text-green-400"
          >
            Izan Navarrete Garcìa<span className="text-green-400">.</span>
          </a>


          {/* NAVEGACIÓN DESKTOP */}
          <div className="hidden items-center gap-8 sm:flex">

            <div className="flex gap-8 text-sm text-zinc-400">

              <a
                href="#about"
                className="transition hover:text-white"
              >
                {isSpanish ? "Sobre mí" : "About me"}
              </a>

              <a
                href="#skills"
                className="transition hover:text-white"
              >
                Skills
              </a>

              <a
                href="#projects"
                className="transition hover:text-white"
              >
                {isSpanish ? "Proyectos" : "Projects"}
              </a>

              <a
                href="#cv"
                className="transition hover:text-white"
              >
                CV
              </a>

              <a
                href="#contact"
                className="transition hover:text-white"
              >
                {isSpanish ? "Contacto" : "Contact"}
              </a>

            </div>


            {/* IDIOMA DESKTOP */}
            <div className="flex items-center rounded-lg border border-zinc-800 bg-zinc-900 p-1 text-sm">

              <button
                onClick={() => setLanguage("es")}
                className={`rounded-md px-3 py-1.5 transition ${
                  language === "es"
                    ? "bg-green-500 text-black"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                ES
              </button>

              <button
                onClick={() => setLanguage("en")}
                className={`rounded-md px-3 py-1.5 transition ${
                  language === "en"
                    ? "bg-green-500 text-black"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                EN
              </button>

            </div>

          </div>


          {/* BOTÓN MENÚ MÓVIL */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg border border-zinc-800 p-2 text-zinc-400 transition hover:border-green-400 hover:text-green-400 sm:hidden"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          >
            {menuOpen ? "✕" : "☰"}
          </button>

        </div>


        {/* MENÚ MÓVIL */}
        {menuOpen && (
          <div className="mt-4 rounded-xl border border-zinc-800 bg-zinc-900 p-4 sm:hidden">

            <div className="flex flex-col gap-2">

              <a
                href="#about"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-4 py-3 text-zinc-300 transition hover:bg-zinc-800 hover:text-white"
              >
                {isSpanish ? "Sobre mí" : "About me"}
              </a>

              <a
                href="#skills"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-4 py-3 text-zinc-300 transition hover:bg-zinc-800 hover:text-white"
              >
                Skills
              </a>

              <a
                href="#projects"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-4 py-3 text-zinc-300 transition hover:bg-zinc-800 hover:text-white"
              >
                {isSpanish ? "Proyectos" : "Projects"}
              </a>

              <a
                href="#cv"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-4 py-3 text-zinc-300 transition hover:bg-zinc-800 hover:text-white"
              >
                CV
              </a>

              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-4 py-3 text-zinc-300 transition hover:bg-zinc-800 hover:text-white"
              >
                {isSpanish ? "Contacto" : "Contact"}
              </a>


              {/* IDIOMA MÓVIL */}
              <div className="mt-2 flex gap-2 border-t border-zinc-800 pt-4">

                <button
                  onClick={() => {
                    setLanguage("es");
                    setMenuOpen(false);
                  }}
                  className={`flex-1 rounded-lg px-4 py-2 text-sm transition ${
                    language === "es"
                      ? "bg-green-500 text-black"
                      : "border border-zinc-700 text-zinc-400 hover:border-green-400 hover:text-white"
                  }`}
                >
                  ES
                </button>

                <button
                  onClick={() => {
                    setLanguage("en");
                    setMenuOpen(false);
                  }}
                  className={`flex-1 rounded-lg px-4 py-2 text-sm transition ${
                    language === "en"
                      ? "bg-green-500 text-black"
                      : "border border-zinc-700 text-zinc-400 hover:border-green-400 hover:text-white"
                  }`}
                >
                  EN
                </button>

              </div>

            </div>

          </div>
        )}

      </nav>


      {/* HERO */}
      <section className="relative overflow-hidden px-6 pb-32 pt-24 sm:pt-32">

        {/* DECORACIÓN */}
        <div className="pointer-events-none absolute left-1/2 top-0 -z-0 h-72 w-72 -translate-x-1/2 rounded-full bg-green-500/10 blur-3xl" />

        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-[1.3fr_0.7fr]">


          {/* TEXTO */}
          <div>

            {/* DISPONIBILIDAD */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/5 px-4 py-2 text-sm text-green-400">

              <span className="h-2 w-2 rounded-full bg-green-400" />

              {isSpanish
                ? "Disponible para oportunidades"
                : "Open to opportunities"}

            </div>


            <p className="text-sm font-medium uppercase tracking-[0.3em] text-green-400">
              Game Programmer
            </p>


            <h1 className="mt-5 max-w-4xl text-5xl font-bold tracking-tight sm:text-7xl">

              {isSpanish
                ? "Desarrollo videojuegos"
                : "I develop video games"}

              <span className="text-green-400">
                {isSpanish
                  ? " con Unity y C#."
                  : " with Unity and C#."}
              </span>

            </h1>


            <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-400">
              {isSpanish
                ? "Soy programador de videojuegos especializado en desarrollo de gameplay, sistemas y programación con Unity y C#."
                : "I am a game programmer focused on gameplay development, systems and programming using Unity and C#."}
            </p>


            {/* TECNOLOGÍAS */}
            <div className="mt-6 flex flex-wrap gap-2">

              <span className="rounded-md border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs text-zinc-400">
                Unity
              </span>

              <span className="rounded-md border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs text-zinc-400">
                C#
              </span>

              <span className="rounded-md border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs text-zinc-400">
                Gameplay
              </span>

              <span className="rounded-md border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs text-zinc-400">
                Game AI
              </span>

              <span className="rounded-md border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs text-zinc-400">
                Git
              </span>

            </div>


            {/* BOTONES */}
            <div className="mt-10 flex flex-wrap gap-4">

              <a
                href="#projects"
                className="rounded-lg bg-green-500 px-6 py-3 font-semibold text-black transition hover:bg-green-400"
              >
                {isSpanish ? "Ver proyectos" : "View projects"}
              </a>

              <a
                href="#contact"
                className="rounded-lg border border-zinc-700 px-6 py-3 font-semibold transition hover:border-green-400 hover:text-green-400"
              >
                {isSpanish ? "Contacto" : "Contact"}
              </a>

            </div>

          </div>


          {/* TARJETA VISUAL */}
          <div className="hidden lg:block">

            <div className="relative rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 shadow-2xl backdrop-blur">

              {/* CABECERA */}
              <div className="flex items-center justify-between border-b border-zinc-800 pb-4">

                <div className="flex gap-2">

                  <span className="h-3 w-3 rounded-full bg-zinc-700" />
                  <span className="h-3 w-3 rounded-full bg-zinc-700" />
                  <span className="h-3 w-3 rounded-full bg-green-400" />

                </div>

                <span className="font-mono text-xs text-zinc-600">
                  game_programmer.cs
                </span>

              </div>


              {/* CÓDIGO */}
              <div className="mt-6 font-mono text-sm leading-7">

                <p>
                  <span className="text-purple-400">public class</span>{" "}
                  <span className="text-green-400">GameProgrammer</span>
                </p>

                <p className="pl-4">
                  {"{"}
                </p>

                <p className="pl-8">
                  <span className="text-purple-400">string</span>{" "}
                  role ={" "}
                  <span className="text-yellow-300">
                    "Game Programmer"
                  </span>;
                </p>

                <p className="pl-8">
                  <span className="text-purple-400">string</span>{" "}
                  engine ={" "}
                  <span className="text-yellow-300">
                    "Unity"
                  </span>;
                </p>

                <p className="pl-8">
                  <span className="text-purple-400">string</span>{" "}
                  language ={" "}
                  <span className="text-yellow-300">
                    "C#"
                  </span>;
                </p>

                <p className="pl-8">
                  <span className="text-purple-400">bool</span>{" "}
                  gameplay ={" "}
                  <span className="text-green-400">
                    true
                  </span>;
                </p>

                <p className="pl-8">
                  <span className="text-purple-400">bool</span>{" "}
                  systems ={" "}
                  <span className="text-green-400">
                    true
                  </span>;
                </p>

                <p className="pl-4">
                  {"}"}
                </p>

              </div>


              {/* ESTADO */}
              <div className="mt-6 border-t border-zinc-800 pt-4">

                <div className="flex items-center justify-between text-xs">

                  <span className="text-zinc-500">
                    STATUS
                  </span>

                  <span className="flex items-center gap-2 text-green-400">

                    <span className="h-2 w-2 rounded-full bg-green-400" />

                    ONLINE

                  </span>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* SOBRE MÍ */}
      <section
        id="about"
        className="border-t border-zinc-900 px-6 py-24"
      >
        <div className="mx-auto grid max-w-6xl gap-16 md:grid-cols-3">

          <div>

            <p className="text-sm font-medium uppercase tracking-[0.3em] text-green-400">
              {isSpanish ? "Sobre mí" : "About me"}
            </p>

            <h2 className="mt-3 text-3xl font-bold">
              Game Programmer
            </h2>

          </div>


          <div className="md:col-span-2">

            <p className="text-lg leading-8 text-zinc-400">
              {isSpanish
                ? "Me apasiona el desarrollo de videojuegos y la programación de sistemas que hacen que una experiencia de juego cobre vida."
                : "I am passionate about game development and programming systems that bring interactive experiences to life."}
            </p>

            <p className="mt-5 leading-8 text-zinc-400">
              {isSpanish
                ? "Trabajo principalmente con Unity y C#, desarrollando mecánicas, personajes, enemigos, sistemas de gameplay y diferentes elementos interactivos."
                : "I mainly work with Unity and C#, developing mechanics, characters, enemies, gameplay systems and interactive elements."}
            </p>

            <p className="mt-5 leading-8 text-zinc-400">
              {isSpanish
                ? "Mi objetivo es seguir creciendo como programador de videojuegos y participar en proyectos donde pueda aportar soluciones técnicas y seguir aprendiendo."
                : "My goal is to continue growing as a game programmer and contribute to projects where I can provide technical solutions while continuing to learn."}
            </p>

          </div>

        </div>
      </section>


      {/* SKILLS */}
      <section
        id="skills"
        className="border-t border-zinc-900 px-6 py-24"
      >
        <div className="mx-auto max-w-6xl">

          <p className="text-sm font-medium uppercase tracking-[0.3em] text-green-400">
            Skills
          </p>

          <h2 className="mt-3 text-3xl font-bold">
            {isSpanish
              ? "Tecnologías y conocimientos"
              : "Technologies and skills"}
          </h2>

          <p className="mt-4 max-w-2xl text-zinc-400">
            {isSpanish
              ? "Herramientas y áreas en las que he trabajado durante mis proyectos de desarrollo de videojuegos."
              : "Tools and areas I have worked with throughout my game development projects."}
          </p>


          <div className="mt-10 grid gap-6 md:grid-cols-3">


            {/* C# */}
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 transition hover:border-green-400">

              <p className="text-sm font-medium text-green-400">
                PROGRAMMING
              </p>

              <h3 className="mt-3 text-2xl font-bold">
                C#
              </h3>

              <ul className="mt-5 space-y-3 text-sm text-zinc-400">

                <li>
                  • {isSpanish
                    ? "Programación orientada a objetos"
                    : "Object-oriented programming"}
                </li>

                <li>
                  • {isSpanish
                    ? "Sistemas de gameplay"
                    : "Gameplay systems"}
                </li>

                <li>
                  • {isSpanish
                    ? "Controladores de personajes"
                    : "Character controllers"}
                </li>

                <li>
                  • {isSpanish
                    ? "Máquinas de estados"
                    : "State machines"}
                </li>

              </ul>

            </div>


            {/* UNITY */}
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 transition hover:border-green-400">

              <p className="text-sm font-medium text-green-400">
                GAME ENGINE
              </p>

              <h3 className="mt-3 text-2xl font-bold">
                Unity
              </h3>

              <ul className="mt-5 space-y-3 text-sm text-zinc-400">

                <li>
                  • {isSpanish
                    ? "Desarrollo de gameplay"
                    : "Gameplay development"}
                </li>

                <li>
                  • {isSpanish
                    ? "Física y colisiones"
                    : "Physics and collisions"}
                </li>

                <li>
                  • {isSpanish
                    ? "Sistemas de animación"
                    : "Animation systems"}
                </li>

                <li>
                  • Prefabs & Scripting
                </li>

                <li>
                  • UI
                </li>

              </ul>

            </div>


            {/* GIT */}
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 transition hover:border-green-400">

              <p className="text-sm font-medium text-green-400">
                VERSION CONTROL
              </p>

              <h3 className="mt-3 text-2xl font-bold">
                Git / GitHub
              </h3>

              <ul className="mt-5 space-y-3 text-sm text-zinc-400">

                <li>
                  • {isSpanish
                    ? "Control de versiones"
                    : "Version control"}
                </li>

                <li>
                  • {isSpanish
                    ? "Trabajo en equipo"
                    : "Team collaboration"}
                </li>

                <li>
                  • Branches
                </li>

                <li>
                  • Repositories
                </li>

                <li>
                  • Releases
                </li>

              </ul>

            </div>

          </div>


          {/* GAMEPLAY */}
          <div className="mt-6 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 transition hover:border-green-400">

            <p className="text-sm font-medium text-green-400">
              GAMEPLAY
            </p>

            <h3 className="mt-3 text-2xl font-bold">
              Game Development
            </h3>

            <div className="mt-6 grid gap-3 text-sm text-zinc-400 sm:grid-cols-2 lg:grid-cols-3">

              <p>
                • Player Controllers
              </p>

              <p>
                • {isSpanish
                  ? "IA de enemigos"
                  : "Enemy AI"}
              </p>

              <p>
                • {isSpanish
                  ? "Sistemas de Boss"
                  : "Boss Systems"}
              </p>

              <p>
                • {isSpanish
                  ? "Sistemas de combate"
                  : "Combat Systems"}
              </p>

              <p>
                • {isSpanish
                  ? "Sistemas de animación"
                  : "Animation Systems"}
              </p>

              <p>
                • {isSpanish
                  ? "Interacción con el entorno"
                  : "Level Interaction"}
              </p>

            </div>

          </div>

        </div>
      </section>


      {/* PROYECTOS */}
      <section
        id="projects"
        className="border-t border-zinc-900 px-6 py-24"
      >
        <div className="mx-auto max-w-6xl">

          <p className="text-sm font-medium uppercase tracking-[0.3em] text-green-400">
            Portfolio
          </p>

          <h2 className="mt-3 text-4xl font-bold sm:text-5xl">
            {isSpanish
              ? "Proyectos destacados"
              : "Featured projects"}
          </h2>

          <p className="mt-4 max-w-2xl text-zinc-400">
            {isSpanish
              ? "Una selección de proyectos en los que he trabajado, centrados en programación y desarrollo de videojuegos."
              : "A selection of projects I have worked on, focused on programming and game development."}
          </p>


          {/* KIRBY */}
          <article className="mt-12 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/50 transition hover:border-green-400">

            <div className="grid md:grid-cols-2">


              {/* IMAGEN */}
              <div className="flex items-center justify-center bg-zinc-900 p-4">

                <img
                  src="/projects/proyecto-01.jpg"
                  alt="Kirby Adventure"
                  className="block h-auto max-h-[350px] w-auto max-w-full rounded-lg object-contain"
                />

              </div>


              {/* INFORMACIÓN */}
              <div className="p-8 sm:p-10">

                <p className="text-sm text-green-400">
                  {isSpanish
                    ? "Proyecto académico"
                    : "Academic project"}
                </p>

                <h3 className="mt-3 text-3xl font-bold">
                  Kirby Adventure
                </h3>

                <p className="mt-5 leading-7 text-zinc-400">
                  {isSpanish
                    ? "Recreación académica de Kirby Adventure desarrollada como proyecto final de curso en un equipo de tres personas."
                    : "Academic recreation of Kirby Adventure developed as a final course project in a team of three."}
                </p>

                <p className="mt-4 leading-7 text-zinc-400">
                  {isSpanish
                    ? "Mi trabajo se centró principalmente en la programación del jugador, enemigos, boss, animaciones, entorno y diferentes sistemas de gameplay."
                    : "My work focused mainly on player programming, enemies, boss systems, animations, environment and different gameplay systems."}
                </p>

                <div className="mt-8">

                  <a
                    href="/projects/proyecto-01"
                    className="inline-block rounded-lg bg-green-500 px-5 py-3 font-semibold text-black transition hover:bg-green-400"
                  >
                    {isSpanish
                      ? "Ver proyecto →"
                      : "View project →"}
                  </a>

                </div>

              </div>

            </div>

          </article>

        </div>
      </section>


      {/* CURRICULUM */}
      <section
        id="cv"
        className="border-t border-zinc-900 px-6 py-24"
      >
        <div className="mx-auto max-w-6xl">

          <p className="text-sm font-medium uppercase tracking-[0.3em] text-green-400">
            Curriculum
          </p>

          <h2 className="mt-3 text-3xl font-bold">
            {isSpanish
              ? "Mi CV"
              : "My Resume"}
          </h2>

          <p className="mt-4 max-w-2xl text-zinc-400">
            {isSpanish
              ? "Puedes descargar mi curriculum en el idioma que prefieras."
              : "You can download my resume in your preferred language."}
          </p>


          <div className="mt-8 flex flex-wrap gap-4">

            {/* ESPAÑOL */}
            <a
              href="/cv/cv-esp.pdf"
              download
              className="rounded-lg bg-green-500 px-6 py-3 font-semibold text-black transition hover:bg-green-400"
            >
              Español
            </a>


            {/* INGLÉS */}
            <a
              href="/cv/cv-eng.pdf"
              download
              className="rounded-lg border border-zinc-700 px-6 py-3 font-semibold transition hover:border-green-400 hover:text-green-400"
            >
              English
            </a>


            {/* CATALÁN */}
            <a
              href="/cv/cv-cat.pdf"
              download
              className="rounded-lg border border-zinc-700 px-6 py-3 font-semibold transition hover:border-green-400 hover:text-green-400"
            >
              Català
            </a>

          </div>

        </div>
      </section>


      {/* CONTACTO */}
      <section
        id="contact"
        className="border-t border-zinc-900 px-6 py-24"
      >
        <div className="mx-auto max-w-6xl">

          <p className="text-sm font-medium uppercase tracking-[0.3em] text-green-400">
            {isSpanish ? "Contacto" : "Contact"}
          </p>

          <h2 className="mt-3 text-4xl font-bold">
            {isSpanish
              ? "¿Hablamos?"
              : "Let's talk"}
          </h2>

          <p className="mt-5 max-w-2xl leading-7 text-zinc-400">
            {isSpanish
              ? "Si quieres contactar conmigo para hablar sobre un proyecto, una oportunidad profesional o simplemente conocer más sobre mi trabajo, puedes encontrarme aquí."
              : "If you would like to contact me about a project, a professional opportunity or simply learn more about my work, you can find me here."}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">

            {/* EMAIL */}
            <a
              href="mailto:izannavarretegarcia07@gmail.com"
              className="rounded-lg bg-green-500 px-6 py-3 font-semibold text-black transition hover:bg-green-400"
            >
              Email
            </a>


            {/* GITHUB */}
            <a
              href="https://github.com/izanoideYT"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-zinc-700 px-6 py-3 font-semibold transition hover:border-green-400 hover:text-green-400"
            >
              GitHub
            </a>

          </div>

        </div>
      </section>


      {/* FOOTER */}
      <footer className="border-t border-zinc-900 px-6 py-8">

        <div className="mx-auto flex max-w-6xl flex-col gap-3 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between">

          <p>
            © 2026 Izan Navarrete
          </p>

          <p>
            Game Programmer · Unity · C#
          </p>

        </div>

      </footer>

    </main>
  );
}