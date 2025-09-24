import React, { useEffect, useState } from "react";
import { supabase } from "./supabaseClient";

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Get session on load
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) setUser(data.session.user);
    });

    // Listen to auth state changes
    const { data: listener } = supabase.auth.onAuthStateChange(
      (event, session) => {
        if (session) setUser(session.user);
        else setUser(null);
      }
    );

    return () => listener.subscription.unsubscribe();
  }, []);

  const handleGoogleLogin = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        queryParams: {
          prompt: "select_account", // always show account chooser
        },
      },
    });
    if (error) console.log("Error:", error.message);
  };

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) console.log("Error:", error.message);
    setUser(null);
  };

  return (
    <div className="flex flex-col min-h-screen w-full items-center justify-between bg-gradient-to-br from-purple-600 to-pink-500">
      
      {/* Navbar */}
      <nav className="flex justify-between items-center p-6 w-full max-w-screen-xl mx-auto bg-white/20 backdrop-blur-md">
        <h1 className="text-2xl font-bold text-white">MySocialApp</h1>
      </nav>

      {/* Main Section */}
      <div className="flex flex-1 items-center justify-center w-full">
        {!user ? (
          <div className="bg-white rounded-3xl shadow-2xl p-12 w-full max-w-lg text-center">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Welcome to MySocialApp
            </h2>
            <p className="text-gray-600 mb-8">
              Connect, share, and discover with friends!
            </p>

            {/* Google Login Button */}
            <button
              onClick={handleGoogleLogin}
              className="flex items-center justify-center gap-3 w-full bg-white border border-gray-300 hover:bg-gray-100 text-gray-800 font-semibold py-3 rounded-lg shadow transition-all"
            >
              <img
                src="https://www.svgrepo.com/show/355037/google.svg"
                alt="Google"
                className="w-6 h-6"
              />
              Sign in with Google
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-3xl shadow-2xl p-12 w-full max-w-lg text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Hello, {user.user_metadata.full_name || user.email}!
            </h2>
            <p className="text-gray-600 mb-8">You are now logged in with Google.</p>

            {/* Logout Button */}
            <button
              onClick={handleLogout}
              className="bg-gray-800 hover:bg-gray-900 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              Logout
            </button>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="text-white text-center py-4 w-full max-w-screen-xl mx-auto">
        © 2025 MySocialApp. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
