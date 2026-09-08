import Projects from "../components/Projects";
import useDocumentTitle from "../lib/useDocumentTitle";

export default function Work() {
  useDocumentTitle("Work");
  return <Projects />;
}
