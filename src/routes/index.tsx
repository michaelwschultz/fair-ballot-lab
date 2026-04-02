import { createFileRoute } from "@tanstack/react-router";

import { HomePage } from "../components/home/HomePage";

export const Route = createFileRoute("/")({
  component: IndexRoute,
});

function IndexRoute() {
  return (
    <main className="flex min-h-0 flex-1 flex-col">
      <HomePage />
    </main>
  );
}
