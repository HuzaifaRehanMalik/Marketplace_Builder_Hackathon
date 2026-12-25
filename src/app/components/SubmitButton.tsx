"use client";
import { useFormStatus } from "react-dom";

export default function SubmitButton({ children, disabled = false }: { children: React.ReactNode; disabled?: boolean }) {
  const { pending } = useFormStatus();
  return (
    <button
      disabled={pending || disabled}
      className="block mx-auto border border-black w-[300px] max-w-full h-[50px] rounded-xl hover:bg-gray-100 disabled:opacity-50"
    >
      {pending ? "Please wait..." : children}
    </button>
  );
}
