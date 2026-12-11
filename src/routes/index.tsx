import { createFileRoute } from "@tanstack/react-router";
import { Explorer } from "../universe/Explorer";

export const Route = createFileRoute("/")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "COSMOS — Deep Space Explorer" },
      { name: "description", content: "Explore an artistic interactive 3D universe of spiral galaxies, nebulae, star clusters and black holes." },
      { property: "og:title", content: "COSMOS — Deep Space Explorer" },
      { property: "og:description", content: "Explore an artistic interactive 3D universe of spiral galaxies, nebulae, star clusters and black holes." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Explorer,
});
