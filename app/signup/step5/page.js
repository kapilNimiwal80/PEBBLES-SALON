export const metadata = { title: "Creating Account" };
import ProgressBar from "../../../components/ProgressBar";

export default function Page() {
  return (
    <section className="auth-wrapper">
      <div className="container d-flex justify-content-center">
        <div className="auth-card text-center">
          <h5 className="mb-3" style={{ color: "#BC0000", fontWeight: 700 }}>Please wait, We are creating your account</h5>
          <ProgressBar />
        </div>
      </div>
    </section>
  );
}
