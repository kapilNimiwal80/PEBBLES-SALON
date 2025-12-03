export const metadata = { title: "Sign up" };

export default function Page() {
  return (
    <section className="auth-wrapper">
      <div className="container d-flex justify-content-center">
        <div className="auth-card">
          <h4 className="auth-title">Sign up</h4>
          <div className="mb-3">
            <input type="email" className="form-control auth-input" defaultValue="sahil123@gmail.com" />
          </div>
          <div className="mb-3">
            <input type="text" className="form-control auth-input" placeholder="Enter OTP" />
          </div>
          <a href="/signup/step3" className="btn auth-primary-btn mb-2">Resend OTP in 30s</a>
          <p className="auth-footer mb-0">Already have an account?
            <a className="ms-1" href="/login.html">Login</a>
          </p>
        </div>
      </div>
    </section>
  );
}
