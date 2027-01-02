import { About } from "@/components/About"
import { Education } from "@/components/Education"
import { Experience } from "@/components/Experience"
import { Hero } from "@/components/Hero"
import { Work } from "@/components/Work"

export default function Home() {
  return (
    <>
      <Hero />
      <Work />
      <About />
      <Experience />
      <Education />
    </>
  )
}
