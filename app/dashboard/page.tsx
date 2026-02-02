"use client";

import { signOut } from "firebase/auth";
import { auth } from "@/src/lib/firebase";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();

  const logout = async () => {
    await signOut(auth);
    router.push("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#5f72ff] via-[#8f6bf4] to-[#fbc2eb] font-sans">
      <div className="relative w-[420px] rounded-[2.8rem] bg-white/25 backdrop-blur-2xl border border-white/40 shadow-[0_20px_60px_rgba(0,0,0,0.25)] p-14 text-center">

        {/* Soft glow */}
        <div className="absolute -top-20 -right-20 w-48 h-48 bg-pink-300/40 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-20 -left-20 w-48 h-48 bg-indigo-300/40 rounded-full blur-3xl"></div>

        <h1 className="text-4xl font-extrabold text-white drop-shadow mb-2 tracking-tight leading-tight">
          Welcome Back
        </h1>

        <p className="text-white/80 mb-12 text-[15px] font-medium tracking-wide">
          You have successfully signed in
        </p>

        <button
          onClick={logout}
          className="w-full py-4 rounded-2xl font-bold text-[17px] uppercase tracking-wider text-white
                     bg-gradient-to-r from-indigo-500 to-pink-400
                     hover:brightness-110 hover:scale-[1.04]
                     transition-all duration-300 shadow-xl active:scale-95"
        >
          Log out
        </button>
      </div>
    </div>
  );
}
