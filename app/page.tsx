export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      
      {/* PORTADA */}
<section className="relative min-h-screen overflow-hidden px-6">

  {/* NAVEGACIÓN */}
  <nav className="mx-auto flex max-w-6xl items-center justify-between py-8">

    <a
      href="#"
      className="text-xl font-bold tracking-tight"
    >
    <span className="text-green-400">Izan Navarrete Garcia</span>
    </a>

    <div className="hidden gap-8 text-sm text-zinc-400 sm:flex">
      <a
        href="#projects"
        className="transition hover:text-green-400"
      >
        Proyectos
      </a>

      <a
        href="#about"
        className="transition hover:text-green-400"
      >
        Sobre mí
      </a>

      <a
        href="#contact"
        className="transition hover:text-green-400"
      >
        Contacto
      </a>
    </div>

  </nav>


  {/* CONTENIDO PRINCIPAL */}
  <div className="mx-auto flex min-h-[calc(100vh-100px)] max-w-6xl items-center">

    <div className="max-w-3xl">

      <p className="mb-5 flex items-center gap-3 text-sm font-medium uppercase tracking-[0.3em] text-green-400">
        <span className="h-px w-8 bg-green-400"></span>
        Game Developer
      </p>

      <h1 className="text-5xl font-bold leading-tight tracking-tight sm:text-7xl">
        Creo videojuegos
        <br />
        y sistemas
        <span className="text-green-400"> interactivos.</span>
      </h1>

      <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-400">
        Programador de videojuegos apasionado por crear
        mecánicas, sistemas y experiencias interactivas.
      </p>

      <div className="mt-10 flex flex-wrap gap-4">

        <a
          href="#projects"
          className="rounded-lg bg-green-500 px-6 py-3 font-semibold text-black transition hover:bg-green-400"
        >
          Ver proyectos
        </a>

        <a
          href="#about"
          className="rounded-lg border border-zinc-700 px-6 py-3 font-semibold transition hover:border-green-400 hover:text-green-400"
        >
          Sobre mí
        </a>

      </div>

    </div>

  </div>


  {/* DETALLE VERDE */}
  <div className="pointer-events-none absolute -right-40 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-green-500/10 blur-3xl"></div>

</section>

{/* PROYECTOS */}
<section id="projects" className="px-6 py-32">
  <div className="mx-auto max-w-6xl">

    <p className="text-sm font-medium uppercase tracking-[0.3em] text-green-400">
      Portfolio
    </p>

    <h2 className="mt-3 text-4xl font-bold sm:text-5xl">
      Proyectos destacados
    </h2>

    <p className="mt-4 max-w-2xl text-zinc-400">
      Una selección de proyectos en los que he trabajado,
      centrados en programación y desarrollo de videojuegos.
    </p>


    <div className="mt-12 grid gap-6 md:grid-cols-2">


      {/* PROYECTO 1 */}
      <article className="group overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/50 transition hover:-translate-y-1 hover:border-green-400">

        {/* IMAGEN */}
        <div className="h-64 overflow-hidden bg-zinc-900">
          <img
            src="/projects/proyecto-01.jpg"
            alt="Captura de Proyecto 01"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
        </div>

        {/* INFORMACIÓN */}
        <div className="p-6">

          <p className="text-sm text-green-400">
            Unity · C#
          </p>

          <h3 className="mt-2 text-2xl font-bold">
            Proyecto 01
          </h3>

          <p className="mt-4 leading-7 text-zinc-400">
            Descripción de tu primer videojuego y de los
            sistemas que has programado.
          </p>

          <div className="mt-6 flex gap-3">

            <a
              href="/projects/proyecto-01"
              className="rounded-lg bg-green-500 px-4 py-2 text-sm font-semibold text-black transition hover:bg-green-400"
            >
              Ver proyecto
            </a>

            <button className="rounded-lg border border-zinc-700 px-4 py-2 text-sm transition hover:border-green-400 hover:text-green-400">
              GitHub
            </button>

          </div>

        </div>

      </article>


      {/* PROYECTO 2 */}
      <article className="group overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/50 transition hover:-translate-y-1 hover:border-green-400">

        {/* IMAGEN */}
        <div className="h-64 overflow-hidden bg-zinc-900">
          <img
            src="/projects/proyecto-02.jpg"
            alt="Captura de Proyecto 02"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </div>

        {/* INFORMACIÓN */}
        <div className="p-6">

          <p className="text-sm text-green-400">
            Unreal Engine · C++
          </p>

          <h3 className="mt-2 text-2xl font-bold">
            Proyecto 02
          </h3>

          <p className="mt-4 leading-7 text-zinc-400">
            Descripción de tu segundo videojuego y de las
            tecnologías utilizadas.
          </p>

          <div className="mt-6 flex gap-3">

            <button className="rounded-lg bg-green-500 px-4 py-2 text-sm font-semibold text-black transition hover:bg-green-400">
              Ver proyecto
            </button>

            <button className="rounded-lg border border-zinc-700 px-4 py-2 text-sm transition hover:border-green-400 hover:text-green-400">
              GitHub
            </button>

          </div>

        </div>

      </article>


    </div>
  </div>
</section>


      {/* SOBRE MÍ */}
      <section id="about" className="border-t border-zinc-900 px-6 py-32">
        <div className="mx-auto max-w-6xl">
          
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-green-400">
            Sobre mí
          </p>

          <h2 className="mt-3 text-4xl font-bold sm:text-5xl">
            Game Developer
          </h2>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-400">
            Soy un desarrollador de videojuegos apasionado por la
            programación, el diseño de sistemas y la creación de
            experiencias interactivas.
          </p>

        </div>
      </section>


      {/* TECNOLOGÍAS */}
      <section className="border-t border-zinc-900 px-6 py-24">
        <div className="mx-auto max-w-6xl">
          
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-green-400">
            Tecnologías
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <span className="rounded-lg border border-zinc-800 px-4 py-2">
              C#
            </span>

            <span className="rounded-lg border border-zinc-800 px-4 py-2">
              C++
            </span>

            <span className="rounded-lg border border-zinc-800 px-4 py-2">
              Unity
            </span>

            <span className="rounded-lg border border-zinc-800 px-4 py-2">
              Unreal Engine
            </span>

            <span className="rounded-lg border border-zinc-800 px-4 py-2">
              Git
            </span>
          </div>

        </div>
      </section>


      {/* CONTACTO */}
<section
  id="contact"
  className="border-t border-zinc-900 px-6 py-32 text-center"
>
  <p className="text-sm font-medium uppercase tracking-[0.3em] text-green-400">
    Contacto
  </p>

  <h2 className="mt-3 text-4xl font-bold">
    ¿Hablamos?
  </h2>

  <p className="mx-auto mt-4 max-w-xl text-zinc-400">
    Puedes encontrarme en GitHub, LinkedIn o contactar
    conmigo por correo electrónico.
  </p>
</section>


      {/* FOOTER */}
      <footer className="border-t border-zinc-900 px-6 py-8 text-center text-sm text-zinc-500">
        © 2026 Tu Nombre. Todos los derechos reservados.
      </footer>

    </main>
  );
}