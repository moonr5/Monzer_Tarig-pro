import Certificates from "../components/Certificates";
import useDocumentTitle from "../lib/useDocumentTitle";

export default function CredentialsPage() {
  useDocumentTitle("Credentials");
  return <Certificates />;
}
