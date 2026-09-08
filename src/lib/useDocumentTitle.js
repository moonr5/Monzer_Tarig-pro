import { useEffect } from "react";

export default function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} — Monzer Tarig` : "Monzer Tarig — Lead AI Engineer & Strategic Project Manager";
  }, [title]);
}
