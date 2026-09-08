import Overview from "../components/Overview";
import useDocumentTitle from "../lib/useDocumentTitle";

export default function About() {
  useDocumentTitle("About");
  return <Overview />;
}
