
import ContactForm from "@/components/forms/ContactForm";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Clapperboard,
  Film,
  Megaphone,
  MonitorPlay,
  Sparkles,
  Target,
  Video,
  WandSparkles,
  Layers3,
  Lightbulb,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "Publicidad y comerciales",
    subtitle: "Marcas que merecen ser vistas.",
    description:
      "Creamos comerciales y campañas audiovisuales que convierten productos, servicios e ideas en mensajes visuales capaces de captar la atención.",
    deliverables: ["Spots publicitarios", "Videos promocionales", "Campañas digitales"],
    icon: Megaphone,
    color: "text-[#CDF920]",
  },
  {
    number: "02",
    title: "Cine y cortometrajes",
    subtitle: "Historias que cobran vida.",
    description:
      "Desarrollamos historias originales con una identidad visual definida, narrativa cinematográfica y una dirección creativa pensada para emocionar.",
    deliverables: ["Cortometrajes", "Microhistorias", "Piezas narrativas"],
    icon: Film,
    color: "text-[#B4E1AA]",
  },
  {
    number: "03",
    title: "Videos institucionales",
    subtitle: "Tu esencia, en movimiento.",
    description:
      "Comunicamos la identidad, los valores y los objetivos de empresas, instituciones y organizaciones a través de contenido audiovisual profesional.",
    deliverables: ["Videos corporativos", "Presentaciones institucionales", "Videos de proyectos"],
    icon: MonitorPlay,
    color: "text-[#19B5A4]",
  },
  {
    number: "04",
    title: "Videoclips y música",
    subtitle: "La música también se puede ver.",
    description:
      "Creamos conceptos visuales que acompañan la música y construyen experiencias audiovisuales con personalidad propia.",
    deliverables: ["Videoclips", "Visualizers", "Contenido musical"],
    icon: Video,
    color: "text-[#9D8FFF]",
  },
  {
    number: "05",
    title: "Animación y producción con IA",
    subtitle: "Imaginación sin fronteras.",
    description:
      "Exploramos herramientas de inteligencia artificial y recursos digitales para desarrollar escenas, personajes, ambientes y propuestas visuales originales.",
    deliverables: ["Videos generativos", "Animación digital", "Conceptos visuales"],
    icon: WandSparkles,
    color: "text-[#CDF920]",
  },
  {
    number: "06",
    title: "Edición y postproducción",
    subtitle: "Cada detalle cuenta.",
    description:
      "Damos el acabado final a tus materiales audiovisuales mediante montaje, ritmo, efectos, composición y tratamiento visual.",
    deliverables: ["Edición de video", "Corrección de color", "Postproducción"],
    icon: Clapperboard,
    color: "text-[#B4E1AA]",
  },
];

const advantages = [
  {
    icon: Lightbulb,
    title: "Ideas con identidad",
    description:
      "Cada proyecto comienza con un concepto creativo pensado para comunicar algo único.",
  },
  {
    icon: Layers3,
    title: "Producción digital",
    description:
      "Integramos herramientas audiovisuales y tecnologías de inteligencia artificial en nuestro proceso creativo.",
  },
  {
    icon: Target,
    title: "Comunicación estratégica",
    description:
      "Buscamos que cada imagen, escena y mensaje tenga un propósito dentro de tu proyecto.",
  },
];

const process = [
  {
    number: "01",
    title: "Te escuchamos",
    description:
      "Conocemos tu idea, tus objetivos y el público al que quieres llegar.",
  },
  {
    number: "02",
    title: "Creamos el concepto",
    description:
      "Definimos la propuesta creativa, la narrativa y la dirección visual.",
  },
  {
    number: "03",
    title: "Producimos",
    description:
      "Desarrollamos las piezas audiovisuales utilizando herramientas digitales y creativas.",
  },
  {
    number: "04",
    title: "Damos vida al resultado",
    description:
      "Perfeccionamos la producción y preparamos la entrega final de acuerdo con el proyecto.",
  },
];

const concepts = [
  {
    number: "01",
    category: "CINEMATIC CONCEPT",
    title: "Historias que inspiran.",
    description: "Una propuesta visual para explorar el lenguaje cinematográfico.",
    type: "CINE Y NARRATIVA",
    background:
      "radial-gradient(circle at 70% 25%, rgba(205,249,32,.25), transparent 30%), linear-gradient(135deg,#3E2FC0,#151529)",
  },
  {
    number: "02",
    category: "BRAND EXPERIENCE",
    title: "Marcas con identidad.",
    description: "Un concepto creativo para presentar una marca de manera memorable.",
    type: "PUBLICIDAD",
    background:
      "radial-gradient(circle at 70% 20%, rgba(25,181,164,.5), transparent 35%), linear-gradient(135deg,#123A3C,#111322)",
  },
  {
    number: "03",
    category: "AI VISUAL CREATION",
    title: "Nuevos mundos visuales.",
    description: "Exploración de escenarios y posibilidades mediante herramientas digitales.",
    type: "CREACIÓN CON IA",
    background:
      "radial-gradient(circle at 50% 40%, rgba(111,93,244,.6), transparent 40%), linear-gradient(135deg,#25204D,#090914)",
  },
  {
    number: "04",
    category: "INSTITUTIONAL STORY",
    title: "Proyectos que trascienden.",
    description: "Una propuesta audiovisual para comunicar ideas, personas e instituciones.",
    type: "INSTITUCIONAL",
    background:
      "radial-gradient(circle at 70% 25%, rgba(180,225,170,.35), transparent 35%), linear-gradient(135deg,#17443F,#101020)",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#090914] text-white">
      {/* NAVEGACIÓN */}
      <header className="fixed top-0 z-50 w-full border-b border-white/[0.08] bg-[#090914]/85 backdrop-blur-2xl">
        <nav className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          <a href="#" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#6F5DF4] text-xl font-black">
              M
            </div>
            <div>
              <p className="text-base font-black tracking-[0.14em]">
                MARIN <span className="text-[#B4E1AA]">STUDIOS</span>
              </p>
              <p className="text-[9px] tracking-[0.3em] text-white/40">
                DIGITAL PRODUCTION
              </p>
            </div>
          </a>

          <div className="hidden items-center gap-7 text-xs font-medium text-white/60 lg:flex">
            <a href="#nosotros" className="transition hover:text-[#CDF920]">Nosotros</a>
            <a href="#servicios" className="transition hover:text-[#CDF920]">Servicios</a>
            <a href="#ventajas" className="transition hover:text-[#CDF920]">Ventajas</a>
            <a href="#portafolio" className="transition hover:text-[#CDF920]">Portafolio</a>
            <a href="#proceso" className="transition hover:text-[#CDF920]">Proceso</a>
          </div>

          <a
            href="#contacto"
            className="flex items-center gap-2 rounded-full bg-[#6F5DF4] px-5 py-3 text-xs font-bold transition hover:bg-[#3E2FC0]"
          >
            Hablemos <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      {/* INICIO */}
      <section className="relative flex min-h-[760px] items-center px-5 pb-24 pt-36 sm:px-8 lg:min-h-[850px] lg:px-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_35%,rgba(111,93,244,0.23),transparent_42%),radial-gradient(ellipse_at_15%_85%,rgba(25,181,164,0.12),transparent_35%)]" />

        <div className="absolute -right-40 top-20 h-[550px] w-[550px] rounded-full border border-[#6F5DF4]/15" />
        <div className="absolute -right-20 top-36 h-[400px] w-[400px] rounded-full border border-[#19B5A4]/15" />

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#6F5DF4]/40 bg-[#6F5DF4]/10 px-4 py-2 text-[10px] font-bold tracking-[0.2em] text-[#B4E1AA]">
              <Sparkles size={14} />
              PRODUCTORA AUDIOVISUAL DIGITAL
            </div>

            <h1 className="max-w-4xl text-5xl font-black leading-[1.04] tracking-[-0.055em] sm:text-7xl lg:text-[88px]">
              Tu idea merece
              <br />
              algo más que
              <br />
              <span className="bg-gradient-to-r from-[#B4E1AA] via-[#19B5A4] to-[#6F5DF4] bg-clip-text text-transparent">
                convertirse en imagen.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-white/55 sm:text-lg">
              Creamos producciones audiovisuales que comunican, emocionan y
              conectan. Unimos creatividad, narrativa visual y tecnología para
              transformar tus ideas en experiencias que merecen ser vistas.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#servicios"
                className="flex items-center gap-3 rounded-full bg-[#CDF920] px-7 py-4 text-sm font-black text-[#101020] transition hover:-translate-y-1"
              >
                Explora nuestros servicios <ArrowUpRight size={18} />
              </a>
              <a
                href="#contacto"
                className="flex items-center gap-2 rounded-full border border-white/20 px-7 py-4 text-sm text-white/75 transition hover:border-[#B4E1AA] hover:text-white"
              >
                Cuéntanos tu idea
              </a>
            </div>

            <div className="mt-16 flex items-center gap-4 text-[10px] font-semibold tracking-[0.2em] text-white/35">
              <span className="h-px w-12 bg-[#19B5A4]" />
              IMAGINAMOS. CREAMOS. TRANSFORMAMOS.
            </div>
          </div>

          {/* COMPOSICIÓN VISUAL */}
          <div className="relative mx-auto w-full max-w-[460px]">
            <div className="absolute -inset-5 rounded-[40px] bg-gradient-to-br from-[#6F5DF4]/30 to-[#19B5A4]/10 blur-3xl" />

            <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] border border-white/15 bg-[#17172A] p-5">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(111,93,244,0.55),transparent_55%),linear-gradient(145deg,#25204D,#101020_70%)]" />
              <div className="absolute inset-5 rounded-[24px] border border-white/10" />

              <div className="relative flex h-full flex-col justify-between">
                <div className="flex items-center justify-between text-[9px] font-semibold tracking-[0.25em] text-white/45">
                  <span>MARIN STUDIOS</span>
                  <span>001 / MOTION</span>
                </div>

                <div className="flex flex-col items-center">
                  <div className="relative flex h-48 w-48 items-center justify-center rounded-full border border-[#B4E1AA]/40">
                    <div className="absolute inset-3 rounded-full border border-[#6F5DF4]" />
                    <div className="absolute inset-7 rounded-full border border-white/15" />
                    <Clapperboard size={76} strokeWidth={1} className="text-[#CDF920]" />
                  </div>

                  <h2 className="mt-9 text-center text-4xl font-black tracking-[0.1em]">
                    CREATE
                    <span className="block text-[#B4E1AA]">WITHOUT LIMITS</span>
                  </h2>

                  <p className="mt-4 text-center text-[9px] tracking-[0.25em] text-white/40">
                    ART · TECHNOLOGY · STORYTELLING
                  </p>
                </div>

                <div className="flex items-end justify-between">
                  <p className="max-w-[180px] text-xs leading-6 text-white/45">
                    Una nueva forma de imaginar y producir contenido audiovisual.
                  </p>
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#CDF920] text-[#101020]">
                    <ArrowUpRight size={21} />
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-5 -left-5 rounded-2xl border border-white/10 bg-[#17172A] px-5 py-4 shadow-2xl">
              <p className="text-[9px] tracking-widest text-white/40">OUR CREATIVE WORLD</p>
              <p className="mt-1 text-sm font-bold text-[#B4E1AA]">Powered by imagination.</p>
            </div>
          </div>
        </div>

        <a href="#nosotros" className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[10px] tracking-widest text-white/35 md:flex">
          DESCUBRE MÁS <ArrowDown size={14} />
        </a>
      </section>

      {/* NOSOTROS */}
      <section id="nosotros" className="border-t border-white/[0.08] px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2">
          <div>
            <p className="text-[10px] font-bold tracking-[0.3em] text-[#19B5A4]">01 / NOSOTROS</p>
            <h2 className="mt-6 text-4xl font-black leading-tight tracking-tight sm:text-6xl">
              No se trata
              <br />
              solamente de
              <br />
              <span className="text-[#B4E1AA]">crear videos.</span>
            </h2>
            <p className="mt-7 max-w-md text-lg leading-8 text-white/45">
              Se trata de encontrar la manera correcta de contar una historia.
            </p>
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-lg leading-9 text-white/65">
              <strong className="text-white">MARIN STUDIOS</strong> es una
              productora audiovisual digital dedicada al desarrollo de
              contenidos creativos para marcas, empresas, instituciones y
              proyectos independientes.
            </p>
            <p className="mt-5 leading-8 text-white/45">
              Integramos dirección creativa, narrativa visual, edición y
              herramientas de inteligencia artificial para explorar nuevas
              formas de producir y comunicar. Nuestro objetivo es convertir
              cada concepto en una propuesta audiovisual con identidad,
              intención y personalidad.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              {["Creatividad", "Innovación", "Narrativa visual", "Tecnología", "Identidad"].map((item) => (
                <span key={item} className="rounded-full border border-white/15 px-4 py-2 text-xs text-white/65">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SERVICIOS */}
      <section id="servicios" className="bg-[#101020] px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-[10px] font-bold tracking-[0.3em] text-[#19B5A4]">02 / SERVICIOS</p>
              <h2 className="mt-5 text-4xl font-black tracking-tight sm:text-6xl">
                Ideas que toman
                <span className="text-[#6F5DF4]"> forma.</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-7 text-white/45">
              Desde una primera idea hasta una producción terminada:
              desarrollamos propuestas audiovisuales pensadas para cada
              necesidad y objetivo.
            </p>
          </div>

          <div className="mt-16 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.number}
                  className="group flex flex-col rounded-3xl border border-white/[0.08] bg-white/[0.025] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#6F5DF4]/60 hover:bg-[#6F5DF4]/[0.07] sm:p-8"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold tracking-widest text-white/30">
                      {service.number} / 06
                    </span>
                    <Icon className={service.color} size={29} strokeWidth={1.5} />
                  </div>

                  <h3 className="mt-10 text-2xl font-bold">{service.title}</h3>
                  <p className={`mt-2 text-sm font-semibold ${service.color}`}>
                    {service.subtitle}
                  </p>
                  <p className="mt-4 flex-1 text-sm leading-7 text-white/45">
                    {service.description}
                  </p>

                  <div className="mt-7 border-t border-white/10 pt-5">
                    <p className="mb-3 text-[9px] font-bold tracking-[0.2em] text-white/30">
                      LO QUE PODEMOS DESARROLLAR
                    </p>
                    <ul className="space-y-2">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-xs text-white/60">
                          <Check size={13} className={service.color} />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href="#contacto"
                    className="mt-7 flex items-center justify-between border-t border-white/10 pt-5 text-xs font-bold text-white/50 transition group-hover:text-[#CDF920]"
                  >
                    Solicitar información
                    <ArrowUpRight size={17} />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* VENTAJAS */}
      <section id="ventajas" className="px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-[10px] font-bold tracking-[0.3em] text-[#19B5A4]">03 / NUESTRA PROPUESTA</p>
            <h2 className="mt-5 text-4xl font-black tracking-tight sm:text-6xl">
              Creatividad con
              <span className="text-[#B4E1AA]"> propósito.</span>
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-8 text-white/45">
              Cada proyecto necesita algo diferente. Por eso combinamos
              pensamiento creativo, herramientas digitales y una visión
              audiovisual enfocada en el mensaje que quieres transmitir.
            </p>
          </div>

          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {advantages.map((item, index) => {
              const Icon = item.icon;

              return (
                <article key={item.title} className="border-t border-white/15 pt-7">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#6F5DF4]/15 text-[#B4E1AA]">
                    <Icon size={23} strokeWidth={1.5} />
                  </div>
                  <p className="mt-7 text-xs tracking-widest text-white/30">
                    0{index + 1} / MARIN STUDIOS
                  </p>
                  <h3 className="mt-4 text-2xl font-bold">{item.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-white/45">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* PORTAFOLIO */}
      <section id="portafolio" className="bg-[#101020] px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <p className="text-[10px] font-bold tracking-[0.3em] text-[#19B5A4]">04 / PORTAFOLIO</p>

          <div className="mt-5 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <h2 className="text-4xl font-black tracking-tight sm:text-6xl">
              El universo de
              <br />
              <span className="text-[#B4E1AA]">nuestras ideas.</span>
            </h2>
            <p className="max-w-sm text-sm leading-7 text-white/45">
              Una mirada a las posibilidades creativas que podemos explorar
              juntos. Estas composiciones son conceptos de presentación, no
              proyectos de clientes.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {concepts.map((concept) => (
              <article
                key={concept.number}
                className="group relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-3xl border border-white/10 p-8 sm:p-10"
              >
                <div
                  className="absolute inset-0 transition duration-700 group-hover:scale-110"
                  style={{ background: concept.background }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090914]/80 via-transparent to-transparent" />

                <div className="relative flex items-center justify-between">
                  <span className="rounded-full border border-white/25 px-4 py-2 text-[9px] font-semibold tracking-widest">
                    {concept.category}
                  </span>
                  <ArrowUpRight size={21} />
                </div>

                <div className="relative">
                  <p className="text-[10px] font-bold tracking-widest text-[#CDF920]">
                    {concept.number} / {concept.type}
                  </p>
                  <h3 className="mt-3 text-3xl font-black sm:text-4xl">
                    {concept.title}
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-6 text-white/60">
                    {concept.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-6 text-center text-[10px] leading-6 text-white/30">
            Conceptos visuales de presentación. El portafolio se actualizará
            con producciones propias a medida que estén disponibles.
          </p>
        </div>
      </section>

      {/* PROCESO */}
      <section id="proceso" className="px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <p className="text-[10px] font-bold tracking-[0.3em] text-[#19B5A4]">05 / PROCESO CREATIVO</p>
          <h2 className="mt-5 text-4xl font-black tracking-tight sm:text-6xl">
            De tu idea al
            <span className="text-[#6F5DF4]"> resultado.</span>
          </h2>
          <p className="mt-6 max-w-xl text-sm leading-7 text-white/45">
            Trabajamos con un proceso organizado para que conozcas cada etapa
            y sepas cómo avanza tu proyecto.
          </p>

          <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((item) => (
              <article key={item.number} className="border-t border-white/15 pt-6">
                <span className="text-sm font-bold text-[#19B5A4]">{item.number}</span>
                <h3 className="mt-8 text-2xl font-bold">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-white/45">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACTO */}
      <section id="contacto" className="px-5 py-24 sm:px-8 lg:px-10 lg:py-32">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-gradient-to-br from-[#3E2FC0] via-[#6F5DF4] to-[#19B5A4] p-7 sm:p-12 lg:p-16">
          <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full border border-white/20" />
          <div className="absolute -right-10 -top-20 h-72 w-72 rounded-full border border-white/20" />

          <div className="relative grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div>
              <p className="text-[10px] font-bold tracking-[0.3em] text-white/65">
                06 / HABLEMOS DE TU PROYECTO
              </p>

              <h2 className="mt-7 text-4xl font-black leading-tight tracking-tight sm:text-6xl">
                Tu próxima gran idea comienza aquí.
              </h2>

              <p className="mt-6 max-w-xl text-base leading-8 text-white/75">
                ¿Tienes una marca que presentar, una historia que contar o un
                proyecto que necesita una identidad audiovisual? Queremos
                conocerlo.
              </p>

              <div className="mt-10 space-y-4 text-sm text-white/80">
                <p className="flex items-center gap-3">
                  <Check size={17} /> Cuéntanos qué tienes en mente.
                </p>
                <p className="flex items-center gap-3">
                  <Check size={17} /> Conversemos sobre tu propuesta.
                </p>
                <p className="flex items-center gap-3">
                  <Check size={17} /> Construyamos una idea juntos.
                </p>
              </div>
            </div>

            <div className="rounded-3xl border border-white/15 bg-[#090914]/35 p-5 backdrop-blur-xl sm:p-8">
              <h3 className="mb-2 text-2xl font-bold">Cuéntanos tu proyecto</h3>
              <p className="mb-7 text-sm leading-6 text-white/55">
                Completa el formulario y nos pondremos en contacto contigo.
              </p>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-5 py-10 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 sm:flex-row sm:items-center">
          <div>
            <p className="text-lg font-black tracking-[0.14em]">
              MARIN <span className="text-[#B4E1AA]">STUDIOS</span>
            </p>
            <p className="mt-2 text-xs text-white/35">
              Productora audiovisual digital.
            </p>
          </div>

          <p className="text-xs text-white/35">
            © {new Date().getFullYear()} MARIN STUDIOS. Todos los derechos reservados.
          </p>

          <p className="text-[10px] font-bold tracking-widest text-[#19B5A4]">
            IMAGINAMOS. CREAMOS. TRANSFORMAMOS.
          </p>
        </div>
      </footer>
    </main>
  );
}
