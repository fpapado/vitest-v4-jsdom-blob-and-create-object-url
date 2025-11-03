/// @vitest-environment happy-dom
import { describe, it, expect } from "vitest";

describe("createObjectUrl in JSDOM and Vitest 4", () => {
  it("constructs Blob", async () => {
    expect(() => URL.createObjectURL(new Blob())).not.toThrow();
  });
});
