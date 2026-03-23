"use client";

import { useRouter } from "next/navigation";

export default function Footer() {
  const router = useRouter();

  return (
    <footer className="text-center py-6 text-gray-500 text-sm">
      © 2026 Nitik Sharma
      {/* Hidden admin access */}
      <span
        onClick={() => router.push("/admin")}
        className="ml-2 cursor-pointer opacity-0 hover:opacity-100"
      >
        •
      </span>
    </footer>
  );
}
