import test from "node:test";
import assert from "node:assert/strict";
import worker, { searchGoogle } from "../src/index.js";

test("serves the search page", async () => {
  const response = await worker.fetch(new Request("https://example.test/"), {});
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type"), /text\/html/);
  const html = await response.text();
  assert.match(html, /The Workplace/);
  assert.match(html, /Century Gothic/);
  assert.match(html, /Bookmarks/);
  assert.match(html, /Relaxed Scene — James C\./);
  assert.match(html, /youtube-nocookie\.com\/embed\/DmLRQryHkVA/);
  assert.match(html, /13446069-hd_1920_1080_30fps\.mp4/);
  assert.match(html, /<video id="backdrop-video"/);
  assert.match(html, /#backdrop\.is-playing video/);
  assert.match(html, /Soft bird calls/);
  assert.doesNotMatch(html, /Crickets|crickets|cricket/);
  assert.doesNotMatch(html, /Open background video on YouTube|FIP Jazz|Relaxed Sense Jazz/);
  assert.doesNotMatch(html, /Daily verse|Customize|Add songs from ZIP|Rain|A little space to explore|brand-mark/);
  assert.doesNotMatch(html, /Make room to focus|>Web<|>Images</);
});

test("serves syntactically valid client-side JavaScript", async () => {
  const response = await worker.fetch(new Request("https://example.test/"), {});
  const html = await response.text();
  const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)];
  assert.ok(scripts.length);
  assert.doesNotThrow(() => new Function(scripts.at(-1)[1]));
});

test("validates API search input", async () => {
  const empty = await worker.fetch(new Request("https://example.test/api/search"), {});
  assert.equal(empty.status, 400);
  assert.deepEqual(await empty.json(), { error: "Enter a search term." });

  const badType = await worker.fetch(new Request("https://example.test/api/search?q=test&type=video"), {});
  assert.equal(badType.status, 400);
});

test("keeps Google credentials server-side and returns normalized web results", async () => {
  let requestedUrl;
  const response = await searchGoogle("calm places", "web", {
    GOOGLE_API_KEY: "private-key",
    GOOGLE_CSE_ID: "engine-id"
  }, async (url) => {
    requestedUrl = url;
    return Response.json({ items: [{ title: "A place", link: "https://example.test", snippet: "A snippet", displayLink: "example.test" }] });
  });

  assert.equal(response.status, 200);
  assert.equal(requestedUrl.searchParams.get("key"), "private-key");
  assert.equal(requestedUrl.searchParams.get("q"), "calm places");
  assert.deepEqual(await response.json(), {
    items: [{ title: "A place", link: "https://example.test", snippet: "A snippet", displayLink: "example.test" }]
  });
});

test("reports missing Google configuration clearly", async () => {
  const response = await searchGoogle("test", "web", {});
  assert.equal(response.status, 503);
  assert.match((await response.json()).error, /GOOGLE_API_KEY and GOOGLE_CSE_ID/);
});

test("requests image results and includes only the thumbnail in normalized results", async () => {
  let requestedUrl;
  const response = await searchGoogle("blue sky", "image", {
    GOOGLE_API_KEY: "key",
    GOOGLE_CSE_ID: "cx"
  }, async (url) => {
    requestedUrl = url;
    return Response.json({
      items: [{
        title: "Sky",
        link: "https://example.test/sky",
        image: { thumbnailLink: "https://example.test/thumb.jpg", contextLink: "https://private.example/" }
      }]
    });
  });

  assert.equal(requestedUrl.searchParams.get("searchType"), "image");
  assert.deepEqual(await response.json(), {
    items: [{
      title: "Sky",
      link: "https://example.test/sky",
      snippet: "",
      displayLink: "",
      image: { thumbnailLink: "https://example.test/thumb.jpg" }
    }]
  });
});
