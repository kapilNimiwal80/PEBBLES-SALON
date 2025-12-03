export const metadata = { title: "Dashboard" };
import DashboardPopup from "../../components/DashboardPopup";

export default function Page() {
  return (
    <section className="auth-wrapper">
      <div className="container">
        <h3 style={{ fontWeight: 700 }}>Welcome to your Dashboard</h3>
        <p>Explore services, manage bookings, and view offers.</p>
        <DashboardPopup />
      </div>
    </section>
  );
}
