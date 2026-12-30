import { About } from "@/components/About"
import { Contact } from "@/components/Contact"
import { Hero } from "@/components/Hero"
import { Work } from "@/components/Work"
import { Writing } from "@/components/Writing"

export default function Home() {
  return (
    <>
      <Hero />
      <Work />
      <About />
      <Writing />
      <Contact />
    </>
  )
}
