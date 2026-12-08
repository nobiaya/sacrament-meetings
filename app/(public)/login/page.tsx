
import LoginForm from '@/components/LoginForm';

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-6 py-10">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-md">
        <h1 className="mb-2 text-center text-2xl font-bold text-gray-900">
          Bishopric Login
        </h1>

        <p className="mb-8 text-center text-gray-600">
          Sign in to manage sacrament meeting schedules.
        </p>

        <LoginForm />
      </div>
    </main>
  );
}
