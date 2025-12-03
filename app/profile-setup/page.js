export const metadata = { title: "Profile Setup" };

export default function Page() {
  return (
    <section className="auth-wrapper">
      <div className="container d-flex justify-content-center">
        <div className="auth-card">
          <h4 className="auth-title">Set up your profile</h4>
          <div className="mb-3">
            <input type="text" className="form-control auth-input" placeholder="Your Name*" />
          </div>
          <div className="mb-3">
            <input type="tel" className="form-control auth-input" placeholder="Phone Number*" inputMode="numeric" pattern="[0-9]{10}" maxLength={10} />
          </div>
          <div className="mb-3">
            <input type="email" className="form-control auth-input" placeholder="Email ID" />
          </div>
          <div className="mb-3">
            <select className="form-select auth-input" defaultValue="">
              <option value="" disabled>Gender*</option>
              <option value="female">Female</option>
              <option value="male">Male</option>
              <option value="other">Other</option>
            </select>
          </div>
          <a href="/welcome" className="btn auth-primary-btn">Done</a>
        </div>
      </div>
    </section>
  );
}
