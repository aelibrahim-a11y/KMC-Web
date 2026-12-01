import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { CASE_STUDIES } from "@/src/content/caseStudies";
import { motion, AnimatePresence } from "motion/react";
import { enterFrom } from "@/src/lib/firstLoad";
import { Search, ChevronDown, ChevronUp, FileSpreadsheet, ShieldCheck, MapPin, HardHat, Calendar, SquareStack, Layers } from "lucide-react";
import { cn } from "@/src/lib/utils";
import { parseProjectsCSV, Project, computeProjectStats } from "@/src/utils/projectParser";
import LebanonMap from "@/src/components/LebanonMap";
import { BUNDLED_PROJECTS, BUNDLED_STATS } from "@/src/data/projects";

export default function Work() {
  // The ledger bundled at build time is rendered immediately, so the full
  // project list is in the page HTML for search engines and loads without a spinner.
  const [projects, setProjects] = useState<Project[]>(BUNDLED_PROJECTS);
  const [loading, setLoading] = useState(BUNDLED_PROJECTS.length === 0);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSector, setSelectedSector] = useState("All");
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(null);

  // Statistics derived dynamically
  const [stats, setStats] = useState(BUNDLED_STATS);

  useEffect(() => {
    // Refresh from the server copy, in case a newer CSV was uploaded without a rebuild.
    fetch("/kmc_projects.csv")
      .then((res) => {
        if (!res.ok) throw new Error("Could not load project log");
        return res.text();
      })
      .then((text) => {
        const parsed = parseProjectsCSV(text);
        if (parsed.length) {
          setProjects(parsed);
          setStats(computeProjectStats(parsed));
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        // Only an error if there is no bundled ledger to fall back on.
        if (BUNDLED_PROJECTS.length === 0) setError("Unable to retrieve historic ledger file.");
        setLoading(false);
      });
  }, []);

  // Derive unique sectors from actual CSV records
  const sectorsList = ["All", ...Array.from(new Set(projects.map((p) => p.sector))).filter(Boolean).sort()];

  // Filter list by selected sector and search query
  const filteredProjects = projects.filter((project) => {
    const matchesSector = selectedSector === "All" || project.sector === selectedSector;
    
    const query = searchQuery.toLowerCase();
    const matchesSearch = 
      project.name.toLowerCase().includes(query) ||
      project.location.toLowerCase().includes(query) ||
      project.system.toLowerCase().includes(query) ||
      project.scope_raw.toLowerCase().includes(query) ||
      project.client_ref.toLowerCase().includes(query);

    return matchesSector && matchesSearch;
  });

  const toggleExpandProject = (id: string) => {
    setExpandedProjectId(expandedProjectId === id ? null : id);
  };

  return (
    <motion.div 
      initial={enterFrom({ opacity: 0 })}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-paper min-h-screen"
    >
      {/* Page Header */}
      <section className="pt-24 pb-12 border-b border-blue-mist bg-paper">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <FileSpreadsheet className="text-blue-ink w-5 h-5" />
                <span className="text-[11px] uppercase tracking-[0.4em] font-bold text-blue-ink">The Archive Registry</span>
              </div>
              <h1 className="text-5xl md:text-8xl text-ink leading-[0.9] font-bold">
                Waterproofing<br />
                <span className="italic-accent font-medium text-blue">Ledger.</span>
              </h1>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-12 border-l border-blue-soft/30 pl-6 sm:pl-8 max-w-md w-full shrink-0">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-ink-mute font-bold block mb-1 whitespace-nowrap">Total Monitored Projects</span>
                <span className="font-mono text-xl sm:text-2xl md:text-3xl font-bold text-ink whitespace-nowrap block">{loading ? "..." : `${projects.length} Records`}</span>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-widest text-ink-mute font-bold block mb-1 whitespace-nowrap">Total Insulated Area</span>
                <span className="font-mono text-xl sm:text-2xl md:text-3xl font-bold text-blue whitespace-nowrap block">
                  {loading ? "..." : `${stats.totalArea.toLocaleString("en-US")} m²`}
                </span>
              </div>
            </div>
          </div>

          <p className="text-ink-soft text-lg max-w-3xl leading-relaxed">
            Every entry recorded in this ledger represents a real, historically certified waterproofing application. 
            We maintain structured design files and inspection records for our entire portfolio, operating without the distraction of 
            generic photography to present pure waterproofing credentials.
          </p>
        </div>
      </section>

      {/* Case studies: the ledger entries with a page of their own */}
      <section aria-labelledby="case-studies" className="py-12 bg-paper border-b border-blue-mist">
        <div className="container-custom">
          <h2 id="case-studies" className="text-[11px] uppercase tracking-[0.4em] font-bold text-blue-ink mb-6">Case studies</h2>
          <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-blue-mist bg-blue-mist sm:grid-cols-2 lg:grid-cols-4">
            {Object.values(CASE_STUDIES).map((c) => (
              <li key={c.path} className="bg-paper">
                <Link to={c.path} className="group block h-full p-6 transition-colors hover:bg-paper-2">
                  <span className="block font-display text-2xl font-bold text-ink group-hover:text-blue-ink">{c.name}</span>
                  <span className="mt-2 block text-sm leading-relaxed text-ink-soft">{c.subtitle}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Stylized Lebanon District Cluster Map */}
      <section className="py-12 bg-paper-2 border-b border-blue-mist">
        <div className="container-custom">
          <LebanonMap projects={projects} />
        </div>
      </section>

      {/* Control Panel (Search and Horizontal Filters) */}
      <section className="py-8 bg-paper-2 border-b border-blue-mist sticky top-[80px] z-50 shadow-sm backdrop-blur-md bg-paper-2/95">
        <div className="container-custom flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-6">
          
          {/* Action: Search input */}
          <div className="relative flex-1 max-w-xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-mute w-4 h-4" />
            <input
              type="text"
              placeholder="Search by name, district, specific waterproofing system, or lead rep..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-paper pl-12 pr-4 py-3.5 rounded-sm border border-blue-soft/40 outline-none text-sm text-ink placeholder:text-ink-mute focus:border-blue focus:ring-1 focus:ring-blue transition-all"
            />
          </div>

          {/* Filters list */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 hide-scrollbar scroll-smooth">
            {sectorsList.map((s) => (
              <button
                key={s}
                onClick={() => setSelectedSector(s)}
                className={cn(
                  "px-4 py-2 rounded-sm text-[10px] font-bold uppercase tracking-widest transition-all whitespace-nowrap",
                  selectedSector === s 
                    ? "bg-blue-deep text-white shadow-md shadow-blue/10" 
                    : "bg-paper text-ink-soft border border-blue-soft/20 hover:border-blue-soft hover:bg-blue-mist"
                )}
              >
                {s}
              </button>
            ))}
          </div>

        </div>
      </section>

      {/* Ledger Records Table/Grid */}
      <section id="project-ledger-list" className="py-16">
        <div className="container-custom">
          {loading ? (
            <div className="py-24 text-center">
              <div className="w-12 h-12 border-2 border-blue border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
              <p className="font-mono text-sm text-ink-soft">Decoupled registry syncing...</p>
            </div>
          ) : error ? (
            <div className="p-8 text-center border border-red-200 bg-red-50 rounded-sm max-w-md mx-auto my-12">
              <span className="text-red-700 font-bold block mb-2 font-display">Log Fetch Interrupted</span>
              <p className="text-xs text-red-600 font-mono">{error}</p>
            </div>
          ) : filteredProjects.length === 0 ? (
            <div className="py-24 text-center border border-dashed border-blue-soft/30 rounded-sm">
              <p className="text-lg text-ink-soft mb-2">No archive entries match your parameters.</p>
              <button 
                onClick={() => { setSearchQuery(""); setSelectedSector("All"); }}
                className="text-xs font-bold uppercase tracking-widest text-blue-ink underline"
              >
                Reset Filter Indexes
              </button>
            </div>
          ) : (
            <div>
              <h2 className="sr-only">Projects in the ledger</h2>
              {/* Header Titles visible on desktop */}
              <div className="hidden md:grid grid-cols-12 gap-4 px-8 py-4 border-b border-ink/10 text-[10px] uppercase font-bold tracking-widest text-ink-mute bg-paper-2">
                <div className="col-span-1">Year</div>
                <div className="col-span-4">Structure / Reference Site</div>
                <div className="col-span-2">Sector</div>
                <div className="col-span-2 text-right">Protected Area</div>
                <div className="col-span-3">System Specification</div>
              </div>

              {/* Log items */}
              <div className="divide-y divide-blue-soft/40 border-b border-blue-soft/40">
                {filteredProjects.map((project, index) => {
                  const isExpanded = expandedProjectId === project.id;
                  return (
                    <motion.div 
                      key={project.id}
                      layout="position"
                      className={cn(
                        "group transition-all duration-300",
                        isExpanded ? "bg-blue-mist-soft shadow-inner" : "hover:bg-paper-2"
                      )}
                    >
                      {/* Main row heading with robust mobile-first layouts */}
                      <div 
                        onClick={() => toggleExpandProject(project.id)}
                        className="flex flex-col md:grid md:grid-cols-12 gap-4 md:gap-4 py-6 px-6 md:px-8 items-start md:items-center cursor-pointer select-none"
                      >
                        {/* Year */}
                        <div className="md:col-span-1 flex items-center gap-2">
                          <Calendar className="w-3.5 h-3.5 text-blue-ink/60 md:hidden" />
                          <span className="font-mono text-[11px] sm:text-xs md:text-sm font-black text-blue-ink md:text-ink bg-blue/10 md:bg-transparent px-2.5 py-0.5 md:p-0 rounded-sm border border-blue-soft/30 md:border-0 leading-none block">
                            {project.year}
                          </span>
                        </div>

                        {/* Name and Location */}
                        <div className="md:col-span-4 pr-0 md:pr-4 w-full">
                          <h3 className="font-display text-base sm:text-[17px] md:text-base text-ink group-hover:text-blue-ink font-bold transition-colors leading-tight mb-1">
                            {project.name}
                          </h3>
                          <div className="text-xs text-ink-soft flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 shrink-0 text-gold-soft" />
                            <span>{project.location}</span>
                          </div>
                        </div>

                        {/* Sector badge */}
                        <div className="md:col-span-2 flex items-center">
                          <span className="px-2.5 py-1 bg-paper border border-blue-soft/30 text-ink-soft text-[9px] font-bold uppercase tracking-wider rounded-sm shrink-0">
                            {project.sector}
                          </span>
                        </div>

                        {/* Area */}
                        <div className="md:col-span-2 text-left md:text-right w-full">
                          <span className="font-mono text-xs font-semibold text-ink flex md:block items-center gap-2">
                            <span className="text-[10px] uppercase font-bold text-ink-mute md:hidden">Area:</span>
                            <span>{project.area_m2 ? `${project.area_m2.toLocaleString("en-US")} m²` : "—"}</span>
                          </span>
                        </div>

                        {/* System Summary */}
                        <div className="md:col-span-3 flex items-center justify-between gap-4 w-full">
                          <div className="flex flex-col md:block truncate pr-2">
                            <span className="text-[10px] uppercase font-bold text-ink-mute md:hidden mb-0.5">System Spec:</span>
                            <span className="text-xs text-ink-soft truncate md:max-w-[200px]" title={project.system}>
                              {project.system}
                            </span>
                          </div>
                          
                          {/* Chevron icon indicating expansion */}
                          <div className="p-1.5 rounded-full bg-blue/5 border border-blue-soft/20 text-ink-mute group-hover:text-blue-ink transition-colors shrink-0 flex items-center justify-center">
                            {isExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                          </div>
                        </div>
                      </div>

                      {/* Expandable detailed technical sheet (Imageless) */}
                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <div className="px-6 md:px-12 pb-8 pt-2 grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-blue-soft/20 bg-paper/50">
                              
                              {/* Left Technical details block */}
                              <div className="col-span-12 md:col-span-8 space-y-4">
                                <div>
                                  <p className="text-[10px] uppercase font-bold tracking-widest text-ink-mute mb-2 flex items-center gap-2">
                                    <Layers className="w-3.5 h-3.5 text-blue-ink" />
                                    Specific Waterproofing system & Application System
                                  </p>
                                  <p className="text-sm font-display text-ink font-bold leading-relaxed bg-paper p-4 rounded-sm border border-blue-soft/10">
                                    {project.system}
                                  </p>
                                </div>

                                <div>
                                  <p className="text-[10px] uppercase font-bold tracking-widest text-ink-mute mb-2 flex items-center gap-2">
                                    <SquareStack className="w-3.5 h-3.5 text-blue-ink" />
                                    Scope of Works Documented
                                  </p>
                                  <p className="text-sm font-mono text-ink-soft bg-paper p-4 rounded-sm border border-blue-soft/10 whitespace-pre-wrap">
                                    {project.scope_raw || "Standard application guidelines in accordance with manufacturer technical bulletins."}
                                  </p>
                                </div>
                              </div>

                              {/* Right Technical block (Representative details) */}
                              <div className="col-span-12 md:col-span-4 bg-paper/80 p-6 rounded-sm border border-blue-soft/30 flex flex-col justify-between">
                                <div>
                                  <p className="text-[9px] uppercase font-bold tracking-widest text-ink-mute mb-4 block">Certified Representative Reference</p>
                                  <div className="flex items-start gap-3">
                                    <HardHat className="w-5 h-5 text-gold-soft shrink-0 mt-0.5" />
                                    <div>
                                      <p className="font-display font-bold text-sm text-ink mb-1">
                                        {project.client_ref || "Direct Institutional Registry Check"}
                                      </p>
                                      <p className="text-[11px] text-ink-soft">
                                        Project Contact / Supervising Architect
                                      </p>
                                    </div>
                                  </div>
                                </div>

                                <div className="mt-8 border-t border-blue-soft/20 pt-4 flex items-center justify-between">
                                  <span className="flex items-center gap-1 text-[9px] uppercase font-bold tracking-widest text-green-700">
                                    <ShieldCheck className="w-4 h-4" /> Integrity Active
                                  </span>
                                  <span className="font-mono text-[9px] text-ink-mute uppercase">
                                    Record ID #{project.id.toUpperCase()}
                                  </span>
                                </div>
                              </div>

                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Trust & Guarantee Callout: Typographic, clean, imageless */}
      <section className="py-24 bg-ink text-paper border-t border-blue-soft/20">
        <div className="container-custom grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8">
            <span className="text-[10px] uppercase tracking-[0.4em] text-gold font-bold mb-4 block">Waterproofing Philosophy</span>
            <h2 className="text-4xl md:text-5xl tracking-tight text-white mb-6">
              A ledger written in years, concrete, and dry envelopes.
            </h2>
            <p className="text-ink-faint text-md leading-relaxed max-w-xxl">
              We operate strictly via high-tier materials (Sika, BASF, polymeric and SBS bituminous systems) and architect-led supervision. 
              Each project in this index represents decades of verified resilience, resisting high ground water pressure, thermal range extremes, 
              and seasonal precipitation in Lebanon since 1971.
            </p>
          </div>
          <div className="lg:col-span-4 flex justify-start lg:justify-end">
            <div className="border border-paper/15 p-8 rounded-sm text-left max-w-sm bg-ink-2">
              <span className="font-display text-2xl font-bold text-white mb-2 block">Zero Failures</span>
              <p className="text-xs text-paper/75 leading-relaxed">
                By maintaining absolute brand neutrality and refusing third-party commissions from raw chemical manufacturers, we deliver designs governed solely by building survival.
              </p>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
