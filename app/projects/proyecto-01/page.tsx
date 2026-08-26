"use client";

import { useState } from "react";

export default function KirbyProject() {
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

          <a
            href="/"
            className="hidden text-sm text-zinc-400 transition hover:text-white sm:block"
          >
            {isSpanish ? "← Volver al portfolio" : "← Back to portfolio"}
          </a>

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


      {/* HERO DEL PROYECTO */}
      <section className="px-6 pb-20 pt-20">
        <div className="mx-auto max-w-6xl">

          <p className="text-sm font-medium uppercase tracking-[0.3em] text-green-400">
            Unity · C#
          </p>

          <h1 className="mt-4 text-5xl font-bold tracking-tight sm:text-6xl">
            Kirby Adventure
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-400">
            {isSpanish
              ? "Proyecto final de curso desarrollado en equipo utilizando Unity y C#."
              : "Final course project developed as a team using Unity and C#."}
          </p>

        </div>
      </section>


      {/* IMAGEN PRINCIPAL */}
      <section className="px-6">
        <div className="mx-auto flex max-w-6xl justify-center rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6">

          <img
            src="/projects/proyecto-01.jpg"
            alt="Kirby Adventure"
            className="max-h-[600px] w-auto max-w-full rounded-xl object-contain"
          />

        </div>
      </section>


      {/* INFORMACIÓN */}
      <section className="px-6 py-24">
        <div className="mx-auto grid max-w-6xl gap-16 md:grid-cols-3">

          {/* DESCRIPCIÓN */}
          <div className="md:col-span-2">

            <p className="text-sm font-medium uppercase tracking-[0.3em] text-green-400">
              {isSpanish ? "Proyecto" : "Project"}
            </p>

            <h2 className="mt-3 text-3xl font-bold">
              {isSpanish
                ? "Sobre el proyecto"
                : "About the project"}
            </h2>

            <p className="mt-6 leading-8 text-zinc-400">
              {isSpanish
                ? "Kirby Adventure fue desarrollado como proyecto final de curso por un equipo de tres personas. El objetivo era recrear la experiencia y las principales mecánicas del juego original utilizando Unity."
                : "Kirby Adventure was developed as a final course project by a team of three. The goal was to recreate the experience and main mechanics of the original game using Unity."}
            </p>

            <p className="mt-5 leading-8 text-zinc-400">
              {isSpanish
                ? "Durante el desarrollo trabajé principalmente en la programación y en diferentes sistemas necesarios para construir la experiencia de juego."
                : "During development, I mainly worked on programming and different systems required to build the gameplay experience."}
            </p>

          </div>


          {/* INFORMACIÓN RÁPIDA */}
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6">

            <p className="text-sm font-medium text-green-400">
              {isSpanish ? "Información" : "Information"}
            </p>

            <div className="mt-6 space-y-5 text-sm">

              <div>
                <p className="text-zinc-500">
                  {isSpanish ? "Motor" : "Engine"}
                </p>

                <p className="mt-1 font-medium">
                  Unity
                </p>
              </div>

              <div>
                <p className="text-zinc-500">
                  {isSpanish ? "Lenguaje" : "Language"}
                </p>

                <p className="mt-1 font-medium">
                  C#
                </p>
              </div>

              <div>
                <p className="text-zinc-500">
                  {isSpanish ? "Equipo" : "Team"}
                </p>

                <p className="mt-1 font-medium">
                  3 {isSpanish ? "personas" : "people"}
                </p>
              </div>

              <div>
                <p className="text-zinc-500">
                  {isSpanish ? "Tipo" : "Type"}
                </p>

                <p className="mt-1 font-medium">
                  {isSpanish ? "Proyecto académico" : "Academic project"}
                </p>
              </div>

            </div>

          </div>

        </div>
      </section>


      {/* MI TRABAJO */}
      <section className="border-t border-zinc-900 px-6 py-24">
        <div className="mx-auto max-w-6xl">

          <p className="text-sm font-medium uppercase tracking-[0.3em] text-green-400">
            {isSpanish ? "Mi trabajo" : "My work"}
          </p>

          <h2 className="mt-3 text-3xl font-bold">
            {isSpanish
              ? "¿Qué hice en el proyecto?"
              : "What did I work on?"}
          </h2>

          <p className="mt-5 max-w-3xl leading-7 text-zinc-400">
            {isSpanish
              ? "Aunque el proyecto fue desarrollado entre tres personas, la mayor parte de los sistemas de gameplay y programación fueron realizados por mí."
              : "Although the project was developed by a team of three, I was responsible for most of the gameplay systems and programming."}
          </p>


          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5">
              <p className="font-semibold">
                {isSpanish ? "Jugador" : "Player"}
              </p>

              <p className="mt-2 text-sm text-zinc-500">
                {isSpanish
                  ? "Movimiento, controles y diferentes mecánicas del personaje."
                  : "Movement, controls and different character mechanics."}
              </p>
            </div>


            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5">
              <p className="font-semibold">
                {isSpanish ? "Enemigos" : "Enemies"}
              </p>

              <p className="mt-2 text-sm text-zinc-500">
                {isSpanish
                  ? "Programación y comportamiento de los enemigos."
                  : "Enemy programming and behaviour."}
              </p>
            </div>


            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5">
              <p className="font-semibold">
                {isSpanish ? "Boss" : "Boss"}
              </p>

              <p className="mt-2 text-sm text-zinc-500">
                {isSpanish
                  ? "Sistemas y comportamiento del jefe final."
                  : "Boss systems and behaviour."}
              </p>
            </div>


            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5">
              <p className="font-semibold">
                {isSpanish ? "Animaciones" : "Animations"}
              </p>

              <p className="mt-2 text-sm text-zinc-500">
                {isSpanish
                  ? "Implementación y control de animaciones."
                  : "Animation implementation and control."}
              </p>
            </div>


            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5">
              <p className="font-semibold">
                {isSpanish ? "Entorno" : "Environment"}
              </p>

              <p className="mt-2 text-sm text-zinc-500">
                {isSpanish
                  ? "Elementos interactivos y sistemas del escenario."
                  : "Interactive elements and environment systems."}
              </p>
            </div>


            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-5">
              <p className="font-semibold">
                {isSpanish ? "Gameplay" : "Gameplay"}
              </p>

              <p className="mt-2 text-sm text-zinc-500">
                {isSpanish
                  ? "Diferentes sistemas que conectan las mecánicas del juego."
                  : "Different systems connecting the game's mechanics."}
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* GAMEPLAY */}
      <section className="border-t border-zinc-900 px-6 py-24">
        <div className="mx-auto max-w-6xl">

          <p className="text-sm font-medium uppercase tracking-[0.3em] text-green-400">
            Gameplay
          </p>

          <h2 className="mt-3 text-3xl font-bold">
            {isSpanish
              ? "Gameplay del proyecto"
              : "Project gameplay"}
          </h2>

          <p className="mt-4 max-w-2xl text-zinc-400">
            {isSpanish
              ? "Una muestra del resultado final del proyecto."
              : "A showcase of the final result of the project."}
          </p>


          {/* VIDEO GOOGLE DRIVE */}
          <div className="mt-10 overflow-hidden rounded-2xl border border-zinc-800 bg-black">

            <iframe
              src="https://drive.google.com/file/d/1pjg7MNmqe5JqMjYHhxykN2QOtz_54zH3/preview"
              className="aspect-video w-full"
              allow="autoplay"
              allowFullScreen
            />

          </div>

        </div>
      </section>


      {/* ENLACES */}
      <section className="border-t border-zinc-900 px-6 py-24">
        <div className="mx-auto max-w-6xl">

          <p className="text-sm font-medium uppercase tracking-[0.3em] text-green-400">
            {isSpanish ? "Enlaces" : "Links"}
          </p>

          <h2 className="mt-3 text-3xl font-bold">
            {isSpanish
              ? "Proyecto y código"
              : "Project and source code"}
          </h2>

          <div className="mt-8 flex flex-wrap gap-4">

            {/* GITHUB */}
            <a
              href="https://github.com/izanoideYT/kirby-Adventure.git"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-green-500 px-6 py-3 font-semibold text-black transition hover:bg-green-400"
            >
              GitHub →
            </a>


            {/* DESCARGA */}
            <a
              href="https://github.com/izanoideYT/kirby-Adventure/releases"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-zinc-700 px-6 py-3 font-semibold transition hover:border-green-400 hover:text-green-400"
            >
              {isSpanish
                ? "Descargar juego"
                : "Download game"}
            </a>

          </div>

        </div>
      </section>


      {/* VOLVER */}
      <section className="px-6 pb-16">
        <div className="mx-auto max-w-6xl">

          <a
            href="/"
            className="text-sm text-zinc-500 transition hover:text-green-400"
          >
            ← {isSpanish ? "Volver al portfolio" : "Back to portfolio"}
          </a>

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