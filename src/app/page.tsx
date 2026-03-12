import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F7F9FB] font-sans">
      <main className="flex flex-col items-center gap-8 p-8">
        <h1 className="text-3xl font-semibold text-[#1F2933]">
          Aquarium
        </h1>
        <p className="text-[#6B7280]">
          Interactive 3D fish tank
        </p>
        <Link
          href="/s1"
          className="rounded-full bg-[#3EC6B6] px-6 py-3 font-medium text-white transition-colors hover:bg-[#2eb5a6]"
        >
          Enter Aquarium
        </Link>
      </main>
    </div>
  );
}
