import { useEffect } from "react";

function setMeta(name, content) {
  let tag = document.head.querySelector(`meta[name="${name}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute("name", name);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

// Keeps the browser-tab title and the meta description in sync with the
// current page (the site is a single-page app, so index.html alone can only
// describe one page). `noindex` asks search engines to skip the page.
export default function useDocumentMeta({ title, description, noindex = false }) {
  useEffect(() => {
    document.title = title;
    setMeta("description", description);

    const robots = document.head.querySelector('meta[name="robots"]');
    if (noindex) {
      setMeta("robots", "noindex");
    } else if (robots) {
      robots.remove();
    }
  }, [title, description, noindex]);
}
