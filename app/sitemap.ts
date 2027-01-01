import data, { path, site } from "./data";
export default function sitemap() {
  return [
    "/",
    "/projects",
    "/journal",
    "/resume",
    "/lab",
    "/contact",
    "/privacy",
    ...data.projects.map((p) => path(p.id)),
  ].map((route) => ({ url: site + route }));
}
