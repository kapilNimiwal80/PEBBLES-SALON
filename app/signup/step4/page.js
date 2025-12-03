export const metadata = { title: "Set Password" };

export default function Page() {
  return (
    <section className="auth-wrapper">
      <div className="container d-flex justify-content-center">
        <div className="auth-card">
          <h4 className="auth-title">Set Password</h4>
          <div className="mb-3">
            <input type="password" className="form-control auth-input" placeholder="Set Password" />
          </div>
          <div className="mb-3">
            <input type="password" className="form-control auth-input" placeholder="Retype Password" />
          </div>
          <a href="/signup/step5" className="btn auth-primary-btn">Done</a>
          <p className="auth-footer mt-3 mb-0">Already have an account?
            <a className="ms-1" href="/login.html">Login</a>
          </p>
        </div>
      </div>
    </section>
  );
}
