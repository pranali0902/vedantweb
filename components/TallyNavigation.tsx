import Link from "next/link";

export default function TallyNavigation() {
  return (
    <nav className="tally-navigation">

      <Link href="/tally">Home</Link>

      <Link href="/tally/whats-new">
        What's New
      </Link>

      <Link href="/tally/features">
        Features
      </Link>

      <Link href="/tally/server">
        Tally Server
      </Link>

    </nav>
  );
}