import { TimelineHero } from "@/components/timeline-hero"
import { StorySection } from "@/components/story-section"
import { TimelineEvents } from "@/components/timeline-events"
import { SpecialMoments } from "@/components/special-moments"
import { FinalCta } from "@/components/final-cta"

export default function Home() {
  return (
    <main className="min-h-screen">
      <div id="nossa-historia">
        <StorySection />
      </div>
      <div id="linha-do-tempo">
        <TimelineHero />
      </div>
      <div id="timeline-eventos">
        <TimelineEvents />
      </div>
      <div id="momentos-especiais">
        <SpecialMoments />
      </div>
      <div id="final">
        <FinalCta />
      </div>
    </main>
  )
}
