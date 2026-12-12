import {
  ArrowDown,
  ArrowRight,
  BedDouble,
  BookOpen,
  Building2,
  CalendarClock,
  ChartColumn,
  CircleCheck,
  Clock,
  FlaskConical,
  HeartPulse,
  Info,
  LayoutDashboard,
  Puzzle,
  ReceiptText,
  UserRound,
  Users,
  Wallet,
  BellRing,
  ClipboardList,
  HardDrive,
  IdCard,
  UtensilsCrossed,
  BookOpenText,
} from "lucide-react";
import Link from "next/link";
import { Fragment } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { hms, hmsUpcoming, products, productsIntro, type Product, type ProductIcon, type ProductStatus, type UpcomingIcon } from "@/data/products";

const capabilityIcons: Record<ProductIcon, typeof Building2> = {
  organization: Building2,
  patient: UserRound,
  opd: CalendarClock,
  billing: ReceiptText,
  student: Users,
  membership: IdCard,
  payment: Wallet,
  dues: BellRing,
  dashboard: LayoutDashboard,
  reports: ChartColumn,
  orders: ClipboardList,
  menu: BookOpenText,
  offline: HardDrive,
};

const productIcons: Record<Product["icon"], typeof Building2> = {
  healthcare: HeartPulse,
  library: BookOpen,
  restaurant: UtensilsCrossed,
};

const stageStyles: Record<ProductStatus["stage"], string> = {
  available: "border-emerald-600/25 bg-emerald-50 text-emerald-800",
  development: "border-amber-600/25 bg-amber-50 text-amber-800",
  upcoming: "border-slate-300 bg-slate-50 text-slate-700",
};

const upcomingIcons: Record<UpcomingIcon, typeof Building2> = {
  ipd: BedDouble,
  investigation: FlaskConical,
  modules: Puzzle,
};

const focusRing = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2";

function StatusBadge({ status }: Readonly<{ status: ProductStatus }>) {
  return <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${stageStyles[status.stage]}`}>{status.label}</span>;
}

// Display-only until a destination is configured through `demoHref` in data/products.ts.
function DemoButton({ product }: Readonly<{ product: Product }>) {
  const className = `group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand to-brand-deep px-7 py-3.5 font-semibold text-white shadow-lg shadow-brand/25 transition duration-300 hover:shadow-xl hover:shadow-brand/35 ${focusRing}`;
  const label = `Request a demo of ${product.shortName}`;
  const content = <>
    Request a Demo
    <ArrowRight size={18} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
  </>;
  if (product.demoHref) return <a href={product.demoHref} aria-label={label} className={className}>{content}</a>;
  return <button type="button" aria-label={label} data-demo-product={product.id} className={className}>{content}</button>;
}

function CheckList({ items, className = "" }: Readonly<{ items: readonly string[]; className?: string }>) {
  return <ul className={`space-y-2.5 ${className}`}>
    {items.map((item) => <li key={item} className="flex gap-2.5 text-[15px] leading-6 text-slate-600">
      <CircleCheck size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-brand" />
      <span>{item}</span>
    </li>)}
  </ul>;
}

function ProductSection({ product, number, className }: Readonly<{ product: Product; number: string; className: string }>) {
  const Icon = productIcons[product.icon];
  const wide = product.capabilities.length > 4;
  return <section id={product.id} aria-labelledby={`${product.id}-title`} className={`scroll-mt-20 py-20 sm:py-24 ${className}`}>
    <div className="mx-auto max-w-6xl px-5 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-14">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-accent text-white shadow-md shadow-brand/20">
              <Icon size={22} aria-hidden="true" />
            </span>
            <span className="text-xs font-bold tracking-[0.18em] text-slate-500 uppercase">Product {number}</span>
            <span className="rounded-full border border-brand/20 bg-brand/5 px-3 py-1 text-xs font-semibold text-brand">{product.category}</span>
            <StatusBadge status={product.status} />
          </div>
          <h2 id={`${product.id}-title`} className="mt-6 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{product.name}</h2>
          <p className="mt-4 text-xl font-semibold text-brand sm:text-2xl">{product.headline}</p>
          <div className="mt-5 space-y-4">
            {product.description.map((paragraph) => <p key={paragraph} className="text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">{paragraph}</p>)}
          </div>
          <p className="mt-5 text-sm leading-6 text-slate-600"><span className="font-semibold text-slate-900">Availability:</span> {product.status.detail}</p>
          <div className="mt-8"><DemoButton product={product} /></div>
        </div>

        <aside aria-labelledby={`${product.id}-audience`} className="self-start rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-7">
          <h3 id={`${product.id}-audience`} className="text-xs font-bold tracking-[0.18em] text-slate-500 uppercase">Built for</h3>
          <CheckList items={product.audience} className="mt-4" />
        </aside>
      </div>

      <div className="mt-16">
        <h3 className="text-2xl font-bold tracking-tight text-slate-900">{product.capabilitiesTitle}</h3>
        <ul className={`mt-8 grid gap-5 ${wide ? "sm:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2"}`}>
          {product.capabilities.map((capability) => {
            const CapabilityIcon = capabilityIcons[capability.icon];
            return <li key={capability.title} className="flex flex-col rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-7">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
                  <CapabilityIcon size={20} aria-hidden="true" />
                </span>
                <h4 className="text-lg font-bold text-slate-900">{capability.title}</h4>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-500">{capability.summary}</p>
              <CheckList items={capability.items} className="mt-5 border-t border-slate-100 pt-5" />
            </li>;
          })}
        </ul>
        {product.scopeNote && <p className="mt-6 flex gap-2.5 rounded-2xl border border-slate-200/80 bg-mist px-4 py-3.5 text-sm leading-6 text-slate-600">
          <Info size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-brand" />
          <span>{product.scopeNote}</span>
        </p>}
      </div>

      <div className="mt-16 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-10">
        <h3 className="text-2xl font-bold tracking-tight text-slate-900">Business benefits</h3>
        <CheckList items={product.benefits} className="mt-6 grid gap-x-10 sm:grid-cols-2 sm:space-y-0 sm:gap-y-3.5" />
      </div>
    </div>
  </section>;
}

function UpcomingModules() {
  return <section id="hms-upcoming-modules" aria-labelledby="hms-upcoming-title" className="relative scroll-mt-20 overflow-hidden bg-ink py-20 sm:py-24">
    <div className="mx-auto max-w-6xl px-5 lg:px-8">
      <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-sky-300 uppercase">
        <Clock size={14} aria-hidden="true" />
        {hms.shortName} · {hmsUpcoming.eyebrow}
      </p>
      <h2 id="hms-upcoming-title" className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-4xl">{hmsUpcoming.title}</h2>
      <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">{hmsUpcoming.description}</p>
      <ul className="mt-12 grid gap-5 md:grid-cols-3">
        {hmsUpcoming.modules.map((module) => {
          const ModuleIcon = upcomingIcons[module.icon];
          return <li key={module.title} className="flex flex-col rounded-3xl border border-dashed border-white/25 bg-white/5 p-6 sm:p-7">
            <div className="flex items-center justify-between gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-sky-300">
                <ModuleIcon size={20} aria-hidden="true" />
              </span>
              <span className="rounded-full border border-sky-300/30 bg-sky-300/10 px-3 py-1 text-xs font-semibold tracking-wide text-sky-200 uppercase">Planned</span>
            </div>
            <h3 className="mt-5 text-lg font-bold text-white">{module.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-300">{module.description}</p>
          </li>;
        })}
      </ul>
    </div>
  </section>;
}

export function ProductsPage() {
  return <>
    <SiteHeader />
    <main className="bg-white">

    <section aria-labelledby="products-title" className="bg-gradient-to-b from-mist via-white to-white pt-20 pb-16 sm:pt-28 sm:pb-20">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-brand/20 bg-brand/5 px-4 py-1.5 text-xs font-semibold tracking-[0.2em] text-brand uppercase">{productsIntro.eyebrow}</span>
          <h1 id="products-title" className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">{productsIntro.title}</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">{productsIntro.description}</p>
        </div>

        <h2 className="sr-only">Product overview</h2>
        <ul className="mt-14 grid gap-5 lg:grid-cols-3">
          {products.map((product) => {
            const Icon = productIcons[product.icon];
            return <li key={product.id} className="flex flex-col rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-accent text-white shadow-md shadow-brand/20">
                <Icon size={22} aria-hidden="true" />
              </span>
              <StatusBadge status={product.status} />
            </div>
            <p className="mt-6 text-xs font-bold tracking-[0.16em] text-slate-500 uppercase">{product.category}</p>
            <h3 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">{product.shortName}</h3>
            <p className="mt-3 flex-1 text-base leading-7 text-slate-600">{product.summary}</p>
            <a href={`#${product.id}`} className={`mt-6 inline-flex items-center gap-1.5 self-start rounded-full text-sm font-semibold text-brand transition hover:text-brand-deep ${focusRing}`}>
              Explore {product.shortName}
              <ArrowDown size={16} aria-hidden="true" />
            </a>
          </li>;
          })}
        </ul>
      </div>
    </section>

    {products.map((product, index) => <Fragment key={product.id}>
      <ProductSection product={product} number={String(index + 1).padStart(2, "0")} className={index % 2 === 0 ? "border-t border-slate-200/80 bg-white" : "bg-mist"} />
      {product.id === hms.id && <UpcomingModules />}
    </Fragment>)}

    <section aria-labelledby="custom-title" className={`py-20 ${products.length % 2 === 0 ? "bg-white" : "bg-mist"}`}>
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-5 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <div>
          <h2 id="custom-title" className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Need software built around your business?</h2>
          <p className="mt-3 max-w-xl text-base leading-7 text-slate-600">Beyond our products, our team designs and builds custom software, automation, and cloud solutions.</p>
        </div>
        <Link href="/#contact" className={`inline-flex shrink-0 items-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3.5 font-semibold text-slate-900 transition duration-300 hover:border-brand hover:text-brand ${focusRing}`}>
          Start a conversation
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </section>

    </main>
    <SiteFooter />
  </>;
}
