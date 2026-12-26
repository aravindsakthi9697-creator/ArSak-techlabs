/** Static preview of the site: same components, hash routing instead of Next.js. */
import { useSyncExternalStore } from "react";
import { createRoot } from "react-dom/client";
import { Home } from "@/components/Home";
import { CaseStudy } from "@/components/sections/CaseStudy";
import { Chrome } from "@/components/shell/Shell";
import { getProject } from "@/data/projects";
import { Demo } from "@/demos";
import { NavProvider } from "@/lib/nav";
import "@/app/globals.css";

const read = () => {
  const m = location.hash.match(/^#(work|demo)-(\w+)$/);
  return m && getProject(m[2]) ? `/${m[1]}/${m[2]}` : "/";
};
const href = (h: string) => { const [p, hash] = h.split("#"); return p === "/" || !p ? `#${hash || "top"}` : `#${p.slice(1).replace("/", "-")}`; };
const push = (p: string) => { location.hash = href(p); };
const sub = (cb: () => void) => { addEventListener("hashchange", cb); return () => removeEventListener("hashchange", cb); };

function App() {
  const path = useSyncExternalStore(sub, read);
  const [, kind, slug] = path.split("/"), p = slug && getProject(slug);
  return <NavProvider router={{ path, push, href }}><Chrome path={path}>{!p ? <Home /> : kind === "demo" ? <Demo key={slug} slug={slug} /> : <CaseStudy key={slug} project={p} />}</Chrome></NavProvider>;
}
createRoot(document.getElementById("root")!).render(<App />);
