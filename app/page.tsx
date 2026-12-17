import Image from "next/image";

import {
  CountUp,
  Magnetic,
  MotionRoot,
  ScrollProgress,
  Spotlight,
  Tilt,
  Timeline,
} from "./_components/motion";

import kosDashboard from "@/public/projects/kosmates-dashboard.jpg";
import pkmDashboard from "@/public/projects/puskesmas-dashboard.jpg";

const contact = {
  email: "fahrulakbar16@gmail.com",
  whatsapp: "https://wa.me/6287892354377",
  github: "https://github.com/fahrulakbar16",
  location: "Samarinda, Kalimantan Timur",
  pdf: "/Portofolio%20Muhammad%20Fahrul%20Akbar%20(1).pdf",
};

const stats = [
  { value: "4+", label: "tahun pengalaman sebagai developer" },
  { value: "2", label: "aplikasi live dipakai pengguna nyata" },
  { value: "5", label: "integrasi API: BPJS, PCare, SATUSEHAT, Midtrans, Google" },
  { value: "~40%", label: "rilis lebih cepat lewat CI/CD" },
];

type Project = {
  index: string;
  meta: string;
  title: string;
  body: string;
  highlights: string[];
  tech: string[];
  image: typeof kosDashboard;
  alt: string;
  badge: { label: string; live?: boolean };
  link?: { href: string; label: string };
  note?: string;
  reverse?: boolean;
};

const projects: Project[] = [
  {
    index: "01",
    meta: "Proyek freelance · Dikerjakan sendiri",
    title: "KosMates — Aplikasi Manajemen Kos",
    body: "Satu sistem untuk pemilik dan pengelola kos: cek ketersediaan kamar, booking, check-in, pembayaran sewa penuh atau cicilan lewat Midtrans, sampai laporan pemasukan, pengeluaran, dan bagi hasil pemilik.",
    highlights: [
      "Mengelola ±30 kamar dalam multi-cluster properti",
      "Pembayaran online Midtrans, penuh atau cicilan",
      "Dashboard laba bersih & tingkat hunian real-time",
    ],
    tech: ["Laravel", "Inertia.js", "Vue.js", "MySQL", "Midtrans"],
    image: kosDashboard,
    alt: "Dashboard pengelola KosMates",
    badge: { label: "Live · app.kosmates.com", live: true },
    link: { href: "https://app.kosmates.com/", label: "Kunjungi app.kosmates.com" },
  },
  {
    index: "02",
    meta: "PT Mahakarya Inovasi Bangsa · Fullstack Developer",
    title: "Sistem Informasi Puskesmas & RME",
    body: "Rekam medis elektronik untuk puskesmas, terhubung ke BPJS Kesehatan, PCare, dan SATUSEHAT Kemenkes. Saya mengerjakan pendaftaran pasien, modul apoteker, serta seluruh bridging-nya.",
    highlights: [
      "Validasi kepesertaan & kirim data pelayanan ke BPJS",
      "Sinkronisasi kunjungan pasien dengan PCare",
      "Pengiriman rekam medis ke platform SATUSEHAT",
    ],
    tech: ["Bridging BPJS", "PCare", "SATUSEHAT", "Laravel"],
    image: pkmDashboard,
    alt: "Dashboard sistem informasi puskesmas",
    badge: { label: "Terintegrasi BPJS · SATUSEHAT" },
    note: "Nama klien dan data pasien disamarkan.",
    reverse: true,
  },
];

/* Condensed from "Pengalaman Kerja" in the CV; the puskesmas work comes from the portfolio PDF. */
const experience = [
  {
    period: "Apr 2025 – Des 2026",
    role: "Fullstack Developer",
    company: "PT Mahakarya Inovasi Bangsa",
    points: [
      "Membangun sistem manajemen perusahaan dan sistem informasi puskesmas secara end-to-end, dari analisis kebutuhan bisnis hingga rilis.",
      "Mengembangkan fitur inti back-end Laravel, RESTful API untuk integrasi aplikasi mobile, dan antarmuka responsif dengan Vue.js.",
      "Mengimplementasikan Login by Google (OAuth / SSO) serta bridging BPJS, PCare, dan SATUSEHAT.",
    ],
    tech: ["Laravel", "Vue.js", "RESTful API", "Google OAuth"],
  },
  {
    period: "Jul 2024 – Mar 2025",
    role: "Backend Developer",
    company: "PT Nongki Kreasi Bangsa",
    points: [
      "Memigrasikan layanan dari PHP ke Java/Spring Boot untuk meningkatkan skalabilitas dan maintainability.",
      "Menerapkan CI/CD dengan GitLab CI yang mempercepat rilis fitur hingga sekitar 40%, serta mengintegrasikan Midtrans Payment Gateway.",
      "Mengembangkan dashboard performa untuk 100+ pengguna aktif dan RESTful API dengan JWT/OAuth yang didokumentasikan di Swagger.",
    ],
    tech: ["Spring Boot", "GitLab CI", "Midtrans", "Swagger"],
  },
  {
    period: "Jul 2022 – Jul 2024",
    role: "Backend Developer",
    company: "Rakryan",
    points: [
      "Mengembangkan aplikasi web dan RESTful API dengan Laravel, termasuk autentikasi JWT/OAuth.",
      "Merancang struktur database dengan ERD, melakukan code review, serta menerapkan unit dan integration testing.",
      "Mengelola deployment, pembaruan fitur, dan security patch di staging dan production dengan Clean Architecture dalam Agile Scrum.",
    ],
    tech: ["Laravel", "JWT / OAuth", "Testing", "Agile Scrum"],
  },
  {
    period: "Feb – Agu 2019",
    role: "Magang IT Support",
    company: "Alfath Teknologi Kreatif",
    points: [
      "Membantu integrasi RESTful API dengan CodeIgniter 3 dan autentikasi berbasis JWT.",
      "Mengembangkan prototype aplikasi Android (Kotlin) untuk sistem pelayanan kesehatan dan terlibat dalam pengembangan ERP.",
      "Menyusun dokumentasi teknis, ERD, dan timeline proyek bersama tim developer.",
    ],
    tech: ["CodeIgniter", "Kotlin", "JWT"],
  },
];

const icons = {
  server: (
    <>
      <rect x="3" y="4" width="18" height="7" rx="2" />
      <rect x="3" y="13" width="18" height="7" rx="2" />
      <path d="M7 7.5h.01M7 16.5h.01" />
    </>
  ),
  layout: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18M9 20V9" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="5.5" rx="8" ry="2.5" />
      <path d="M4 5.5v6c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5v-6M4 11.5v6c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5v-6" />
    </>
  ),
  pipeline: (
    <>
      <circle cx="6" cy="6" r="2.5" />
      <circle cx="18" cy="18" r="2.5" />
      <path d="M6 8.5v3a4 4 0 0 0 4 4h5.5M15 12.5l3 3-3 3" />
    </>
  ),
  plug: (
    <>
      <path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0z" />
      <path d="M12 17v4" />
    </>
  ),
  sparkles: (
    <>
      <path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z" />
      <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" />
    </>
  ),
  layers: (
    <>
      <path d="M12 3 2 8l10 5 10-5-10-5z" />
      <path d="m2 13 10 5 10-5M2 17.5l10 5 10-5" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.2a6.5 6.5 0 0 1 3.5 5.8" />
    </>
  ),
};

/* Taken from the "Keterampilan" section of the CV. */
const skills: { area: string; icon: keyof typeof icons; items: string[] }[] = [
  {
    area: "Backend",
    icon: "server",
    items: ["PHP", "Laravel", "CodeIgniter", "Java", "Spring Boot", "RESTful API", "JWT", "OAuth / SSO"],
  },
  {
    area: "Frontend",
    icon: "layout",
    items: ["Vue.js", "React.js", "JavaScript", "HTML", "CSS", "Bootstrap", "jQuery", "Ajax"],
  },
  {
    area: "Database",
    icon: "database",
    items: ["MySQL", "SQL", "PostgreSQL (dasar)", "Perancangan ERD"],
  },
  {
    area: "DevOps & Kualitas",
    icon: "pipeline",
    items: [
      "GitLab CI (CI/CD)",
      "Git",
      "Unit & integration testing",
      "Code review",
      "Deployment staging & production",
    ],
  },
  {
    area: "Tools & Integrasi",
    icon: "plug",
    items: ["Swagger / OpenAPI", "Postman", "Midtrans Payment Gateway"],
  },
  {
    area: "AI Tools",
    icon: "sparkles",
    items: ["Claude", "ChatGPT", "GitHub Copilot"],
  },
  {
    area: "Konsep",
    icon: "layers",
    items: ["Clean Architecture", "Clean Code", "OOP", "MVC", "Agile Scrum"],
  },
  {
    area: "Soft Skill",
    icon: "users",
    items: [
      "Problem solving",
      "Analisis teknis",
      "Komunikasi",
      "Kolaborasi lintas fungsi",
      "Manajemen waktu",
    ],
  },
];

const btnPrimary =
  "inline-flex items-center gap-2 rounded-lg bg-accent px-[22px] py-3.5 font-semibold text-white shadow-[0_10px_24px_-12px_rgba(30,58,138,0.7)] hover:bg-accent-dark";
const btnSecondary =
  "inline-flex items-center gap-2 rounded-lg border border-line-strong bg-white px-[22px] py-3.5 font-semibold text-ink hover:border-ink";

const tabs: { href: string; label: string; icon: React.ReactNode }[] = [
  {
    href: "#top",
    label: "Beranda",
    icon: <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" />,
  },
  {
    href: "#proyek",
    label: "Proyek",
    icon: (
      <>
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      </>
    ),
  },
  {
    href: "#pengalaman",
    label: "Karier",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
  },
  {
    href: "#keahlian",
    label: "Keahlian",
    icon: <path d="m8 9-4 3 4 3M16 9l4 3-4 3M14 5l-4 14" />,
  },
  {
    href: "#kontak",
    label: "Kontak",
    icon: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
  },
];

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as React.CSSProperties;

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <div
      className={`flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.08em] ${
        light ? "text-blue-200" : "text-accent"
      }`}
    >
      <span className={`h-px w-6 ${light ? "bg-blue-200/60" : "bg-accent/50"}`} />
      {children}
    </div>
  );
}

function Icon({ children, className = "size-5" }: { children: React.ReactNode; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {children}
    </svg>
  );
}

const githubPath =
  "M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22";

export default function Home() {
  return (
    <div className="min-h-screen bg-paper pb-[calc(5.5rem+env(safe-area-inset-bottom))] text-ink sm:pb-0">
      <MotionRoot />

      <header className="sticky top-0 z-20 border-b border-line bg-paper/85 backdrop-blur-md">
        <ScrollProgress />
        <nav className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-3 px-5 py-3 sm:px-6 sm:py-4">
          <a href="#top" className="group flex items-center gap-2.5 font-display text-xl font-bold text-ink">
            <span className="grid size-8 place-items-center rounded-lg bg-accent text-sm text-white transition-transform group-hover:rotate-[-8deg]">
              FA
            </span>
            <span>
              fahrul<span className="text-accent">.</span>akbar
            </span>
          </a>
          <div className="hidden flex-wrap gap-1 text-[15px] font-medium sm:flex">
            <a href="#proyek" data-nav-link className="px-3.5 py-3 text-body hover:text-ink">
              Proyek
            </a>
            <a href="#pengalaman" data-nav-link className="px-3.5 py-3 text-body hover:text-ink">
              Pengalaman
            </a>
            <a href="#keahlian" data-nav-link className="px-3.5 py-3 text-body hover:text-ink">
              Keahlian
            </a>
            <Magnetic href="#kontak" className="rounded-lg bg-accent px-4 py-3 text-white hover:bg-accent-dark">
              Hubungi Saya
            </Magnetic>
          </div>
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <Spotlight id="top" className="overflow-hidden">
          <div aria-hidden className="dot-grid absolute inset-0 -z-10" />
          <div
            aria-hidden
            className="absolute -top-40 right-[-10%] -z-10 size-[520px] rounded-full bg-accent/10 blur-3xl"
          />
          <div className="mx-auto flex max-w-[1120px] flex-wrap items-center gap-10 px-5 pt-10 pb-14 sm:gap-12 sm:px-6 sm:pt-24 sm:pb-20">
            <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-6">
              <div
                data-reveal
                className="inline-flex items-center gap-2 self-start rounded-full border border-line-strong bg-white/80 px-3 py-1.5 text-sm text-body backdrop-blur"
              >
                <Icon className="size-4 text-accent">
                  <path d="M12 21s-7-5.6-7-11a7 7 0 1 1 14 0c0 5.4-7 11-7 11z" />
                  <circle cx="12" cy="10" r="2.5" />
                </Icon>
                Fullstack Developer · <span className="sm:hidden">Samarinda</span>
                <span className="hidden sm:inline">{contact.location}</span>
              </div>
              <h1
                data-reveal
                style={delay(80)}
                className="font-display text-[40px] leading-[1.05] font-bold tracking-[-0.02em] sm:text-[64px]"
              >
                Muhammad Fahrul Akbar
              </h1>
              <p
                data-reveal
                style={delay(160)}
                className="max-w-[600px] text-lg leading-relaxed text-body sm:text-xl"
              >
                Fullstack Developer dengan pengalaman lebih dari 4 tahun membangun aplikasi web dan
                sistem internal menggunakan{" "}
                <strong className="text-ink">Laravel, Spring Boot, Vue.js, dan React.js</strong> —
                mulai dari analisis kebutuhan bisnis, RESTful API, dan integrasi payment gateway
                hingga CI/CD dan deployment production.
              </p>
              <div data-reveal style={delay(240)} className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
                <Magnetic href="#proyek" className={`${btnPrimary} col-span-2 justify-center sm:col-span-1`}>
                  Lihat Proyek
                  <Icon className="size-4">
                    <path d="M12 5v14M5 12l7 7 7-7" />
                  </Icon>
                </Magnetic>
                <Magnetic
                  href={contact.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${btnSecondary} justify-center whitespace-nowrap`}
                >
                  <Icon className="size-4 sm:hidden">
                    <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
                  </Icon>
                  <span className="sm:hidden">Portofolio</span>
                  <span className="hidden sm:inline">Unduh Portofolio</span>
                </Magnetic>
                <Magnetic
                  href={contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-line-strong bg-white px-4 py-3.5 font-semibold text-ink hover:text-accent sm:border-transparent sm:bg-transparent sm:px-[22px]"
                >
                  <Icon>
                    <path d={githubPath} />
                  </Icon>
                  GitHub
                </Magnetic>
              </div>
            </div>

            <div className="grid min-w-0 flex-[1_1_360px] grid-cols-2 gap-3 sm:gap-4">
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  data-reveal
                  style={delay(200 + i * 90)}
                  className={`lift rounded-2xl border border-line bg-white/90 p-4 backdrop-blur sm:p-6 ${
                    i % 2 === 1 ? "sm:translate-y-6" : ""
                  }`}
                >
                  <div className="font-display text-[32px] font-bold text-accent sm:text-[44px]">
                    <CountUp value={s.value} />
                  </div>
                  <div className="mt-1 text-sm leading-snug text-muted sm:text-[15px]">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </Spotlight>

        {/* Projects */}
        <section id="proyek" className="scroll-mt-16 border-t border-line bg-white">
          <div className="mx-auto flex max-w-[1120px] flex-col gap-16 sm:gap-20 px-5 py-16 sm:px-6 sm:py-24">
            <div data-reveal className="flex flex-wrap items-end justify-between gap-6">
              <div className="flex flex-col gap-3">
                <Eyebrow>Proyek Pilihan</Eyebrow>
                <h2 className="font-display text-[34px] leading-[1.15] font-bold tracking-[-0.01em] sm:text-[44px]">
                  Aplikasi yang sudah dipakai sungguhan
                </h2>
              </div>
              <p className="max-w-sm text-body">
                Dua sistem produksi — dari analisis kebutuhan, desain database, sampai deployment.
              </p>
            </div>

            {projects.map((p) => (
              <article
                key={p.index}
                className={`flex items-center gap-10 lg:gap-14 ${
                  p.reverse ? "flex-wrap-reverse lg:flex-row-reverse lg:flex-nowrap" : "flex-wrap lg:flex-nowrap"
                }`}
              >
                <div data-reveal className="relative min-w-0 flex-[1_1_560px]">
                  <div
                    aria-hidden
                    className={`absolute -inset-4 -z-0 rounded-[28px] bg-gradient-to-br from-chip to-paper ${
                      p.reverse ? "rotate-[1.5deg]" : "rotate-[-1.5deg]"
                    }`}
                  />
                  <Tilt className="overflow-hidden rounded-2xl border border-line bg-card shadow-[0_24px_50px_-28px_rgba(17,24,39,0.45)]">
                    <Image
                      src={p.image}
                      alt={p.alt}
                      placeholder="blur"
                      sizes="(min-width: 1024px) 620px, 100vw"
                      className="block h-auto w-full"
                    />
                  </Tilt>
                  <div className="absolute -bottom-4 left-6 inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-2 text-sm font-medium shadow-[0_10px_30px_-12px_rgba(17,24,39,0.35)]">
                    {p.badge.live ? (
                      <span className="pulse relative size-2 rounded-full bg-green-600" />
                    ) : (
                      <Icon className="size-4 text-accent">
                        <path d="M20 6 9 17l-5-5" />
                      </Icon>
                    )}
                    {p.badge.label}
                  </div>
                </div>

                <div data-reveal style={delay(120)} className="flex min-w-0 flex-[1_1_400px] flex-col gap-4">
                  <div className="flex items-center gap-3">
                    <span className="font-display text-sm font-bold text-accent">{p.index}</span>
                    <span className="h-px w-8 bg-line-strong" />
                    <span className="text-sm text-muted">{p.meta}</span>
                  </div>
                  <h3 className="font-display text-[30px] leading-[1.2] font-bold sm:text-[32px]">{p.title}</h3>
                  <p className="text-[17px] leading-relaxed text-body">{p.body}</p>
                  <ul className="flex flex-col gap-2.5">
                    {p.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-3 text-[15px] text-ink">
                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-chip text-accent">
                          <Icon className="size-3">
                            <path d="M20 6 9 17l-5-5" />
                          </Icon>
                        </span>
                        {h}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-chip px-3 py-1.5 text-sm font-medium text-accent transition-colors hover:bg-accent hover:text-white"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  {p.link && (
                    <a
                      href={p.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 self-start py-3 font-semibold text-accent hover:text-accent-dark"
                    >
                      {p.link.label}
                      <Icon className="size-4 transition-transform group-hover:translate-x-1">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </Icon>
                    </a>
                  )}
                  {p.note && <p className="text-sm text-muted">{p.note}</p>}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section id="pengalaman" className="scroll-mt-16 border-t border-line">
          <div className="mx-auto flex max-w-[1120px] flex-wrap gap-12 px-5 py-16 sm:px-6 sm:py-24">
            <div data-reveal className="flex min-w-0 flex-[1_1_280px] flex-col gap-3 lg:sticky lg:top-28 lg:self-start">
              <Eyebrow>Pengalaman</Eyebrow>
              <h2 className="font-display text-[34px] leading-[1.15] font-bold sm:text-[44px]">
                Perjalanan karier
              </h2>
              <div className="mt-3 flex items-start gap-3 rounded-2xl border border-line bg-white p-5">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-chip text-accent">
                  <Icon>
                    <path d="M22 10 12 5 2 10l10 5 10-5z" />
                    <path d="M6 12v5c3 2 9 2 12 0v-5" />
                  </Icon>
                </span>
                <div>
                  <div className="font-display font-bold">S1 Teknik Informatika</div>
                  <div className="text-sm leading-relaxed text-muted">
                    Universitas Islam Negeri Maulana Malik Ibrahim Malang · 2016–2023
                  </div>
                </div>
              </div>
            </div>

            <Timeline>
              {experience.map((e, i) => (
                <li
                  key={e.company}
                  data-step
                  data-reveal
                  style={delay(i * 90)}
                  className="group relative pb-10 pl-10 last:pb-0"
                >
                  <span className="timeline-dot absolute top-1.5 left-0 size-4 rounded-full border-2 border-line-strong bg-paper" />
                  <div className="rounded-2xl border border-transparent p-5 transition-colors group-hover:border-line group-hover:bg-white sm:-mt-5 sm:-ml-5">
                    <div className="text-sm font-medium text-muted">{e.period}</div>
                    <h3 className="mt-1 font-display text-xl font-bold">
                      {e.role} <span className="text-accent">· {e.company}</span>
                    </h3>
                    <ul className="mt-3 flex flex-col gap-2">
                      {e.points.map((pt) => (
                        <li key={pt} className="flex gap-3 text-[15px] leading-relaxed text-body">
                          <span className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-accent/60" />
                          {pt}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {e.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-md bg-chip px-2 py-1 text-xs font-medium text-accent"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </li>
              ))}
            </Timeline>
          </div>
        </section>

        {/* Skills */}
        <section id="keahlian" className="scroll-mt-16 border-y border-line bg-white">
          <div className="mx-auto flex max-w-[1120px] flex-col gap-10 px-5 py-16 sm:px-6 sm:py-24">
            <div data-reveal className="flex flex-col gap-3">
              <Eyebrow>Keahlian</Eyebrow>
              <h2 className="font-display text-[34px] leading-[1.15] font-bold sm:text-[44px]">
                Teknologi yang saya pakai
              </h2>
            </div>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4">
              {skills.map((s, i) => (
                <div
                  key={s.area}
                  data-reveal
                  style={delay(i * 90)}
                  className="lift group rounded-2xl border border-line bg-paper p-6"
                >
                  <span className="grid size-11 place-items-center rounded-xl bg-white text-accent shadow-sm ring-1 ring-line transition-colors group-hover:bg-accent group-hover:text-white">
                    <Icon>{icons[s.icon]}</Icon>
                  </span>
                  <h3 className="mt-5 mb-3 font-display text-lg font-bold">{s.area}</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {s.items.map((it) => (
                      <span key={it} className="rounded-md border border-line bg-white px-2 py-1 text-sm text-body">
                        {it}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="kontak" className="scroll-mt-16 px-5 py-16 sm:px-6 sm:py-24">
          <div data-reveal className="mx-auto max-w-[1120px]">
            <Spotlight
              className="overflow-hidden rounded-3xl bg-accent px-6 py-16 text-center text-white sm:px-12 sm:py-20 [--spot:rgba(255,255,255,0.12)]"
            >
              <div aria-hidden className="dot-grid-light absolute inset-0 -z-10 opacity-60" />
              <div
                aria-hidden
                className="absolute -bottom-32 left-1/2 -z-10 h-64 w-[640px] -translate-x-1/2 rounded-full bg-blue-400/30 blur-3xl"
              />
              <div className="mx-auto flex max-w-[760px] flex-col items-center gap-5">
                <Eyebrow light>Kontak</Eyebrow>
                <h2 className="font-display text-[34px] leading-[1.15] font-bold sm:text-5xl">
                  Sedang mencari developer untuk tim Anda?
                </h2>
                <p className="max-w-[600px] text-lg leading-relaxed text-blue-100">
                  Saya terbuka untuk posisi Fullstack, Backend, atau Web Developer, dan bersedia
                  relokasi.
                </p>
                <div className="mt-3 flex flex-wrap justify-center gap-3">
                  <Magnetic
                    href={`mailto:${contact.email}`}
                    className="inline-flex items-center gap-2 rounded-lg bg-white px-[22px] py-3.5 font-semibold break-all text-accent hover:bg-blue-50"
                  >
                    <Icon className="size-4">
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="m3 7 9 6 9-6" />
                    </Icon>
                    {contact.email}
                  </Magnetic>
                  <Magnetic
                    href={contact.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-[22px] py-3.5 font-semibold text-white hover:border-white hover:bg-white/10"
                  >
                    WhatsApp
                  </Magnetic>
                  <Magnetic
                    href={contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-[22px] py-3.5 font-semibold text-white hover:border-white hover:bg-white/10"
                  >
                    <Icon className="size-4">
                      <path d={githubPath} />
                    </Icon>
                    GitHub
                  </Magnetic>
                </div>
              </div>
            </Spotlight>
          </div>
        </section>
      </main>

      {/* Mobile bottom navigation */}
      <nav
        aria-label="Navigasi"
        className="fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-30 rounded-2xl border border-line bg-white/90 shadow-[0_12px_40px_-12px_rgba(17,24,39,0.35)] backdrop-blur-md sm:hidden"
      >
        <ul className="grid grid-cols-5">
          {tabs.map((t) => (
            <li key={t.href}>
              <a
                href={t.href}
                data-tab-link
                className="flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium text-muted"
              >
                <span className="tab-icon grid h-7 w-12 place-items-center rounded-full">
                  <Icon className="size-5">{t.icon}</Icon>
                </span>
                {t.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-3 p-6 text-sm text-muted">
          <span>© 2026 Muhammad Fahrul Akbar · {contact.location}</span>
          <a href="#top" className="group inline-flex items-center gap-1.5 hover:text-accent">
            Kembali ke atas
            <Icon className="size-4 transition-transform group-hover:-translate-y-0.5">
              <path d="M12 19V5M5 12l7-7 7 7" />
            </Icon>
          </a>
        </div>
      </footer>
    </div>
  );
}
