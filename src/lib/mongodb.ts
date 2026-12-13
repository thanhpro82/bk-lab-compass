import { MongoClient, type Collection, type ObjectId, type WithId } from "mongodb";
import type { AnonymousQuestionRecord } from "./labs";

const DB_NAME = "hust_lab_finder";
const COLLECTION_NAME = "lab_questions";

export type LabQuestionDocument = {
  _id?: ObjectId;
  labSlug: string;
  question: string;
  referenceCode: string;
  createdAt: string;
  status: "pending" | "answered";
  answer?: string;
  answeredBy?: string;
  answeredAt?: string;
};

declare global {
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

export function isMongoConfigured(): boolean {
  return Boolean(process.env.MONGODB_URI?.trim());
}

export async function getMongoClient(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) {
    throw new Error("MONGODB_URI is not configured.");
  }

  if (!globalThis._mongoClientPromise) {
    const client = new MongoClient(uri, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 8000,
    });
    globalThis._mongoClientPromise = client.connect().catch((error: unknown) => {
      globalThis._mongoClientPromise = undefined;
      throw error;
    });
  }

  return globalThis._mongoClientPromise;
}

export async function getQuestionsCollection(): Promise<Collection<LabQuestionDocument>> {
  const client = await getMongoClient();
  return client.db(DB_NAME).collection<LabQuestionDocument>(COLLECTION_NAME);
}

export function serializeQuestionDoc(doc: WithId<LabQuestionDocument>): AnonymousQuestionRecord {
  const record: AnonymousQuestionRecord = {
    id: doc._id.toHexString(),
    labSlug: doc.labSlug,
    question: doc.question,
    referenceCode: doc.referenceCode,
    createdAt: doc.createdAt,
    status: doc.status,
  };

  if (doc.answer) {
    record.answer = doc.answer;
  }
  if (doc.answeredBy) {
    record.answeredBy = doc.answeredBy;
  }
  if (doc.answeredAt) {
    record.answeredAt = doc.answeredAt;
  }

  return record;
}

export async function listQuestionsByLabSlug(labSlug: string): Promise<AnonymousQuestionRecord[]> {
  if (!isMongoConfigured()) {
    return [];
  }
  const collection = await getQuestionsCollection();
  const docs = await collection
    .find({ labSlug })
    .sort({ createdAt: -1 })
    .limit(100)
    .toArray();
  return docs.map(serializeQuestionDoc);
}

export async function listQuestionsByLabSlugSafe(
  labSlug: string,
): Promise<AnonymousQuestionRecord[]> {
  if (!isMongoConfigured()) {
    return [];
  }
  try {
    return await listQuestionsByLabSlug(labSlug);
  } catch {
    return [];
  }
}
