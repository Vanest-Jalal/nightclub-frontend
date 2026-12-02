"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema } from "@/schemas/contactSchema";

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(contactSchema),
  });

  return (
    <form
      onSubmit={handleSubmit((data) => console.log(data))}
      className="mx-auto flex w-full max-w-[704px] flex-col gap-4 px-6 py-10 md:gap-6 md:py-16"
    >
      <input
        {...register("name")}
        type="text"
        placeholder="Your Name"
        aria-label="Your Name"
        className="w-full border border-white/50 bg-transparent px-3 py-3 text-white placeholder:text-white/70"
      />
      {errors.name && (
        <p className="text-sm text-pink-500">{errors.name.message}</p>
      )}

      <input
        {...register("email")}
        type="email"
        placeholder="Your Email"
        aria-label="Your Email"
        className="w-full border border-white/50 bg-transparent px-3 py-3 text-white placeholder:text-white/70"
      />
      {errors.email && (
        <p className="text-sm text-pink-500">{errors.email.message}</p>
      )}

      <textarea
        {...register("content")}
        placeholder="Your Comment"
        aria-label="Your Comment"
        rows={8}
        className="w-full border border-white bg-transparent p-3 text-white"
      />
      {errors.content && (
        <p className="text-sm text-pink-500">{errors.content.message}</p>
      )}

      <button
        type="submit"
        className="ml-auto w-32 border-y border-white py-3 text-white"
      >
        SEND
      </button>
    </form>
  );
}
