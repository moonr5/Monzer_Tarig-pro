import Contact from "../components/Contact";
import useDocumentTitle from "../lib/useDocumentTitle";

export default function ContactPage() {
  useDocumentTitle("Contact");
  return <Contact />;
}
