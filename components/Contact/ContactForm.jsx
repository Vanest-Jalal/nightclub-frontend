"use client";

export default function ContactForm() {
  return (
    <form className="mx-auto flex w-full max-w-[704px] flex-col gap-4 px-6 py-10 md:gap-6 md:py-16">
      <input
        className="w-full border border-white/50 bg-transparent px-3 py-3 text-white placeholder:text-white/70"
        type="text"
        placeholder="Your Name"
        aria-label="Your Name"
        className="w-full border border-white bg-transparent p-3 text-white"
      />

      <input
        className="w-full border border-white/50 bg-transparent px-3 py-3 text-white placeholder:text-white/70"
        type="email"
        placeholder="Your Email"
        aria-label="Your Email"
        className="w-full border border-white bg-transparent p-3 text-white"
      />

      <textarea
        placeholder="Your Comment"
        aria-label="Your Comment"
        rows={8}
        className="w-full border border-white bg-transparent p-3 text-white"
      />

      <button
        type="submit"
        className="ml-auto w-32 border-y border-white py-3 text-white"
      >
        SEND
      </button>
    </form>
  );
}
