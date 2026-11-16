import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import assets from "../src/data/assets.json";
import sections from "../src/data/sections.json";
import { asset } from "../src/lib/assets";
import { routeForTemplate } from "../src/lib/routes";

const pub = path.resolve(__dirname, "../public/brand");

describe("asset library", () => {
  it("has the expected index sizes", () => {
    expect(assets).toHaveLength(678);
    expect(sections).toHaveLength(16);
  });

  it("every indexed file exists in public/brand (pages are replaced by app routes)", () => {
    const missing = assets
      .filter((a) => a.f !== "FOLDER" && a.f !== "TEMPLATE")
      .filter((a) => !fs.existsSync(path.join(pub, a.p)))
      .map((a) => a.p);
    expect(missing).toEqual([]);
  });

  it("every live page template maps to an app route", () => {
    const unmapped = assets
      .filter((a) => a.f === "TEMPLATE" && a.s !== "ARCHIVED")
      .filter((a) => routeForTemplate(a.p) === null)
      .map((a) => a.p);
    expect(unmapped).toEqual([]);
  });

  it("does not ship the original runtime scripts", () => {
    for (const f of ["support.js", "image-slot.js"]) expect(fs.existsSync(path.join(pub, f))).toBe(false);
  });

  it("encodes asset URLs", () => {
    expect(asset("../../a b/c#d.svg")).toBe("/brand/a%20b/c%23d.svg");
  });
});
