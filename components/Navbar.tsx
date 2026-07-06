export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-10 py-5 bg-white shadow">
      <h1 className="text-2xl font-bold text-blue-700">
        VA Services
      </h1>

      <div className="space-x-6">
        <a href="#">Home</a>
        <a href="#">Services</a>
        <a href="#">About</a>
        <a href="#">Contact</a>
      </div>
    </nav>
  );
}