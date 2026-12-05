import { describe, it, expect, vi, afterEach } from "vitest";
import { ADMIN_COPILOT_WHITELIST, ADMIN_TOOLS, processOcrUpload } from "../index";

describe("AI Copilot tool alignment and safe OCR fallback", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("every tool declared in ADMIN_TOOLS is also listed in ADMIN_COPILOT_WHITELIST and vice versa", () => {
    const toolNames = ADMIN_TOOLS.map((t) => t.name);
    for (const whitelisted of ADMIN_COPILOT_WHITELIST) {
      expect(toolNames).toContain(whitelisted);
    }
    for (const declared of toolNames) {
      expect(ADMIN_COPILOT_WHITELIST).toContain(declared);
    }
  });

  it("processOcrUpload returns null fields with low confidence on Gemini outage instead of fabricating ₹1500", async () => {
    process.env.GEMINI_API_KEY = "test-key";
    vi.spyOn(globalThis, "fetch").mockRejectedValue(new Error("Network offline"));

    const res = await processOcrUpload("https://example.com/receipt.png");
    expect(res.amount).toBeNull();
    expect(res.refNumber).toBeNull();
    expect(res.confidence).toBe("low");
  });
});
