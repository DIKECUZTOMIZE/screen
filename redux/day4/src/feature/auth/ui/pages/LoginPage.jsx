import React from "react";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">
      <div className="w-full max-w-md text-white">
        
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg"
            alt="Spotify"
            className="w-10"
          />
        </div>

        {/* Heading */}
        <h1 className="text-3xl font-bold text-center mb-6">
          Sign up to start listening
        </h1>

        {/* Email Input */}
        <label className="block mb-2 text-sm">Email address</label>
        <input
          type="email"
          placeholder="name@domain.com"
          className="w-full p-3 rounded-md bg-black border border-gray-600 text-white focus:outline-none focus:border-white mb-4"
        />

        {/* Next Button */}
        <button className="w-full bg-green-500 text-black font-semibold py-3 rounded-full mb-4 hover:bg-green-400 transition">
          Next
        </button>

        {/* Divider */}
        <div className="flex items-center gap-3 mb-4">
          <div className="flex-1 h-px bg-gray-600"></div>
          <span className="text-sm text-gray-400">or</span>
          <div className="flex-1 h-px bg-gray-600"></div>
        </div>

        {/* Buttons */}
        <button className="w-full border border-gray-600 py-3 rounded-full mb-3 flex items-center justify-center gap-2 hover:border-white transition">
          📱 Sign up with phone number
        </button>

        <button className="w-full border border-gray-600 py-3 rounded-full mb-3 flex items-center justify-center gap-2 hover:border-white transition">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/0/09/IOS_Google_icon.png"
            alt="Google"
            className="w-5"
          />
          Sign up with Google
        </button>

        <button className="w-full border border-gray-600 py-3 rounded-full mb-6 flex items-center justify-center gap-2 hover:border-white transition">
          🍎 Sign up with Apple
        </button>

        {/* Footer */}
        <p className="text-center text-sm text-gray-400">
          Already have an account?{" "}
          <span className="text-white font-medium cursor-pointer hover:underline">
            Log in
          </span>
        </p>
      </div>
    </div>
  );
}