import { Drift } from "@/components/ui/Drift";
import { MaskReveal } from "@/components/ui/MaskReveal";
import { ScrubText } from "@/components/ui/ScrubText";
import { home } from "@/content/home";

export function IntroCollage() {
  return (
    <section data-tone="light" className="relative overflow-hidden bg-ivory py-32 text-ink md:py-52">
      <div className="mx-auto grid max-w-[1600px] gap-20 px-5 md:grid-cols-12 md:px-10">
        <div className="md:col-span-6 md:pt-28">
          <p className="label text-gold-deep">Who we are</p>
          <ScrubText
            text={home.statement}
            className="mt-8 font-display text-[clamp(2rem,4.4vw,4.5rem)] leading-[1.06] tracking-[-0.03em]"
          />
        </div>

        <div className="relative h-[85vh] md:col-span-6 md:h-[100vh]">
          <Drift speed={50} className="absolute left-0 top-0 w-[58%]">
            <MaskReveal slot="home/intro-a" variant="diagonal" ratio="4/5" />
          </Drift>
          <Drift speed={-70} className="absolute right-0 top-[24%] w-[44%]">
            <MaskReveal slot="home/intro-b" variant="circle" ratio="1/1" />
          </Drift>
          <Drift speed={30} className="absolute bottom-0 left-[14%] w-[52%]">
            <MaskReveal slot="home/intro-c" variant="left" ratio="3/2" />
          </Drift>
        </div>
      </div>
    </section>
  );
}