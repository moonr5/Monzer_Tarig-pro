import Robotics from "../components/Robotics";
import Skills from "../components/Skills";
import useDocumentTitle from "../lib/useDocumentTitle";

export default function Practice() {
  useDocumentTitle("Practice");
  return (
    <>
      <section className="section">
        <div className="page">
          <Robotics />
        </div>
      </section>
      <Skills />
    </>
  );
}
