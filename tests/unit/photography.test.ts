import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { join } from "node:path";
import {
  categories,
  featuredPhotos,
  filterPhotos,
  photos,
} from "../../src/features/photography/catalog";
describe("editorial photography", () => {
  it("has unique local assets and source credits", () => {
    expect(new Set(photos.map((p) => p.id)).size).toBe(photos.length);
    for (const photo of photos) {
      expect(existsSync(join(process.cwd(), "public", photo.src))).toBe(true);
      expect(photo.sourceUrl).toMatch(/^https:\/\/www\.pexels\.com\/photo\//);
      expect(photo.alt.length).toBeGreaterThan(15);
      expect(photo.photographer).toBeTruthy();
    }
  });
  it("keeps a deterministic featured order and filters categories", () => {
    expect(featuredPhotos[0].id).toBe("30124992");
    expect(filterPhotos("All")).toEqual(photos);
    for (const category of categories) {
      expect(filterPhotos(category).length).toBeGreaterThan(0);
      expect(filterPhotos(category).every((photo) => photo.category === category)).toBe(true);
    }
  });
});
