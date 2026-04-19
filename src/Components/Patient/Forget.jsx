import React from 'react'
import { Link } from 'react-router-dom'

function Forget() {
  return (
   <div class="h-screen flex flex-col items-center justify-center px-6 py-8 mx-auto md:h-screen lg:py-0">
      <a href="#" class="flex items-center mb-6 text-2xl font-semibold">
        <img class="w-20 h-10 mr-2" src="/img/oral_logo_1.png" alt="logo" />
        Healthcare
      </a>
      <div class="w-full rounded-lg shadow shadow-gray-950 md:mt-0 sm:max-w-md xl:p-0 ">
        <div class="p-6 space-y-4 md:space-y-6 sm:p-8">
          <h1 class="text-xl font-bold leading-tight tracking-tight md:text-2xl text-center">
            Forget your password
          </h1>
          <form class="space-y-4 md:space-y-6" action="#">
            <div>
              <label for="email" class="block mb-2 text-sm font-medium">
                Registered email
              </label>
              <input
                type="email"
                name="email"
                id="email"
                class="border border-gray-300 rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5"
                placeholder="abc@example.com"
                required
              />
            </div>
            <button
              type="submit"
              class="bg-blue-600 text-white w-full p-2 rounded-md hover:bg-blue-700 cursor-pointer"
            >
              Send Reset Link
            </button>
            <p class="text-sm text-center font-semibold">
              I remember my password?{" "}
              <Link
                to="/patient-login"
                class="font-medium text-primary-600 hover:underline dark:text-primary-500"
              >
                Login
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Forget