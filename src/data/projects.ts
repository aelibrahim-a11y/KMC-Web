/**
 * Project ledger, parsed from public/kmc_projects.csv at build time
 * (see `define` in vite.config.ts). Having the data in the bundle means the
 * project list is part of the prerendered HTML instead of loading afterwards.
 */
import { parseProjectsCSV, computeProjectStats } from "@/src/utils/projectParser";

declare const __KMC_PROJECTS_CSV__: string;

export const BUNDLED_PROJECTS = parseProjectsCSV(__KMC_PROJECTS_CSV__);
export const BUNDLED_STATS = computeProjectStats(BUNDLED_PROJECTS);
