import { useEffect } from "react";

export default function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} — Monzer Tarig Abdalla` : "Monzer Tarig Abdalla — Lead AI Engineer & Strategic Project Manager";
  }, [title]);
}
