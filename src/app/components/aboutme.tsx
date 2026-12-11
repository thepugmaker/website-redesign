import type { ReactNode } from 'react';
import pfpimage from '../images/pfpimage.jpeg';

function Card({
  title,
  className = '',
  children,
}: {
  title: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      className={`rounded-2xl border border-violet-300/15 bg-white/[0.04] p-6 ${className}`}
    >
      <h2 className="text-base font-bold leading-snug text-white">{title}</h2>
      <div className="mt-3 space-y-3 text-sm font-medium leading-relaxed text-white/65">
        {children}
      </div>
    </section>
  );
}

const linkCard =
  'group flex items-start justify-between gap-4 rounded-xl border border-violet-300/20 bg-black/30 px-4 py-3 ' +
  'text-white transition-colors hover:border-transparent hover:bg-gradient-to-r hover:from-violet-500 hover:to-blue-500 ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 focus-visible:ring-offset-2 focus-visible:ring-offset-black';

const contactLink =
  'block rounded-xl border border-white/25 bg-black/25 px-4 py-3 text-sm font-bold text-white underline underline-offset-4 ' +
  'decoration-white/40 transition-colors hover:bg-white hover:text-indigo-700 hover:decoration-indigo-700 ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-600';

const chip =
  'rounded-md border border-violet-300/25 bg-violet-500/10 px-2.5 py-1 text-xs font-bold text-white';

function SkillRow({ label, items }: { label: string; items: string[] }) {
  return (
    <div>
      <dt className="text-xs font-medium text-white/50">{label}</dt>
      <dd className="mt-2 flex flex-wrap gap-2">
        {items.map((item) => (
          <span key={item} className={chip}>
            {item}
          </span>
        ))}
      </dd>
    </div>
  );
}

const contacts = [
  { href: 'mailto:contact@mrpugpug.com', label: 'contact@mrpugpug.com' },
  { href: 'https://discord.com/users/mr.pugpug', label: 'Discord: mr.pugpug' },
  { href: 'https://github.com/thepugmaker', label: 'Github: thepugmaker' },
  { href: 'https://www.youtube.com/@mrpugpug', label: 'YouTube: mrpugpug' },
];

export default function AboutMe() {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 pb-6 pt-6 font-mono text-white sm:px-6">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
        <header className="flex flex-col items-start gap-6 rounded-3xl bg-gradient-to-br from-violet-600 via-indigo-600 to-blue-500 p-6 text-white sm:flex-row sm:items-center sm:p-8 md:col-span-12">
          <img
            src={pfpimage.src}
            alt="Logo"
            className="h-32 w-32 shrink-0 rounded-full border-4 border-white/90 object-cover"
          />
          <p className="text-xl font-bold leading-snug sm:text-3xl sm:leading-tight">
            I'm a Software Developer, CAD designer, Robot Programmer, and IT professional.
          </p>
        </header>

        <Card title="Software Wise" className="md:col-span-5">
          <p>I create websites, software, and games.</p>
          <div className="grid gap-3 pt-1">
            <a
              href="https://codexflow.mrpugpug.com"
              target="_blank"
              rel="noopener noreferrer"
              className={linkCard}
            >
              <span>Codexflow a documentation template I created</span>
            </a>
            <a
              href="https://modrinth.com"
              target="_blank"
              rel="noopener noreferrer"
              className={linkCard}
            >
              <span>Day Countr a Minecraft mod I made to test fabric development</span>
            </a>
          </div>
        </Card>

        <Card
          title="I do things server-side, including setting up and managing servers."
          className="md:col-span-7"
        >
          <p>
            This website is hosted on Vercel (So is the Codexflow Documentation), So I have
            experience using user friendly hosting platforms with serverless functions.
          </p>
          <p>
            I run a self-hosted server for testing things which using Ubuntu Server LTS and
            Docker.
          </p>
          <p>
            I use Cloudflare for Domain registration and DNS management, I use Zero Trust on
            Cloudflare for locking websites behind logins, I also use Cloudflare workers for
            serverless functions.
          </p>
        </Card>

        <Card
          title="I manage Google Workspace accounts and services, along side other cloud-based tools and platforms."
          className="md:col-span-12"
        >
          <ul className="grid gap-3 sm:grid-cols-2">
            {[
              'I have experience with Google Workspace - I can manage users, applications, groups, and other services that Google Workspace provides.',
              'Cloudflare is what I use to register this domain and manage all DNS records - I also manage Cloudflare workers and Cloudflare access servers.',
              'Github I use to host and manage my code repositories - Everything code related I do is on there either public or private.',
              'I use Azure Cloud services for hosting and managing applications and backends.',
            ].map((line) => (
              <li
                key={line}
                className="rounded-xl border border-violet-300/15 bg-black/30 p-4 text-white/80"
              >
                {line}
              </li>
            ))}
          </ul>
        </Card>

        <Card
          title="I am currently in the First Tech Challenge (FTC) Program."
          className="md:col-span-5"
        >
          <p>I do programming and IT management on a First Tech Challenge (FTC) team.</p>
          <p>
            As the BioBuzz season goes on I plan to help other teams with programming needs if
            help is needed.
          </p>
          <p>
            For CAD designing I do not do major tasks as its not my role nor a skill I have much
            of.
          </p>
        </Card>

        <Card title="Other CAD things I do." className="md:col-span-7">
          <p>
            I create small things and fun stuff but I don't do big projects, my skill is more in
            managing Fusion 360 Hubs.
          </p>
          <p>I do know how to design working parts and moving objects in Fusion 360.</p>
          <img
            src="/images/cad/battlebot2026.png"
            alt="Fusion 360 battlebot 2026"
            className="mt-2 h-auto w-full rounded-xl border border-violet-300/15 bg-black/30"
          />
        </Card>

        <Card title="Programming skills I have experience with." className="md:col-span-7">
          <dl className="space-y-5 pt-1">
            <SkillRow
              label="Web development"
              items={['React', 'Tailwind css', 'HTML and CSS', 'NextJS', 'Typescript']}
            />
            <SkillRow label="Software development" items={['.NET', 'C++', 'Java']} />
            <SkillRow
              label="Game development"
              items={['Unity (C#)', 'Unreal Engine (C++/Blueprint)', 'Roblox Studio (LUA)']}
            />
          </dl>
        </Card>

        <Card title="Operating Systems" className="md:col-span-5">
          <p>
            I have experience with various operating systems including Windows, Linux (Ubuntu,
            Arch, Kubuntu, Fedora, Debian), and macOS.
          </p>
          <p>
            I've used all of these as a daily driver before for months so I'm comfortable with
            Linux in server and desktop environments.
          </p>
          <p>
            Right now I daily drive a Macbook Air M5 running macOS. I also have a extra Windows
            11/Linux computer using dual boot.
          </p>
        </Card>

        <footer className="rounded-3xl bg-gradient-to-tr from-blue-500 via-indigo-600 to-violet-600 p-6 text-white md:col-span-12">
          <h2 className="text-lg font-bold leading-snug sm:text-xl">
            Here are my contact links &amp; social media profiles.
          </h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {contacts.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={contactLink}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </footer>
      </div>
    </div>
  );
} 