/**
 * Header Component — Yani Pro Services & Travel
 * Compact navigation with service disclosures and service-only search UI.
 */
import { useState, useRef, useEffect } from "react";
import type { FormEvent } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Search, ChevronDown, ArrowRight, FileText, Globe, Building2, Calculator, Scale, Stamp, Languages } from "lucide-react";
import { searchServices } from "@/lib/searchData";
import type { SearchResult } from "@/lib/searchData";

const serviceLinks = [
  { href: "/migratorio-uscis", label: "Migratorio USCIS", icon: FileText, desc: "Formularios, peticiones, ajuste de estatus" },
  { href: "/extranjeria-espana", label: "Extranjería España", icon: Globe, desc: "Residencia, nacionalidad, arraigo" },
  { href: "/consulado-cubano", label: "Consulado Cubano", icon: Building2, desc: "Pasaportes, poderes, legalizaciones" },
  { href: "/taxes", label: "Taxes", icon: Calculator, desc: "Impuestos personales y de negocio" },
  { href: "/mociones-pro-se", label: "Mociones Pro Se", icon: Scale, desc: "Documentación para representación propia" },
  { href: "/notary-public", label: "Notary Public & Apostillas", icon: Stamp, desc: "Notarización y apostillas internacionales" },
  { href: "/traduccion-certificada", label: "Traducción Certificada ATA", icon: Languages, desc: "Traducciones para USCIS y trámites migratorios" },
];

const mainNavLinks = [
  { href: "/sobre-mi", label: "Sobre mí" },
  { href: "/contacto", label: "Contacto" },
];

const moreNavLinks = [
  { href: "/testimonios", label: "Testimonios" },
  { href: "/faq", label: "FAQ" },
  { href: "/consulta-pagada", label: "Agendar cita" },
];

const focusClass = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#001A5E]";
const navClass = `nav-link inline-flex min-h-[44px] items-center rounded-lg px-3 py-2 text-sm font-semibold no-underline transition-colors duration-200 motion-reduce:transition-none hover:bg-[#F5F7FB] hover:text-[#001A5E] ${focusClass}`;
const iconButtonClass = `inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#001A5E]/15 bg-[#FFFFFF] text-[#001A5E] transition-colors duration-200 motion-reduce:transition-none hover:bg-[#F5F7FB] ${focusClass}`;

// Presentation filtering only: the shared dataset and article routes remain intact.
const visibleSearchResults = (query: string) =>
  searchServices(query).filter((result) => result.category !== "Blog");

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [location, navigate] = useLocation();
  const headerRef = useRef<HTMLElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const servicesTriggerRef = useRef<HTMLButtonElement>(null);
  const mobileTriggerRef = useRef<HTMLButtonElement>(null);
  const mobileServicesTriggerRef = useRef<HTMLButtonElement>(null);
  const searchTriggerRef = useRef<HTMLButtonElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const closeNavigation = () => {
    setMobileOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
    setSearchOpen(false);
  };

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
    setSearchOpen(false);
    setSearchQuery("");
    setSearchResults([]);
  }, [location]);

  useEffect(() => {
    if (searchOpen) searchInputRef.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    const handleOutside = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!dropdownRef.current?.contains(target)) setServicesOpen(false);
      if (!headerRef.current?.contains(target)) {
        setMobileOpen(false);
        setMobileServicesOpen(false);
        setSearchOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (searchOpen) {
        event.preventDefault();
        setSearchOpen(false);
        searchTriggerRef.current?.focus();
      } else if (servicesOpen) {
        event.preventDefault();
        setServicesOpen(false);
        servicesTriggerRef.current?.focus();
      } else if (mobileOpen) {
        event.preventDefault();
        setMobileOpen(false);
        setMobileServicesOpen(false);
        mobileTriggerRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", handleOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("pointerdown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [mobileOpen, servicesOpen, searchOpen]);

  // Close hidden disclosures when crossing the desktop breakpoint.
  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const handleBreakpoint = () => {
      const activeElement = document.activeElement;
      if (media.matches && mobileOpen && headerRef.current?.contains(activeElement)) {
        servicesTriggerRef.current?.focus();
      } else if (!media.matches && servicesOpen && dropdownRef.current?.contains(activeElement)) {
        mobileTriggerRef.current?.focus();
      }
      setMobileOpen(false);
      setMobileServicesOpen(false);
      setServicesOpen(false);
    };
    media.addEventListener("change", handleBreakpoint);
    return () => media.removeEventListener("change", handleBreakpoint);
  }, [mobileOpen, servicesOpen]);

  const handleSearchInput = (value: string) => {
    setSearchQuery(value);
    setSearchResults(value.trim() ? visibleSearchResults(value) : []);
  };

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const results = visibleSearchResults(searchQuery);
    setSearchResults(results);
    if (results.length > 0) {
      closeNavigation();
      setSearchQuery("");
      setSearchResults([]);
      navigate(results[0].url);
    }
  };

  const handleResultClick = () => {
    closeNavigation();
    setSearchQuery("");
    setSearchResults([]);
  };

  const isServiceActive = location === "/servicios" || location === "/servicios-migratorios" || serviceLinks.some((service) => service.href === location);
  const linkClass = (href: string) => `${navClass} ${location === href ? "bg-[#F5F7FB] text-[#001A5E]" : "text-[#526077]"}`;

  return (
    <header ref={headerRef} className="site-header sticky top-0 z-50 border-b border-[#001A5E]/10 bg-[#FFFFFF] text-[#101828] font-['Plus_Jakarta_Sans']">
      <div className="site-header-inner mx-auto flex h-[80px] w-full max-w-[1200px] items-center justify-between gap-3 px-4 sm:px-6 lg:gap-4">
        <Link href="/" onClick={closeNavigation} className={`site-header-logo flex min-h-[48px] min-w-0 shrink-0 items-center rounded-lg no-underline ${focusClass}`}>
          <img
            src="/manus-storage/yani-logo_5cfe67f9.png"
            alt="Yani Pro Services & Travel"
            decoding="async"
            className="h-12 w-auto max-w-[180px] object-contain sm:max-w-[200px]"
          />
        </Link>

        <nav aria-label="Navegación principal" className="site-header-nav hidden items-center gap-0.5 lg:flex">
          <Link href="/" aria-current={location === "/" ? "page" : undefined} onClick={closeNavigation} className={linkClass("/")}>Inicio</Link>
          <div
            ref={dropdownRef}
            className="site-header-services relative"
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setServicesOpen(false);
            }}
          >
            <button
              ref={servicesTriggerRef}
              type="button"
              aria-expanded={servicesOpen}
              aria-controls="desktop-service-links"
              onClick={() => {
                setServicesOpen(!servicesOpen);
                setSearchOpen(false);
              }}
              className={`${navClass} gap-1.5 ${isServiceActive ? "bg-[#F5F7FB] text-[#001A5E]" : "text-[#526077]"}`}
            >
              Servicios
              <ChevronDown aria-hidden="true" size={15} className={`transition-transform duration-200 motion-reduce:transition-none ${servicesOpen ? "rotate-180" : ""}`} />
            </button>
            <div id="desktop-service-links" hidden={!servicesOpen} className="site-header-dropdown absolute left-0 top-full mt-3 w-[360px] max-w-[calc(100vw-2rem)] rounded-2xl border border-[#001A5E]/10 bg-[#FFFFFF] p-2 shadow-[0_12px_40px_rgba(0,26,94,0.10)]">
              <div className="max-h-[calc(100dvh-180px)] overflow-y-auto p-1">
                {serviceLinks.map((service) => {
                  const Icon = service.icon;
                  return (
                    <Link
                      key={service.href}
                      href={service.href}
                      aria-current={location === service.href ? "page" : undefined}
                      onClick={closeNavigation}
                      className={`nav-link group flex min-h-[44px] items-start gap-3 rounded-xl px-3 py-3 no-underline transition-colors duration-200 motion-reduce:transition-none hover:bg-[#F5F7FB] ${focusClass} ${location === service.href ? "bg-[#F5F7FB]" : ""}`}
                    >
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F5F7FB] text-[#001A5E]"><Icon aria-hidden="true" size={16} /></span>
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold leading-5 text-[#101828]">{service.label}</span>
                        <span className="mt-0.5 block text-xs leading-5 text-[#526077]">{service.desc}</span>
                      </span>
                    </Link>
                  );
                })}
                <div className="mt-1 border-t border-[#001A5E]/10 pt-1">
                  <Link href="/servicios" onClick={closeNavigation} className={`nav-link flex min-h-[44px] items-center justify-between rounded-xl px-3 py-2 text-sm font-semibold text-[#001A5E] no-underline hover:bg-[#F5F7FB] ${focusClass}`}>
                    Ver todos los servicios <ArrowRight aria-hidden="true" size={16} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
          {mainNavLinks.map((link) => (
            <Link key={link.href} href={link.href} aria-current={location === link.href ? "page" : undefined} onClick={closeNavigation} className={linkClass(link.href)}>{link.label}</Link>
          ))}
        </nav>

        <div className="site-header-actions flex shrink-0 items-center gap-2 lg:gap-3">
          <button
            ref={searchTriggerRef}
            type="button"
            aria-label={searchOpen ? "Cerrar búsqueda de servicios" : "Buscar servicios"}
            title="Buscar servicios"
            aria-expanded={searchOpen}
            aria-controls="header-service-search"
            onClick={() => {
              setSearchOpen(!searchOpen);
              setServicesOpen(false);
              setMobileOpen(false);
              setMobileServicesOpen(false);
            }}
            className={iconButtonClass}
          >
            {searchOpen ? <X aria-hidden="true" size={19} /> : <Search aria-hidden="true" size={19} />}
          </button>
          <Link href="/servicios-migratorios" onClick={closeNavigation} className={`nav-cta btn-primary hidden min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#001A5E] px-4 py-3 text-sm font-semibold text-[#FFFFFF] no-underline lg:inline-flex ${focusClass}`}>
            Servicios Migratorios <ArrowRight aria-hidden="true" size={16} />
          </Link>
          <button
            ref={mobileTriggerRef}
            type="button"
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => {
              setMobileOpen(!mobileOpen);
              setMobileServicesOpen(false);
              setSearchOpen(false);
              setServicesOpen(false);
            }}
            className={`${iconButtonClass} lg:hidden`}
          >
            {mobileOpen ? <X aria-hidden="true" size={22} /> : <Menu aria-hidden="true" size={22} />}
          </button>
        </div>
      </div>

      <div id="header-service-search" hidden={!searchOpen} className="site-header-search border-t border-[#001A5E]/10 bg-[#FFFFFF]">
        <div className="mx-auto w-full max-w-[1200px] px-4 py-5 sm:px-6">
          <form role="search" aria-label="Buscar servicios" onSubmit={handleSearchSubmit} className="mx-auto flex max-w-[760px] flex-col gap-3">
            <label htmlFor="header-search-input" className="text-sm font-semibold text-[#101828]">Buscar servicios</label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="relative min-w-0 flex-1">
                <Search aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#526077]" size={18} />
                <input
                  ref={searchInputRef}
                  id="header-search-input"
                  type="search"
                  placeholder="Visa de estudio, apostilla, permiso de trabajo..."
                  value={searchQuery}
                  onChange={(event) => handleSearchInput(event.target.value)}
                  className={`min-h-[44px] w-full rounded-xl border border-[#526077]/40 bg-[#FFFFFF] py-3 pl-11 pr-4 text-base text-[#101828] placeholder:text-[#526077] ${focusClass}`}
                />
              </div>
              <button type="submit" className={`nav-cta btn-primary inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-xl bg-[#001A5E] px-5 py-3 text-sm font-semibold text-[#FFFFFF] ${focusClass}`}>Buscar</button>
            </div>
            <p role="status" aria-live="polite" aria-atomic="true" className="text-sm text-[#526077]">
              {searchQuery.trim() ? (searchResults.length > 0 ? `${searchResults.length} resultados de servicios` : `No se encontraron resultados para "${searchQuery}"`) : ""}
            </p>
            {searchResults.length > 0 && (
              <ul className="max-h-[min(24rem,50dvh)] overflow-y-auto rounded-xl border border-[#001A5E]/10 bg-[#F5F7FB] p-2">
                {searchResults.map((result) => (
                  <li key={result.id}>
                    <Link href={result.url} onClick={handleResultClick} className={`nav-link block min-h-[44px] rounded-lg px-3 py-3 no-underline transition-colors duration-200 motion-reduce:transition-none hover:bg-[#FFFFFF] ${focusClass}`}>
                      <span className="block text-sm font-semibold text-[#001A5E]">{result.title}</span>
                      <span className="mt-1 block text-sm leading-6 text-[#526077]">{result.description}</span>
                      <span className="mt-2 block text-xs font-semibold text-[#001A5E]">{result.category}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </form>
        </div>
      </div>

      <div id="mobile-navigation" hidden={!mobileOpen} className="site-header-mobile max-h-[calc(100dvh-80px)] overflow-y-auto border-t border-[#001A5E]/10 bg-[#FFFFFF] lg:hidden">
        <nav aria-label="Navegación móvil" className="mx-auto flex w-full max-w-[1200px] flex-col gap-1 px-4 py-4 sm:px-6">
          <Link href="/" onClick={closeNavigation} aria-current={location === "/" ? "page" : undefined} className={linkClass("/")}>Inicio</Link>
          <button
            ref={mobileServicesTriggerRef}
            type="button"
            aria-expanded={mobileServicesOpen}
            aria-controls="mobile-service-links"
            onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
            className={`${navClass} justify-between ${isServiceActive ? "bg-[#F5F7FB] text-[#001A5E]" : "text-[#526077]"}`}
          >
            Servicios <ChevronDown aria-hidden="true" size={16} className={`transition-transform duration-200 motion-reduce:transition-none ${mobileServicesOpen ? "rotate-180" : ""}`} />
          </button>
          <div id="mobile-service-links" hidden={!mobileServicesOpen} className="site-header-mobile-services ml-3 rounded-xl bg-[#F5F7FB] p-2">
            <div className="flex flex-col gap-1">
              {serviceLinks.map((service) => (
                <Link key={service.href} href={service.href} aria-current={location === service.href ? "page" : undefined} onClick={closeNavigation} className={`nav-link flex min-h-[44px] items-center rounded-lg px-3 py-3 text-sm text-[#526077] no-underline hover:bg-[#FFFFFF] hover:text-[#001A5E] ${focusClass}`}>{service.label}</Link>
              ))}
              <Link href="/servicios" onClick={closeNavigation} className={`nav-link flex min-h-[44px] items-center justify-between rounded-lg px-3 py-3 text-sm font-semibold text-[#001A5E] no-underline hover:bg-[#FFFFFF] ${focusClass}`}>Ver todos los servicios <ArrowRight aria-hidden="true" size={16} /></Link>
            </div>
          </div>
          {mainNavLinks.map((link) => (
            <Link key={link.href} href={link.href} aria-current={location === link.href ? "page" : undefined} onClick={closeNavigation} className={linkClass(link.href)}>{link.label}</Link>
          ))}
          <div className="mt-2 flex flex-col gap-1 border-t border-[#001A5E]/10 pt-2">
            {moreNavLinks.map((link) => (
              <Link key={link.href} href={link.href} aria-current={location === link.href ? "page" : undefined} onClick={closeNavigation} className={linkClass(link.href)}>{link.label}</Link>
            ))}
          </div>
          <Link href="/servicios-migratorios" onClick={closeNavigation} className={`nav-cta btn-primary mt-3 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#001A5E] px-4 py-3 text-sm font-semibold text-[#FFFFFF] no-underline ${focusClass}`}>
            Servicios Migratorios <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </nav>
      </div>
    </header>
  );
}
