// Regression tests for: next@16.4.3 upgrade
import { describe, expect, it } from "vitest";

import { projects } from "./portfolio";

describe("portfolio project data", () => {
  it("keeps every showcased project linked to a live demo", () => {
    expect(projects).toHaveLength(5);
    expect(projects.every((project) => project.liveUrl.startsWith("https://"))).toBe(true);
  });
});
