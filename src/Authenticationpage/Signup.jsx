import React from 'react'

const Signup = () => {
  return (
 <div className="bg-sky-200 w-full h-[620px] flex justify-center items-center">
      <div className="border rounded-lg shadow-lg bg-white w-[400px] p-6">
        {/* Bigger title */}
        <h1 className="text-4xl text-center font-bold font-mono mb-6">
          Please Signup here
        </h1>

        {/* Reduced spacing but bigger fonts */}
        <form action="#" method="get" className="space-y-6">
          {/* Username */}
          <div className="grid grid-cols-2 gap-3 items-center">
            <label
              htmlFor="username"
              className="block text-lg font-medium text-gray-900"
            >
              Username
            </label>
            <input
              id="username"
              type="text"
              name="username"
              placeholder="janesmith"
              className="block w-full rounded-md border border-gray-300 bg-white py-2 px-3 text-lg text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Password */}
          <div className="grid grid-cols-2 gap-3 items-center">
            <label
              htmlFor="password"
              className="block text-lg font-medium text-gray-900"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              name="password"
              placeholder="••••••••"
              className="block w-full rounded-md border border-gray-300 bg-white py-2 px-3 text-lg text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Email */}
          <div className="grid grid-cols-2 gap-3 items-center">
            <label
              htmlFor="email"
              className="block text-lg font-medium text-gray-900"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="abc@gmail.com"
              className="block w-full rounded-md border border-gray-300 bg-white py-2 px-3 text-lg text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Button */}
          <div className="flex justify-center">
            <button
              type="submit"
              className="mt-4 px-6 py-2 bg-blue-500 text-white rounded-md shadow hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400 text-lg font-semibold"
            >
              Login
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Signup