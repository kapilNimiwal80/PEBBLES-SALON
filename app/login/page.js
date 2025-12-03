export const metadata = { title: "Login" };

export default function Page() {
  return (
    <section className="auth-wrapper">
      <div className="container d-flex justify-content-center">
        <div className="auth-card">
          <h4 className="auth-title">Log in</h4>
          <div className="mb-3">
            <input type="email" className="form-control auth-input" placeholder="Enter your Email" />
          </div>
          <div className="mb-3">
            <div className="input-group">
              <input type="password" className="form-control auth-input" placeholder="Enter Password" />
              <span className="input-group-text">👁️</span>
            </div>
          </div>
          <a href="/login/progress" className="btn auth-primary-btn">Login</a>
          <p className="auth-footer mt-3 mb-0">Don’t have an account?
            <a className="ms-1" href="/signup">Signup</a>
          </p>
        </div>
      </div>
    </section>
  );
}
