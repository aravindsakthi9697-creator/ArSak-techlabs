import { A } from "@/lib/nav";
export default function NotFound() {
  return <main id="main" className="gutter grid min-h-[90svh] content-center gap-8"><h1 className="display h-xl">Page not found.</h1><p className="text-lg text-dust">This page may have moved or no longer exists.</p><A href="/" className="btn btn-light w-fit">Go to the homepage</A></main>;
}
