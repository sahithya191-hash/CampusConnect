import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-violet-50 text-slate-900">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-5 bg-white shadow-sm">
        <h1 className="text-2xl font-bold text-violet-700">
          CampusConnect
        </h1>

        <div className="flex items-center gap-6">
          <Link href="/" className="hover:text-violet-600">Home</Link>
          <a href="#features" className="hover:text-violet-600">Features</a>
          <Link href="/login" className="hover:text-violet-600">Login</Link>

          <Link
            href="/signup"
            className="bg-violet-600 text-white px-5 py-2 rounded-lg hover:bg-violet-700 transition"
          >
            Sign Up
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="text-center py-24 px-6 bg-gradient-to-r from-violet-700 via-purple-600 to-fuchsia-500 text-white">

        <h2 className="text-5xl font-bold mb-6">
          Your Campus, Your Voice!
        </h2>

        <p className="text-lg max-w-2xl mx-auto mb-8 text-purple-100">
          A smarter way to report campus problems, track complaints
          and make your college a better place.
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
  <Link
    href="/login?role=student"
    className="bg-white text-violet-700 px-7 py-3 rounded-lg font-semibold hover:bg-violet-100 transition"
  >
    Student Portal
  </Link>

  <Link
    href="/login?role=admin"
    className="border border-white px-7 py-3 rounded-lg font-semibold hover:bg-white hover:text-violet-700 transition"
  >
    Admin Portal
  </Link>
</div>
        
        
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-8">

        <h2 className="text-3xl font-bold text-center mb-12 text-violet-900">
          What Can You Do?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">

          <div className="bg-white p-8 rounded-xl shadow-md text-center hover:shadow-xl hover:-translate-y-1 transition">
            <div className="text-4xl mb-4">📝</div>
            <h3 className="text-xl font-bold mb-3 text-violet-800">Report Issues</h3>
            <p className="text-gray-600">
              Easily submit complaints about classrooms, hostels,
              laboratories and campus facilities.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-md text-center hover:shadow-xl hover:-translate-y-1 transition">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-xl font-bold mb-3 text-violet-800">Track Progress</h3>
            <p className="text-gray-600">
              Monitor your complaints and check whether they are
              pending, in progress or resolved.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-md text-center hover:shadow-xl hover:-translate-y-1 transition">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-xl font-bold mb-3 text-violet-800">Quick Resolution</h3>
            <p className="text-gray-600">
              Help college administrators identify problems
              and take action faster.
            </p>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-violet-950 text-white text-center py-6">
        <p>© 2026 CampusConnect. Making Campus Life Better.</p>
      </footer>

    </main>
  );
}