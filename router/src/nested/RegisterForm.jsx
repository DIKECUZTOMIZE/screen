import React from 'react'

const RegisterForm = () => {
  return (
     <div className=" min-h-screen bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-100 p-6">
      {/* Header */}
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Create Form</h1>

      {/* Form Card */}
      <div className="max-w-2xl bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-xl">
        <form className="space-y-4">
          {/* Name */}
          <div>
            <label className="block text-gray-600 mb-1">Name</label>
            <input
              type="text"
              placeholder="Enter name"
              className="w-full p-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-gray-600 mb-1">Email</label>
            <input
              type="email"
              placeholder="Enter email"
              className="w-full p-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-gray-600 mb-1">Password</label>
            <input
              type="password"
              placeholder="Enter password"
              className="w-full p-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          {/* Select */}
          <div>
            <label className="block text-gray-600 mb-1">Role</label>
            <select className="w-full p-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-indigo-400">
              <option>User</option>
              <option>Admin</option>
            </select>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white py-3 rounded-xl font-semibold hover:opacity-90 transition"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  )
}

export default RegisterForm