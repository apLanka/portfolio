import { AboutBento } from "@/components/AboutBento"
import { Hero } from "@/components/Hero"
import { Projects } from "@/components/Projects"
import { WritingList } from "@/components/WritingList"

export default function Home() {
  return (
    <>
      <Hero />
      <div className="w-full bg-[#F6F6F6] rounded-t-[32px] md:rounded-t-[44px] border-t border-[#EFEFEF] pb-6">
        <Projects />
        <AboutBento />
        <WritingList />
      </div>
    </>
  )
}
