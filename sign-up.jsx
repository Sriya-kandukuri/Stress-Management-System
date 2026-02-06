// pages/sign-up.tsx

'use client';

import * as Clerk from '@clerk/elements/common';
import * as SignUp from '@clerk/elements/sign-up';

export default function SignUpPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-pink-100 to-blue-100 p-4">
      <SignUp.Root>
        <SignUp.Step
          name="start"
          className="w-full max-w-md space-y-6 rounded-2xl bg-white/90 px-6 py-10 shadow-xl ring-1 ring-gray-200"
        >
          <header className="text-center">
            <h1 className="text-3xl font-bold text-pink-600">Create Your Account 💖</h1>
            <p className="mt-2 text-sm text-gray-600">Join us on this journey to better mental health.</p>
          </header>

          <Clerk.Connection name="google">
            <button className="w-full flex items-center justify-center px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600">
              Sign up with Google
            </button>
          </Clerk.Connection>

          <div className="flex items-center justify-center">
            <span className="text-gray-400 text-sm">or</span>
          </div>

          <Clerk.Field name="username">
            <Clerk.Label className="block text-sm font-medium text-gray-700">Username</Clerk.Label>
            <Clerk.Input className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-pink-500 focus:border-pink-500" />
            <Clerk.FieldError className="text-red-500 text-sm mt-1" />
          </Clerk.Field>

          <Clerk.Field name="emailAddress">
            <Clerk.Label className="block text-sm font-medium text-gray-700">Email</Clerk.Label>
            <Clerk.Input className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-pink-500 focus:border-pink-500" />
            <Clerk.FieldError className="text-red-500 text-sm mt-1" />
          </Clerk.Field>

          <Clerk.Field name="password">
            <Clerk.Label className="block text-sm font-medium text-gray-700">Password</Clerk.Label>
            <Clerk.Input type="password" className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-pink-500 focus:border-pink-500" />
            <Clerk.FieldError className="text-red-500 text-sm mt-1" />
          </Clerk.Field>

          <SignUp.Action submit>
            <button className="w-full px-4 py-2 bg-pink-500 text-white rounded-md hover:bg-pink-600">
              Sign Up
            </button>
          </SignUp.Action>
        </SignUp.Step>

        <SignUp.Step name="verifications">
          <SignUp.Strategy name="email_code">
            <h2 className="text-center text-lg font-semibold text-gray-700">Verify Your Email 📧</h2>
            <Clerk.Field name="code">
              <Clerk.Label className="block text-sm font-medium text-gray-700">Verification Code</Clerk.Label>
              <Clerk.Input className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-pink-500 focus:border-pink-500" />
              <Clerk.FieldError className="text-red-500 text-sm mt-1" />
            </Clerk.Field>
            <SignUp.Action submit>
              <button className="w-full px-4 py-2 bg-pink-500 text-white rounded-md hover:bg-pink-600">
                Verify
              </button>
            </SignUp.Action>
          </SignUp.Strategy>
        </SignUp.Step>
      </SignUp.Root>
    </div>
  );
}
