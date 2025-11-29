"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import TopNav from "@/components/TopNav";

const schema = yup.object().shape({
  username: yup.string().required("Username is required"),
  password: yup.string().required("Password is required"),
});

// Define the form data interface
interface LoginFormData {
  username: string;
  password: string;
}



export default function Page() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data: LoginFormData) => {
    console.log(data);
    localStorage.setItem("loggedIn", "true");
    router.push("/catalogue");
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <TopNav showProfile={false} />

      <main className="flex-1 flex items-center justify-center bg-white">
        <div className="w-full max-w-[400px] px-4">
          <div className="flex flex-col items-center mb-8">
            <div className="w-12 h-12 bg-[#1a1b4b] rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h2 className="text-2xl text-gray-800">Sign in</h2>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <input
                id="username"
                placeholder="Email Address"
                {...register("username")}
                className="w-full px-3 py-2 border border-gray-200 rounded focus:outline-none focus:border-blue-500 transition-colors"
              />
              {errors.username && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.username.message}
                </p>
              )}
            </div>

            <div>
              <input
                id="password"
                placeholder="Password"
                {...register("password")}
                type="password"
                className="w-full px-3 py-2 border border-gray-200 rounded focus:outline-none focus:border-blue-500 transition-colors"
              />
              {errors.password && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-[#1a1b4b] hover:bg-[#2c2d6e] text-white text-sm font-medium rounded transition-colors duration-200 cursor-pointer"
            >
              Sign In
            </button>

            <div className="flex justify-between text-s">
              <button type="button" className="text-[#1a1b4b] hover:underline">
                Forgot password?
              </button>
              <div className="text-gray-600">
                Dont have an account? <button type="button" className="text-[#1a1b4b] hover:underline">Sign Up</button>
              </div>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
