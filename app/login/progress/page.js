export const metadata = { title: "Logging in" };
import ProgressBar from "../../../components/ProgressBar";
import AutoRedirect from "../../../components/AutoRedirect";

export default function Page() {
  return (
    <section className="auth-wrapper">
      <div className="container d-flex justify-content-center">
        <div className="auth-card text-center">
          <h5 className="mb-3" style={{ color: "#BC0000", fontWeight: 700 }}>Please wait, We are logging you in</h5>
          <ProgressBar />
          <AutoRedirect to="/profile-setup" delayMs={3500} />
        </div>
      </div>
    </section>
  );
}
