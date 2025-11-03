/// @vitest-environment happy-dom
import { describe, it, expect } from "vitest";

describe("createObjectUrl", () => {
  it("constructs URL (if present)", async () => {
    expect(() => {
      if (URL.createObjectURL !== undefined) {
        URL.createObjectURL(new Blob());
      }
    }).not.toThrow();
  });
});
