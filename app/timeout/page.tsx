"use client";
import { useRouter } from "next/navigation";

export default function TimeoutPage() {
  const router = useRouter();
  const navigateToDashboard = () => {
    router.push("/");
  };
  return (
    <div className="flex flex-col items-center justify-center mt-28 ">
      <div className="text-4xl">You have been timed out!</div>
      <div>
        <button className="mt-10" onClick={() => navigateToDashboard()}>
          Dashboard
        </button>
      </div>
    </div>
  );
}
