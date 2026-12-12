import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { INDEXNOW_KEY, INDEXNOW_KEY_LOCATION, buildIndexNowPayload } from "./indexnow";

describe("IndexNow", () => {
  it("serves the key file from /public with the exact key as its content", () => {
    assert.match(INDEXNOW_KEY, /^[a-f0-9]{32}$/);
    const file = path.join(process.cwd(), "public", `${INDEXNOW_KEY}.txt`);
    assert.ok(fs.existsSync(file), "public key file missing");
    assert.equal(fs.readFileSync(file, "utf8").trim(), INDEXNOW_KEY);
    assert.equal(INDEXNOW_KEY_LOCATION, `https://zoveto.com/${INDEXNOW_KEY}.txt`);
  });

  it("keeps only unique https://zoveto.com URLs", () => {
    const p = buildIndexNowPayload([
      "https://zoveto.com/",
      "https://zoveto.com/",
      "http://zoveto.com/pricing",
      "https://www.zoveto.com/pricing",
      "https://app.zoveto.com/x",
      "not a url",
      "https://zoveto.com/pricing",
    ]);
    assert.deepEqual(p.urlList, ["https://zoveto.com/", "https://zoveto.com/pricing"]);
    assert.equal(p.host, "zoveto.com");
    assert.equal(p.key, INDEXNOW_KEY);
  });
});
