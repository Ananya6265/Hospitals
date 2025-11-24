import AddDoctorForm from "../components/AddDoctorForm";

export default function Dashboard() {
  return (
    <div className="container py-4">
      <h2 className="fw-bold">Admin Dashboard</h2>

      <AddDoctorForm />
    </div>
  );
}
