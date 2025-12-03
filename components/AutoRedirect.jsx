"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AutoRedirect({ to, delayMs = 3000 }) {
  const router = useRouter();
  useEffect(() => {
    const t = setTimeout(() => router.push(to), delayMs);
    return () => clearTimeout(t);
  }, [router, to, delayMs]);
  return null;
}
