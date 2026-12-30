// scripts/fetch-releases.js
import fs from "node:fs/promises";
import fetch from "node-fetch";
import { parseStringPromise } from "xml2js";

const xmlUrl = "https://raw.githubusercontent.com/alainm23/planify/refs/heads/main/data/io.github.alainm23.planify.metainfo.xml.in.in";

const children = (node, name) => (node?.$$ ?? []).filter((child) => child["#name"] === name);
const text = (node) => (typeof node === "string" ? node : node?._ ?? "").replace(/\s+/g, " ").trim();

// A description is a list of <p> and <ul> in order. A <p> right before a <ul>
// is that list's heading ("New Features:"); any other <p> is part of the summary.
function parseDescription(description) {
  const summary = [];
  const sections = [];
  const nodes = description?.$$ ?? [];

  nodes.forEach((node, index) => {
    if (node["#name"] === "p") {
      const next = nodes[index + 1];
      if (next?.["#name"] !== "ul") {
        summary.push(text(node));
      }
    } else if (node["#name"] === "ul") {
      const previous = nodes[index - 1];
      const title = previous?.["#name"] === "p" ? text(previous).replace(/:$/, "") : null;
      const items = children(node, "li").map(text).filter(Boolean);
      if (items.length > 0) {
        sections.push({ title, items });
      }
    }
  });

  return { summary: summary.filter(Boolean), sections };
}

async function main() {
  const res = await fetch(xmlUrl);
  const xml = await res.text();
  const parsed = await parseStringPromise(xml, { explicitChildren: true, preserveChildrenOrder: true });
  const [releasesNode] = children(parsed.component, "releases");

  const releases = children(releasesNode, "release").map((release) => {
    const [description] = children(release, "description");
    return {
      version: release.$.version,
      date: release.$.date,
      ...parseDescription(description),
    };
  });

  const outputPath = "./src/data/releases.json";
  await fs.writeFile(outputPath, JSON.stringify(releases, null, 2));
  console.log(`✅ ${releases.length} releases written to ${outputPath}`);
}

main().catch((err) => {
  console.error("❌ Error:", err);
  process.exit(1);
});
