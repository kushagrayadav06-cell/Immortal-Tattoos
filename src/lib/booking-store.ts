import fs from "fs/promises";
import os from "os";
import path from "path";
import type { StoredBooking } from "./schemas";

export interface BookingStore {
  create(booking: StoredBooking): Promise<StoredBooking>;
  list(limit?: number): Promise<StoredBooking[]>;
  saveUpload(buffer: Buffer, originalName: string, id: string): Promise<{ savedPath: string; fileName: string }>;
}

let writeQueue: Promise<unknown> = Promise.resolve();

function enqueue<T>(task: () => Promise<T>): Promise<T> {
  const next = writeQueue.then(task, task);
  writeQueue = next.catch(() => undefined);
  return next;
}

class JsonFileBookingStore implements BookingStore {
  private baseDir: string;

  constructor(baseDir?: string) {
    this.baseDir = baseDir || process.env.BOOKING_DATA_DIR || path.join(process.cwd(), "data");
  }

  private async resolveWritableDir(): Promise<string> {
    try {
      await fs.mkdir(this.baseDir, { recursive: true });
      return this.baseDir;
    } catch {
      const fallback = path.join(os.tmpdir(), "immortal-tattoos-data");
      await fs.mkdir(fallback, { recursive: true });
      return fallback;
    }
  }

  private async getBookingsFile(): Promise<string> {
    const dir = await this.resolveWritableDir();
    return path.join(dir, "bookings.json");
  }

  async list(limit = 50): Promise<StoredBooking[]> {
    const file = await this.getBookingsFile();
    try {
      const raw = await fs.readFile(file, "utf8");
      const parsed = JSON.parse(raw) as StoredBooking[];
      return Array.isArray(parsed) ? parsed.slice(0, limit) : [];
    } catch {
      return [];
    }
  }

  async create(booking: StoredBooking): Promise<StoredBooking> {
    return enqueue(async () => {
      const file = await this.getBookingsFile();
      const existing = await this.list(500);
      const updated = [booking, ...existing];
      await fs.writeFile(file, JSON.stringify(updated, null, 2), "utf8");
      return booking;
    });
  }

  async saveUpload(
    buffer: Buffer,
    originalName: string,
    id: string
  ): Promise<{ savedPath: string; fileName: string }> {
    const dir = await this.resolveWritableDir();
    const uploadDir = path.join(dir, "uploads");
    await fs.mkdir(uploadDir, { recursive: true });
    const ext = path.extname(originalName).toLowerCase().replace(/[^a-z0-9.]/g, "") || ".jpg";
    const safeFileName = `${id}${ext}`;
    const savedPath = path.join(uploadDir, safeFileName);
    await fs.writeFile(savedPath, buffer);
    return { savedPath, fileName: safeFileName };
  }
}

/**
 * Swap this factory to a Prisma/SQLite/PostgreSQL implementation later
 * without changing any API route or UI code.
 */
export function getBookingStore(): BookingStore {
  return new JsonFileBookingStore();
}
