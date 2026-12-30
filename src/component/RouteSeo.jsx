import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Title, description, canonical and share tags for each page.
// The server also writes these into the HTML it sends (public/seo-shell.php).
// Keep both lists, and public/sitemap.xml, in step.
const SITE = "https://alternativesupportcare.com";

const PAGES = {
  "/": {
    title: "Alternative DDA Home Care | Disability Support in Maryland",
    description:
      "Alternative DDA Home Care offers respite, shared living, nursing, employment, transportation and community support for people with disabilities in Maryland.",
  },
  "/about": {
    title: "About Us | Alternative DDA Home Care",
    description:
      "Our mission and vision: residential, nursing and community supports that help people with disabilities live independently, with dignity, respect and choice.",
  },
  "/services": {
    title: "Our Services | Alternative DDA Home Care",
    description:
      "Respite, shared living, nursing, employment, transportation, community and personal support services for people with disabilities in Maryland.",
  },
  "/contact": {
    title: "Contact Us | Alternative DDA Home Care",
    description:
      "Contact Alternative DDA Home Care at 100 Owings Ct, Suite 11, Reisterstown, MD 21136, or call +1 443-545-1660.",
  },
};

// Find the tag in <head> (or make it), then set one attribute on it.
const setTag = (selector, tagName, attrs, key, value) => {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement(tagName);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    document.head.appendChild(el);
  }
  el.setAttribute(key, value);
};

const RouteSeo = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
    const page = PAGES[path];
    if (!page) return;

    const url = `${SITE}${path}`;
    document.title = page.title;
    setTag('meta[name="description"]', "meta", { name: "description" }, "content", page.description);
    setTag('link[rel="canonical"]', "link", { rel: "canonical" }, "href", url);
    setTag('meta[property="og:title"]', "meta", { property: "og:title" }, "content", page.title);
    setTag('meta[property="og:description"]', "meta", { property: "og:description" }, "content", page.description);
    setTag('meta[property="og:url"]', "meta", { property: "og:url" }, "content", url);
  }, [pathname]);

  return null;
};

export default RouteSeo;
