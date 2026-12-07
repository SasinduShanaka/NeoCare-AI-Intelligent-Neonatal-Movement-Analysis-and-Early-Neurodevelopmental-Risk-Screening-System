import Link from "next/link";
import { Button } from "@/components/ui/button";
export default function NotFound() {
  return (
    <div className="empty-state">
      <h1>This page is not available</h1>
      <p>Return to the NeoCare AI workspace to continue the demonstration.</p>
      <Button asChild>
        <Link href="/">Return to overview</Link>
      </Button>
    </div>
  );
}
