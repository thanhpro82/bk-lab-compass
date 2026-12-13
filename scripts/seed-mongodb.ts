import fs from "node:fs";
import path from "node:path";
import { MongoClient } from "mongodb";
import { labSchema, siteConfigSchema } from "../src/lib/labs";
import {
  DB_NAME,
  LABS_COLLECTION,
  SITE_CONFIG_COLLECTION,
  SITE_CONFIG_ID,
  type LabDocument,
  type SiteConfigDocument,
} from "../src/lib/mongodb";
import { HUST_REAL_LABS, SEED_SITE_CONFIG } from "./hust-labs-seed";

function loadEnvLocalIfNeeded(): void {
  if (process.env.MONGODB_URI?.trim()) return;
  const envPath = path.resolve(process.cwd(), ".env.local");
  if (!fs.existsSync(envPath)) return;

  const content = fs.readFileSync(envPath, "utf8");
  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIndex = trimmed.indexOf("=");
    if (eqIndex <= 0) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    const rawValue = trimmed.slice(eqIndex + 1).trim();
    const value = rawValue.replace(/^["']|["']$/g, "");
    if (!process.env[key]) {
      process.env[key] = value;
    }
  }
}

async function main() {
  loadEnvLocalIfNeeded();

  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) {
    console.error("Error: MONGODB_URI is not set in environment or .env.local.");
    process.exit(1);
  }

  // Validate seed dataset strictly before touching MongoDB
  const validatedConfig = siteConfigSchema.parse(SEED_SITE_CONFIG);
  const validatedLabs = HUST_REAL_LABS.map((lab) => labSchema.parse(lab));

  const slugs = validatedLabs.map((lab) => lab.slug);
  if (new Set(slugs).size !== slugs.length) {
    throw new Error("Seed dataset contains duplicate lab slugs.");
  }

  for (const lab of validatedLabs) {
    if (lab.verificationStatus === "partial" && lab.unverifiedFields.length === 0) {
      throw new Error(`Partial lab ${lab.slug} must specify unverifiedFields.`);
    }
    if (lab.verificationStatus === "verified" && lab.unverifiedFields.length > 0) {
      throw new Error(`Verified lab ${lab.slug} must not list unverifiedFields.`);
    }
    if (!lab.sourceUrl.startsWith("https://")) {
      throw new Error(`Real HUST lab ${lab.slug} must include official https sourceUrl.`);
    }
  }

  const client = new MongoClient(uri, {
    serverSelectionTimeoutMS: 10000,
  });

  try {
    await client.connect();
    const db = client.db(DB_NAME);
    const labsCol = db.collection<LabDocument>(LABS_COLLECTION);
    const configCol = db.collection<SiteConfigDocument>(SITE_CONFIG_COLLECTION);

    // Ensure unique index on labs.slug
    await labsCol.createIndex({ slug: 1 }, { unique: true });

    // Idempotent upsert of all real HUST labs
    const operations = validatedLabs.map((lab, index) => ({
      replaceOne: {
        filter: { slug: lab.slug },
        replacement: {
          ...lab,
          order: index,
        },
        upsert: true,
      },
    }));

    const bulkResult = await labsCol.bulkWrite(operations, { ordered: true });

    // Remove any obsolete lab docs not present in the canonical official HUST seed
    const cleanupResult = await labsCol.deleteMany({
      slug: { $nin: slugs },
    });

    // Idempotent upsert of site_config catalog_meta
    await configCol.replaceOne(
      { _id: SITE_CONFIG_ID },
      {
        ...validatedConfig,
        updatedAt: new Date().toISOString(),
      },
      { upsert: true },
    );

    const [totalLabs, totalConfigs, verifiedCount, partialCount] = await Promise.all([
      labsCol.countDocuments(),
      configCol.countDocuments({ _id: SITE_CONFIG_ID }),
      labsCol.countDocuments({ verificationStatus: "verified" }),
      labsCol.countDocuments({ verificationStatus: "partial" }),
    ]);

    console.log(
      JSON.stringify(
        {
          ok: true,
          db: DB_NAME,
          labs: {
            seeded: validatedLabs.length,
            upserted: bulkResult.upsertedCount,
            modified: bulkResult.modifiedCount,
            matched: bulkResult.matchedCount,
            removedStale: cleanupResult.deletedCount,
            totalInAtlas: totalLabs,
            verified: verifiedCount,
            partial: partialCount,
          },
          siteConfig: {
            totalInAtlas: totalConfigs,
            processSteps: validatedConfig.process.length,
            generalFaqs: validatedConfig.generalFaq.length,
          },
        },
        null,
        2,
      ),
    );
  } finally {
    await client.close();
  }
}

main().catch((error: unknown) => {
  console.error(
    "Seed failed:",
    error instanceof Error ? error.message : "Unknown error",
  );
  process.exit(1);
});
