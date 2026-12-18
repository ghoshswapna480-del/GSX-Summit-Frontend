// Server Component — composes static page sections and the interactive navigation.
import { Nav } from "@/components/layout/nav";
import { Hero } from "@/components/sections/hero";

export default function HomePage() {
  return <><Nav /><main><Hero /></main></>;
}
