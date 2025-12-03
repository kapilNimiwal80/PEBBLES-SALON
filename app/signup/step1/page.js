export const metadata = { title: "Sign up" };
import SignupTabs from "../../../components/SignupTabs";

export default function Page() {
  return (
    <section className="auth-wrapper">
      <div className="container d-flex justify-content-center">
        <div className="auth-card">
          <SignupTabs />
        </div>
      </div>
    </section>
  );
}
