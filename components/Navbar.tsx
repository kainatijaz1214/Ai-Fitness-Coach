import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex gap-5 p-5 border-b">
      <Link href="/">Home</Link>
      <Link href="/workouts">Workouts</Link>
      <Link href="/nutrition">Nutrition</Link>
      <Link href="/progress">Progress</Link>
      <Link href="/ai-coach">AI Coach</Link>
      <Link href="/profile">Profile</Link>
      <Link href="/about">About</Link>
    </nav>
  );
}