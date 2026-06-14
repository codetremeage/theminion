import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary to-blue-900">
      <div className="text-center text-white max-w-2xl px-4">
        <h1 className="text-5xl font-bold mb-4">THE MINION</h1>
        <p className="text-2xl mb-6 text-gray-100">
          Autonomous Company Operating System
        </p>
        <p className="text-xl mb-12 text-gray-300">
          "Don't build a chatbot. Build a company."
        </p>
        <p className="text-gray-300 mb-8">
          Create an organization. Hire AI employees. Build extraordinary things together.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/register"
            className="px-8 py-3 bg-secondary text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Get Started
          </Link>
          <Link
            href="/login"
            className="px-8 py-3 bg-white text-primary rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Sign In
          </Link>
        </div>
      </div>
    </main>
  )
}
