"use client";

import { useState } from "react";

export default function Home() {
  const [language, setLanguage] = useState<"es" | "en">("es");

  const isSpanish = language === "es";

  return (
    <main className="min-h-screen bg-zinc-950 text-white">

      {/* NAVBAR */}
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">

        <a
          href="/"
          className="text-xl font-bold tracking-tight transition hover:text-green-400"
        >
          Izan Navarrete Garcia<span className="text-green-400">.</span>
        </a>

        <div className="flex items-center gap-6">

          {/* NAVEGACIÓN */}
          <div className="hidden gap-8 text-sm text-zinc-400 sm:flex">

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
              href="#contact"
              className="transition hover:text-white"
            >
              {isSpanish ? "Contacto" : "Contact"}
            </a>

          </div>


          {/* IDIOMA */}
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

      </nav>


      {/* HERO */}
      <section className="px-6 pb-32 pt-24 sm:pt-32">
        <div className="mx-auto max-w-6xl">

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
                • {isSpanish
                  ? "Player Controllers"
                  : "Player Controllers"}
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