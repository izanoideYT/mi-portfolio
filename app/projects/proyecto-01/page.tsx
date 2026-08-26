export default function ProjectPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white">

      {/* NAVEGACIÓN */}
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-8">
        <a
          href="/"
          className="text-xl font-bold transition hover:text-green-400"
        >
          ← Volver
        </a>

        <span className="text-sm text-zinc-500">
          Proyecto 01
        </span>
      </nav>


      {/* CABECERA */}
      <section className="px-6 pb-20 pt-16">
        <div className="mx-auto max-w-6xl">

          <p className="text-sm font-medium uppercase tracking-[0.3em] text-green-400">
            Unity · C# · Proyecto académico
          </p>

          <h1 className="mt-4 text-5xl font-bold tracking-tight sm:text-7xl">
            Kirby Adventure
          </h1>

          <p className="mt-6 max-w-3xl text-xl leading-8 text-zinc-400">
            Recreación académica de Kirby Adventure desarrollada
            como proyecto final de curso junto a un equipo de tres
            desarrolladores.
          </p>

        </div>
      </section>


      {/* GAMEPLAY */}
      <section className="px-6">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900">

          <div className="aspect-video w-full">

            <iframe
              src="https://drive.google.com/file/d/1pjg7MNmqe5JqMjYHhxykN2QOtz_54zH3/preview"
              className="h-full w-full"
              allow="autoplay"
              allowFullScreen
              title="Gameplay de Kirby Adventure"
            />

          </div>

        </div>
      </section>


      {/* INFORMACIÓN DEL PROYECTO */}
      <section className="px-6 py-24">
        <div className="mx-auto grid max-w-6xl gap-16 md:grid-cols-3">

          {/* DESCRIPCIÓN */}
          <div className="md:col-span-2">

            <p className="text-sm font-medium uppercase tracking-[0.3em] text-green-400">
              Sobre el proyecto
            </p>

            <h2 className="mt-3 text-3xl font-bold">
              ¿Qué es este proyecto?
            </h2>

            <p className="mt-6 leading-8 text-zinc-400">
              Este proyecto consiste en una recreación académica de
              Kirby Adventure, desarrollada como trabajo final de curso.
              El objetivo fue reproducir las principales mecánicas,
              sistemas y experiencias del juego original.
            </p>

            <p className="mt-4 leading-8 text-zinc-400">
              El proyecto fue desarrollado por un equipo de tres personas.
              Mi principal responsabilidad estuvo centrada en la programación,
              las animaciones y el desarrollo de gran parte de los sistemas
              del juego.
            </p>

          </div>


          {/* DATOS DEL PROYECTO */}
          <div>

            <p className="text-sm font-medium uppercase tracking-[0.3em] text-green-400">
              Información
            </p>

            <div className="mt-6 space-y-5">

              <div>
                <p className="text-sm text-zinc-500">
                  Motor
                </p>

                <p className="mt-1 font-medium">
                  Unity
                </p>
              </div>


              <div>
                <p className="text-sm text-zinc-500">
                  Lenguaje
                </p>

                <p className="mt-1 font-medium">
                  C#
                </p>
              </div>


              <div>
                <p className="text-sm text-zinc-500">
                  Rol
                </p>

                <p className="mt-1 font-medium">
                  Game Programmer
                </p>
              </div>


              <div>
                <p className="text-sm text-zinc-500">
                  Equipo
                </p>

                <p className="mt-1 font-medium">
                  3 desarrolladores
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
            Programación
          </p>

          <h2 className="mt-3 text-3xl font-bold">
            Mi trabajo en el proyecto
          </h2>

          <p className="mt-6 max-w-3xl leading-8 text-zinc-400">
            Como Game Programmer del equipo, participé en gran parte
            del desarrollo técnico del videojuego, desde la programación
            del jugador y los enemigos hasta los sistemas de gameplay,
            animaciones y jefes.
          </p>


          <div className="mt-10 grid gap-6 md:grid-cols-2">


            {/* PLAYER */}
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 transition hover:border-green-400">

              <p className="text-sm text-green-400">
                01
              </p>

              <h3 className="mt-2 text-xl font-bold">
                Player Controller
              </h3>

              <p className="mt-3 leading-7 text-zinc-400">
                Desarrollo de la programación del personaje,
                incluyendo movimiento, controles, interacción
                y comportamiento durante el gameplay.
              </p>

            </div>


            {/* ENEMIGOS */}
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 transition hover:border-green-400">

              <p className="text-sm text-green-400">
                02
              </p>

              <h3 className="mt-2 text-xl font-bold">
                Enemigos
              </h3>

              <p className="mt-3 leading-7 text-zinc-400">
                Programación de enemigos, sus comportamientos,
                interacciones con el jugador y lógica necesaria
                para sus diferentes acciones.
              </p>

            </div>


            {/* BOSS */}
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 transition hover:border-green-400">

              <p className="text-sm text-green-400">
                03
              </p>

              <h3 className="mt-2 text-xl font-bold">
                Boss
              </h3>

              <p className="mt-3 leading-7 text-zinc-400">
                Desarrollo de la lógica del jefe, sus ataques,
                comportamiento y sistemas necesarios para
                controlar el enfrentamiento.
              </p>

            </div>


            {/* ANIMACIONES */}
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 transition hover:border-green-400">

              <p className="text-sm text-green-400">
                04
              </p>

              <h3 className="mt-2 text-xl font-bold">
                Animaciones
              </h3>

              <p className="mt-3 leading-7 text-zinc-400">
                Implementación y programación de las animaciones
                necesarias para el jugador, enemigos y diferentes
                elementos del juego.
              </p>

            </div>


            {/* SISTEMAS */}
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 transition hover:border-green-400">

              <p className="text-sm text-green-400">
                05
              </p>

              <h3 className="mt-2 text-xl font-bold">
                Sistemas de gameplay
              </h3>

              <p className="mt-3 leading-7 text-zinc-400">
                Desarrollo de diferentes sistemas necesarios para
                conectar las mecánicas, personajes, enemigos y
                elementos del juego.
              </p>

            </div>


            {/* ENTORNO */}
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 transition hover:border-green-400">

              <p className="text-sm text-green-400">
                06
              </p>

              <h3 className="mt-2 text-xl font-bold">
                Entorno e interacción
              </h3>

              <p className="mt-3 leading-7 text-zinc-400">
                Desarrollo de la lógica necesaria para diferentes
                elementos del escenario y sus interacciones con
                el jugador.
              </p>

            </div>

          </div>

        </div>
      </section>


      {/* TECNOLOGÍAS */}
      <section className="border-t border-zinc-900 px-6 py-24">
        <div className="mx-auto max-w-6xl">

          <p className="text-sm font-medium uppercase tracking-[0.3em] text-green-400">
            Tecnologías
          </p>

          <h2 className="mt-3 text-3xl font-bold">
            Herramientas utilizadas
          </h2>

          <div className="mt-8 flex flex-wrap gap-3">

            <span className="rounded-lg border border-zinc-800 px-4 py-2">
              Unity
            </span>

            <span className="rounded-lg border border-zinc-800 px-4 py-2">
              C#
            </span>

            <span className="rounded-lg border border-zinc-800 px-4 py-2">
              Git
            </span>

            <span className="rounded-lg border border-zinc-800 px-4 py-2">
              GitHub
            </span>

          </div>

        </div>
      </section>


     {/* ENLACES */}
        <section className="border-t border-zinc-900 px-6 py-24">
        <div className="mx-auto max-w-6xl text-center">

            <p className="text-sm font-medium uppercase tracking-[0.3em] text-green-400">
            Proyecto
            </p>

            <h2 className="mt-3 text-3xl font-bold">
            Juega al proyecto
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-zinc-400">
            Puedes descargar la versión jugable para Windows
            o consultar el código fuente del proyecto.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">

            {/* DESCARGAR BUILD */}
            <a
                href="https://github.com/a23izanavgar-ctrl/Kirby_adventure_Final/releases/tag/v1.0"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-green-500 px-6 py-3 font-semibold text-black transition hover:bg-green-400"
            >
                ▶ Descargar juego
            </a>

            {/* GITHUB */}
            <a
                href="https://github.com/a23izanavgar-ctrl/Kirby_adventure_Final"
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
      <footer className="border-t border-zinc-900 px-6 py-8 text-center text-sm text-zinc-500">
        © 2026 Izan Navarrete Garcia
      </footer>

    </main>
  );
}