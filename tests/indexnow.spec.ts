import { expect, test } from "@playwright/test";
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";

test("IndexNow key file is at the site root and matches its name", async () => {
  const names = (await readdir("public")).filter((name) => name.endsWith(".txt"));
  const keys = [];
  for (const name of names) {
    const key = name.slice(0, -4);
    if (!/^[A-Za-z0-9-]{8,128}$/.test(key)) continue;
    const body = (await readFile(join("public", name), "utf8")).trim();
    if (body === key) keys.push(name);
  }
  expect(keys, "expected one public/<key>.txt whose contents are the key").toHaveLength(1);
});
