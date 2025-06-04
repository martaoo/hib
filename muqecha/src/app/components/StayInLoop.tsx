"use client";

import type React from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { Send } from "lucide-react";
import { subscribeToNewsletter } from "@/app/services/api";

const StayInLoop = () => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    try {
      setIsSubmitting(true);
      await subscribeToNewsletter(email);

      setIsSuccess(true);
      setEmail("");

      // Reset success message after 3 seconds
      setTimeout(() => setIsSuccess(false), 3000);
    } catch (error) {
      console.error("Subscription failed:", error);
      // You can add error handling here if needed
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="bg-[#121116] text-white flex items-center justify-center w-full py-26 px-4">
      <div className="w-full max-w-6xl mx-auto">
        <div className="rounded-2xl bg-[#B30000] shadow-lg">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4 p-4 sm:p-6 md:p-8">
            {/* Text content */}
            <div className="space-y-1 text-center lg:text-left">
              <h2 className="text-xl text-white sm:text-2xl font-bold font-display">
                Stay in the loop
              </h2>
              <p className="text-sm text-white max-w-md font-body">
                Subscribe to receive the latest news and updates about Muqecha.
              </p>
            </div>

            {/* Form */}
            <div className="w-full lg:w-auto py-2">
              <form
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto"
              >
                <div className="relative w-full sm:w-auto font-body">
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter Email Address"
                    className="bg-white backdrop-blur-sm  w-full sm:w-64 text-black placeholder:text-black focus:ring-2 focus:ring-white/50 h-10"
                    disabled={isSubmitting || isSuccess}
                    required
                  />
                  {isSuccess && (
                    <div className="absolute inset-0 flex items-center justify-center bg-green-500 text-white rounded-md animate-fade-in">
                      Subscribed!
                    </div>
                  )}
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting || isSuccess}
                  className="h-10 bg-white text-[#B30000] hover:bg-white/90 border-2 border-transparent hover:scale-105 transition-all duration-300 font-medium"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <span className="h-3 w-3 border-2 border-[#B30000] border-t-transparent rounded-full animate-spin"></span>
                      Processing
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      Subscribe <Send className="h-3 w-3" />
                    </span>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default StayInLoop;
