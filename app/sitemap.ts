import data, { path, site } from "./data";
export default function sitemap() {
  return [
    "/",
    "/projects",
    "/resume",
    "/lab",
    "/contact",
    ...data.projects.map((p) => path(p.id)),
  ].map((route) => ({ url: site + route }));
}
