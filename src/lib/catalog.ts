import { HUST_REAL_LABS, SEED_SITE_CONFIG } from "../../scripts/hust-labs-seed";
import {
  DEFAULT_SITE_CONFIG,
  labSchema,
  pickLabsBySlugs,
  siteConfigSchema,
  toLabSummary,
  type Lab,
  type LabCatalogData,
  type LabSummary,
  type SiteConfigData,
} from "./labs";
import {
  getLabsCollection,
  getSiteConfigCollection,
  isMongoConfigured,
  serializeLabDoc,
  serializeSiteConfigDoc,
  SITE_CONFIG_ID,
} from "./mongodb";

const SERVER_CACHE_TTL_MS = 60 * 1000;

type CatalogCacheBucket = {
  data: LabCatalogData;
  expiresAt: number;
};

declare global {
  var _hlfServerCatalogCache: CatalogCacheBucket | undefined;
  var _hlfServerCatalogInFlight: Promise<LabCatalogData> | undefined;
}

export function invalidateServerCatalogCache(): void {
  globalThis._hlfServerCatalogCache = undefined;
  globalThis._hlfServerCatalogInFlight = undefined;
}

function getFallbackCatalog(): LabCatalogData {
  return {
    ...SEED_SITE_CONFIG,
    labs: HUST_REAL_LABS,
  };
}

async function fetchCatalogFromMongo(): Promise<LabCatalogData> {
  if (!isMongoConfigured()) {
    return getFallbackCatalog();
  }

  try {
    const [labsCol, configCol] = await Promise.all([
      getLabsCollection(),
      getSiteConfigCollection(),
    ]);

    const [rawLabDocs, rawConfigDoc] = await Promise.all([
      labsCol.find({}).sort({ order: 1, name: 1 }).toArray(),
      configCol.findOne({ _id: SITE_CONFIG_ID }),
    ]);

    const labs: Lab[] = [];
    for (const doc of rawLabDocs) {
      const parsed = labSchema.safeParse(serializeLabDoc(doc));
      if (parsed.success) {
        labs.push(parsed.data);
      }
    }

    if (labs.length === 0) {
      return getFallbackCatalog();
    }

    let siteConfig: SiteConfigData = DEFAULT_SITE_CONFIG;
    if (rawConfigDoc) {
      const parsedConfig = siteConfigSchema.safeParse(serializeSiteConfigDoc(rawConfigDoc));
      if (parsedConfig.success) {
        siteConfig = parsedConfig.data;
      }
    }

    return {
      ...siteConfig,
      labs,
    };
  } catch {
    return getFallbackCatalog();
  }
}

export async function getLabCatalogData(options?: {
  bypassCache?: boolean;
}): Promise<LabCatalogData> {
  const now = Date.now();
  const cached = globalThis._hlfServerCatalogCache;

  if (!options?.bypassCache && cached && cached.expiresAt > now) {
    return cached.data;
  }

  if (!options?.bypassCache && globalThis._hlfServerCatalogInFlight) {
    return globalThis._hlfServerCatalogInFlight;
  }

  const promise = fetchCatalogFromMongo()
    .then((data) => {
      if (data.labs.length > 0) {
        globalThis._hlfServerCatalogCache = {
          data,
          expiresAt: Date.now() + SERVER_CACHE_TTL_MS,
        };
      }
      return data;
    })
    .finally(() => {
      globalThis._hlfServerCatalogInFlight = undefined;
    });

  globalThis._hlfServerCatalogInFlight = promise;
  return promise;
}

export async function getLabs(): Promise<Lab[]> {
  const catalog = await getLabCatalogData();
  return catalog.labs;
}

export async function getLabBySlug(slug: string): Promise<Lab | undefined> {
  const normalizedSlug = slug.trim().toLowerCase();
  if (!normalizedSlug) return undefined;

  const catalog = await getLabCatalogData();
  const fromCatalog = catalog.labs.find((lab) => lab.slug === normalizedSlug);
  if (fromCatalog) {
    return fromCatalog;
  }

  if (!isMongoConfigured()) {
    return undefined;
  }

  const labsCol = await getLabsCollection();
  const doc = await labsCol.findOne({ slug: normalizedSlug });
  if (!doc) return undefined;

  const parsed = labSchema.safeParse(serializeLabDoc(doc));
  return parsed.success ? parsed.data : undefined;
}

export async function getLabsBySlugs(slugsToCompare: string[]): Promise<Lab[]> {
  const labs = await getLabs();
  return pickLabsBySlugs(slugsToCompare, labs, 3);
}

export async function getLabSummaries(): Promise<LabSummary[]> {
  const labs = await getLabs();
  return labs.map(toLabSummary);
}
