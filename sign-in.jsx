'use client';

import * as Clerk from '@clerk/elements/common';
import * as SignIn from '@clerk/elements/sign-in';

export default function SignInPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 to-pink-100 p-4">
      <SignIn.Root>
        <SignIn.Step
          name="start"
          className="w-full max-w-md space-y-6 rounded-2xl bg-white/90 px-6 py-10 shadow-xl ring-1 ring-gray-200"
        >
          <header className="text-center">
            <h1 className="text-3xl font-bold text-blue-600">Welcome Back 💫</h1>
            <p className="mt-2 text-sm text-gray-600">Log in to continue your journey.</p>
          </header>

          <Clerk.Connection name="google">
            <button
              type="button"
              className="w-full flex items-center justify-center px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
            >
              Sign in with Google
            </button>
          </Clerk.Connection>

          <div className="flex items-center justify-center">
            <span className="text-gray-400 text-sm">or</span>
          </div>

          <Clerk.Field name="identifier">
            <Clerk.Label className="block text-sm font-medium text-gray-700">
              Email or Username
            </Clerk.Label>
            <Clerk.Input className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500" />
            <Clerk.FieldError className="text-red-500 text-sm mt-1" />
          </Clerk.Field>

          <Clerk.Field name="password">
            <Clerk.Label className="block text-sm font-medium text-gray-700">
              Password
            </Clerk.Label>
            <Clerk.Input
              type="password"
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
            <Clerk.FieldError className="text-red-500 text-sm mt-1" />
          </Clerk.Field>

          <SignIn.Action submit>
            <button
              type="submit"
              className="w-full px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
            >
              Log In
            </button>
          </SignIn.Action>
        </SignIn.Step>
      </SignIn.Root>
    </div>
  );
}
