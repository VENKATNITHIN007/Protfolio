import { Metadata } from "next";
import { Hero } from "@/components/layout/Hero";
import { FeaturedProjects } from "@/components/layout/FeaturedProjects";
import { FeaturedBlogs } from "@/components/layout/FeaturedBlogs";
import { Main, Stack } from "@/components/shared/Layout";

export const metadata: Metadata = {
  title: "Home",
};

export default function HomePage() {
  return (
    <Main>
      
        <Hero />
        <FeaturedProjects />
        <FeaturedBlogs />
   
    </Main>
  );
}
