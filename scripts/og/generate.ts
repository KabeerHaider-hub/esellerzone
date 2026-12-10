// Builds one 1200x630 share image (Open Graph / Twitter card) for every page into public/og/.
// Runs automatically before `next build` (npm "prebuild"), so new blog posts, services and
// portfolio chapters get their own image with no extra work.
// The file name for a page comes from ogImagePath() in lib/og.ts, which pageMeta() also uses.
//
// Preview without building the site:  npx tsx scripts/og/generate.ts [--only=/services/]
import { readFileSync, mkdirSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import satori from "satori";
import { Resvg } from "@resvg/resvg-js";
import { ogPages, ogImagePath, type OgPage } from "../../lib/og";
import { iconPaths } from "../../components/Icon";

const root = join(__dirname, "..", "..");
const font = (f: string) => readFileSync(join(__dirname, "fonts", f));
const fonts = [
  { name: "Sora", data: font("Sora-700.ttf"), weight: 700 as const, style: "normal" as const },
  { name: "Sora", data: font("Sora-600.ttf"), weight: 600 as const, style: "normal" as const },
  { name: "Inter", data: font("Inter-400.ttf"), weight: 400 as const, style: "normal" as const },
  { name: "Inter", data: font("Inter-500.ttf"), weight: 500 as const, style: "normal" as const },
];
const logo = `data:image/png;base64,${readFileSync(join(root, "public/brand/logo-lockup.png")).toString("base64")}`;

const ORANGE = "#FF590D";

// Tiny hyperscript helper: satori takes React-like element objects.
type El = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, ...children: (El | string | false | undefined)[]): El => ({
  type,
  props: { style: { display: "flex", ...style }, children: children.filter(Boolean) },
});

/** Headline size steps down as the text gets longer so it always fits in three lines. */
function titleSize(t: string) {
  const n = t.length;
  if (n <= 24) return 68;
  if (n <= 40) return 60;
  if (n <= 58) return 52;
  if (n <= 80) return 44;
  return 38;
}

/** Splits the headline so the last `accentWords` words are orange, like the original card. */
function titleParts(p: OgPage): El[] {
  const words = p.title.split(" ");
  const k = Math.min(p.accentWords ?? 0, words.length);
  const white = words.slice(0, words.length - k);
  const orange = words.slice(words.length - k);
  return [...white.map((w) => ({ w, c: "#ffffff" })), ...orange.map((w) => ({ w, c: ORANGE }))].map(({ w, c }) =>
    h("span", { color: c, marginRight: "0.26em" }, w),
  );
}

function card(p: OgPage): El {
  const icon = iconPaths[p.icon];
  return h(
    "div",
    {
      width: 1200,
      height: 630,
      position: "relative",
      backgroundColor: "#050507",
      backgroundImage: `radial-gradient(circle at 78% 50%, rgba(255,89,13,0.30) 0%, rgba(255,89,13,0.10) 28%, rgba(5,5,7,0) 55%)`,
      fontFamily: "Inter",
      color: "#fff",
      overflow: "hidden",
    },
    // faint grid
    h("div", {
      position: "absolute",
      inset: 0,
      backgroundImage:
        "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
      backgroundSize: "48px 48px",
    }),
    // orb + rings + icon on the right
    h("div", {
      position: "absolute",
      left: 690,
      top: 75,
      width: 480,
      height: 480,
      borderRadius: 9999,
      border: "1px dashed rgba(255,255,255,0.16)",
    }),
    h(
      "div",
      {
        position: "absolute",
        left: 750,
        top: 135,
        width: 360,
        height: 360,
        borderRadius: 9999,
        border: "1.5px solid rgba(255,89,13,0.75)",
        backgroundImage: "radial-gradient(circle at 65% 45%, rgba(255,89,13,0.55) 0%, rgba(140,45,10,0.45) 45%, rgba(40,14,6,0.55) 100%)",
        alignItems: "center",
        justifyContent: "center",
      },
      {
        type: "svg",
        props: {
          width: 170,
          height: 170,
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "#ffffff",
          strokeWidth: 1.4,
          strokeLinecap: "round",
          strokeLinejoin: "round",
          style: { opacity: 0.95 },
          children: [{ type: "path", props: { d: icon } }],
        },
      },
    ),
    // left column
    h(
      "div",
      { position: "absolute", left: 80, top: 82, width: 640, flexDirection: "column" },
      { type: "img", props: { src: logo, width: 318, height: 78, style: { marginLeft: -2 } } },
      h(
        "div",
        {
          marginTop: 48,
          alignSelf: "flex-start",
          padding: "8px 18px",
          borderRadius: 9999,
          border: "1px solid rgba(255,89,13,0.6)",
          backgroundColor: "rgba(255,89,13,0.12)",
          color: "#ffb08a",
          fontSize: 18,
          fontWeight: 500,
          letterSpacing: 3,
          textTransform: "uppercase",
        },
        p.kicker,
      ),
      h(
        "div",
        { marginTop: 22, flexWrap: "wrap", fontFamily: "Sora", fontWeight: 700, fontSize: titleSize(p.title), lineHeight: 1.12, letterSpacing: -1 },
        ...titleParts(p),
      ),
      p.sub && h("div", { marginTop: 18, fontSize: 24, lineHeight: 1.35, color: "rgba(255,255,255,0.72)" }, p.sub),
    ),
    // footer url
    h(
      "div",
      { position: "absolute", left: 80, bottom: 42, alignItems: "center", fontSize: 21, fontWeight: 500, color: "rgba(255,255,255,0.6)" },
      h("div", { width: 10, height: 10, borderRadius: 9999, backgroundColor: ORANGE, marginRight: 12 }),
      `esellerzone.com${p.path === "/" ? "" : p.path.replace(/\/$/, "")}`,
    ),
    // bottom glow bar
    h("div", {
      position: "absolute",
      left: 0,
      right: 0,
      bottom: 0,
      height: 6,
      backgroundImage: "linear-gradient(90deg, rgba(255,89,13,0) 0%, #FF590D 50%, rgba(255,89,13,0) 100%)",
    }),
  );
}

async function main() {
  const only = process.argv.find((a) => a.startsWith("--only="))?.slice(7);
  const pages = ogPages().filter((p) => !only || p.path.startsWith(only));
  for (const p of pages) {
    const svg = await satori(card(p) as never, { width: 1200, height: 630, fonts });
    const png = new Resvg(svg, { fitTo: { mode: "width", value: 1200 } }).render().asPng();
    const out = join(root, "public", ogImagePath(p.path));
    if (!existsSync(dirname(out))) mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, png);
  }
  console.log(`og: wrote ${pages.length} share images to public/og/`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
