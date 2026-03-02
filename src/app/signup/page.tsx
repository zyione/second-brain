import { AuthForm } from '@/components/AuthForm'

export default function SignupPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4 bg-slate-950">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
          Second Brain
        </h1>
        <p className="text-slate-400 mt-2">Create an account to start capturing.</p>
      </div>

      <AuthForm type="signup" />
    </div>
  )
}
