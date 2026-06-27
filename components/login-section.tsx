"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginSection() {
  const [activeTab, setActiveTab] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  useEffect(() => {
    if (typeof window !== "undefined") {
      const href = window.location.href;
      const hasSignUp = href.includes("tab=signup") || href.includes("signup");
      const hasLoginHash = href.includes("#login");

      if (hasSignUp) {
        setActiveTab("signup");
      }
      
      // Force scroll to #login element on mount if hash is present
      if (hasLoginHash) {
        setTimeout(() => {
          const element = document.getElementById("login");
          if (element) {
            element.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }, 150); // Timeout to allow Next.js hydration and layout to settle
      }
    }
  }, []);

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/services?login=true&email=${encodeURIComponent(email)}`);
  };

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/services?register=true&email=${encodeURIComponent(email)}`);
  };

  return (
    <section id="login" className="py-12 bg-[#000c2a]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="bg-white rounded-lg overflow-hidden shadow-xl flex flex-col md:flex-row">
          {/* Left side - Light Illustration Image */}
          <div className="w-full md:w-1/2 relative min-h-[350px] bg-slate-50 flex items-center justify-center p-8">
            <Image
              src="/images/login-illustration.png"
              alt="SkillKwiz Platform Illustration"
              width={500}
              height={400}
              className="w-full h-auto max-h-[400px] object-contain rounded-lg animate-float"
              priority
            />
          </div>

          {/* Right side - Login / Signup Form */}
          <div className="w-full md:w-1/2 bg-[#00418d] p-8 flex items-center">
            <div className="w-full">
              {/* Tabs header */}
              <div className="flex border-b border-blue-400 mb-6">
                <button
                  type="button"
                  onClick={() => setActiveTab("signin")}
                  className={`pb-2 pr-6 font-bold text-lg transition-all ${
                    activeTab === "signin"
                      ? "text-white border-b-2 border-yellow-400"
                      : "text-gray-300 hover:text-white"
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("signup")}
                  className={`pb-2 px-6 font-bold text-lg transition-all ${
                    activeTab === "signup"
                      ? "text-white border-b-2 border-yellow-400"
                      : "text-gray-300 hover:text-white"
                  }`}
                >
                  Sign Up
                </button>
              </div>

              {activeTab === "signin" ? (
                /* Sign In Form */
                <form className="space-y-4" onSubmit={handleSignIn}>
                  <div>
                    <input
                      type="email"
                      placeholder="Email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-gray-200 text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                      required
                    />
                  </div>

                  <div>
                    <input
                      type="password"
                      placeholder="Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-gray-200 text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                      required
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <label className="flex items-center text-white cursor-pointer select-none text-sm">
                      <input type="checkbox" className="h-4 w-4 mr-2" />
                      Remember me
                    </label>
                    <a href="#" className="text-white hover:underline text-sm">
                      Forget Password?
                    </a>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#f73e5d] text-white p-3 rounded-md font-medium hover:bg-opacity-90 transition-all mt-2"
                  >
                    Sign In
                  </button>

                  <div className="text-center text-white mt-6">
                    <p className="mb-2 text-sm text-gray-300">— Or Login with —</p>
                    <div className="flex justify-center space-x-4 mb-4">
                      <button
                        type="button"
                        className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:opacity-90 transition-opacity"
                        aria-label="Login with Google"
                      >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path
                            d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
                            fill="white"
                          />
                          <path d="M17.2 10.8H12.8V7.2H11.2V10.8H6.8V12.4H11.2V16H12.8V12.4H17.2V10.8Z" fill="#DB4437" />
                        </svg>
                      </button>
                      <button
                        type="button"
                        className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:opacity-90 transition-opacity"
                        aria-label="Login with Apple"
                      >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path
                            d="M17.0532 12.5282C17.0699 14.0268 17.6762 15.4512 18.7212 16.4962C18.7678 16.5428 18.7911 16.6077 18.7857 16.6733C18.5987 17.6267 18.2697 18.5467 17.8122 19.3992C17.4222 20.1372 16.5372 21.0792 15.6392 21.0852C14.8042 21.0912 14.5022 20.6142 13.5372 20.6142C12.5722 20.6142 12.2342 21.0672 11.4522 21.0912C10.6042 21.1152 9.63221 20.0702 9.23421 19.3362C8.0022 17.3882 7.0252 13.7852 8.3042 11.3582C8.9342 10.1522 10.1042 9.3882 11.3642 9.3642C12.1762 9.3402 12.9342 9.8702 13.4582 9.8702C13.9822 9.8702 14.9232 9.2342 15.9192 9.3402C16.7372 9.3882 17.4702 9.7782 17.9822 10.4022C17.9941 10.4156 18.0026 10.4319 18.0069 10.4496C18.0112 10.4673 18.0111 10.4857 18.0067 10.5033C17.7647 11.1953 17.0622 12.0073 17.0532 12.5282Z"
                            fill="black"
                          />
                          <path
                            d="M15.0002 8.0002C15.0002 7.0722 14.6372 6.1802 14.0002 5.5372C13.3692 4.9002 12.4862 4.5312 11.5702 4.5002C11.5522 4.5002 11.5342 4.5092 11.5222 4.5212C11.5102 4.5332 11.5042 4.5512 11.5042 4.5692V4.5692C11.5042 5.4872 11.8672 6.3792 12.5042 7.0222C13.1352 7.6592 14.0182 8.0282 14.9342 8.0592C14.9522 8.0592 14.9702 8.0502 14.9822 8.0382C14.9942 8.0262 15.0002 8.0082 15.0002 7.9902V8.0002Z"
                            fill="black"
                          />
                        </svg>
                      </button>
                    </div>
                    <p className="text-sm text-gray-300">
                      Don&apos;t have an account?{" "}
                      <button
                        type="button"
                        onClick={() => setActiveTab("signup")}
                        className="text-yellow-400 font-bold hover:underline"
                      >
                        Sign Up
                      </button>
                    </p>
                  </div>
                </form>
              ) : (
                /* Sign Up Form */
                <form className="space-y-4" onSubmit={handleSignUp}>
                  <div>
                    <input
                      type="email"
                      placeholder="Email Address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-gray-200 text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                      required
                    />
                  </div>

                  <div>
                    <input
                      type="password"
                      placeholder="Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-gray-200 text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                      required
                    />
                  </div>

                  <div>
                    <input
                      type="password"
                      placeholder="Confirm Password"
                      className="w-full bg-gray-200 text-gray-800 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a8e8]"
                      required
                    />
                  </div>

                  <div className="flex items-center">
                    <label className="flex items-center text-white cursor-pointer select-none text-sm">
                      <input type="checkbox" className="h-4 w-4 mr-2" required />
                      I agree to the Terms & Conditions
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#f73e5d] text-white p-3 rounded-md font-medium hover:bg-opacity-90 transition-all mt-2"
                  >
                    Sign Up
                  </button>

                  <div className="text-center text-white mt-6">
                    <p className="mb-2 text-sm text-gray-300">— Or Sign Up with —</p>
                    <div className="flex justify-center space-x-4 mb-4">
                      <button
                        type="button"
                        className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:opacity-90 transition-opacity"
                        aria-label="Sign up with Google"
                      >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path
                            d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
                            fill="white"
                          />
                          <path d="M17.2 10.8H12.8V7.2H11.2V10.8H6.8V12.4H11.2V16H12.8V12.4H17.2V10.8Z" fill="#DB4437" />
                        </svg>
                      </button>
                      <button
                        type="button"
                        className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:opacity-90 transition-opacity"
                        aria-label="Sign up with Apple"
                      >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path
                            d="M17.0532 12.5282C17.0699 14.0268 17.6762 15.4512 18.7212 16.4962C18.7678 16.5428 18.7911 16.6077 18.7857 16.6733C18.5987 17.6267 18.2697 18.5467 17.8122 19.3992C17.4222 20.1372 16.5372 21.0792 15.6392 21.0852C14.8042 21.0912 14.5022 20.6142 13.5372 20.6142C12.5722 20.6142 12.2342 21.0672 11.4522 21.0912C10.6042 21.1152 9.63221 20.0702 9.23421 19.3362C8.0022 17.3882 7.0252 13.7852 8.3042 11.3582C8.9342 10.1522 10.1042 9.3882 11.3642 9.3642C12.1762 9.3402 12.9342 9.8702 13.4582 9.8702C13.9822 9.8702 14.9232 9.2342 15.9192 9.3402C16.7372 9.3882 17.4702 9.7782 17.9822 10.4022C17.9941 10.4156 18.0026 10.4319 18.0069 10.4496C18.0112 10.4673 18.0111 10.4857 18.0067 10.5033C17.7647 11.1953 17.0622 12.0073 17.0532 12.5282Z"
                            fill="black"
                          />
                          <path
                            d="M15.0002 8.0002C15.0002 7.0722 14.6372 6.1802 14.0002 5.5372C13.3692 4.9002 12.4862 4.5312 11.5702 4.5002C11.5522 4.5002 11.5342 4.5092 11.5222 4.5212C11.5102 4.5332 11.5042 4.5512 11.5042 4.5692V4.5692C11.5042 5.4872 11.8672 6.3792 12.5042 7.0222C13.1352 7.6592 14.0182 8.0282 14.9342 8.0592C14.9522 8.0592 14.9702 8.0502 14.9822 8.0382C14.9942 8.0262 15.0002 8.0082 15.0002 7.9902V8.0002Z"
                            fill="black"
                          />
                        </svg>
                      </button>
                    </div>
                    <p className="text-sm text-gray-300">
                      Already have an account?{" "}
                      <button
                        type="button"
                        onClick={() => setActiveTab("signin")}
                        className="text-yellow-400 font-bold hover:underline"
                      >
                        Sign In
                      </button>
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
