"use client";

import { auth } from "@/src/lib/firebase";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { useRouter } from "next/navigation";

export default function Home() {
  const provider = new GoogleAuthProvider();
  const router = useRouter();

  const login = async () => {
    try {
      await signInWithPopup(auth, provider);
      router.push("/dashboard");
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#5f72ff] via-[#8f6bf4] to-[#fbc2eb] font-sans">
      <div className="relative w-[420px] rounded-[2.8rem] bg-white/25 backdrop-blur-2xl border border-white/40 shadow-[0_20px_60px_rgba(0,0,0,0.25)] p-14 text-center">

        {/* Soft glow */}
        <div className="absolute -top-20 -right-20 w-48 h-48 bg-pink-300/40 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-20 -left-20 w-48 h-48 bg-indigo-300/40 rounded-full blur-3xl"></div>

        <h1 className="text-4xl font-black text-white drop-shadow mb-10 tracking-tight">
        Welcome Back
        </h1>
        <button
          onClick={login}
          className="w-full py-4 rounded-2xl font-extrabold text-lg text-white
                     bg-gradient-to-r from-indigo-500 to-pink-400
                     hover:brightness-110 hover:scale-[1.04]
                     transition-all duration-300 shadow-xl active:scale-95"
        >
          SIGN IN WITH GOOGLE
        </button>

        <p className="text-xs text-white/60 mt-10 tracking-wide">
          Secure login powered by Firebase
        </p>
      </div>
    </div>
  );
}
