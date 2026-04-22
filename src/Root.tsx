import "./index.css";
import { Composition } from "remotion";
import { Presentation, presentationSchema } from "./Talexyus/Presentation";
import { TOTAL_DURATION } from "./Talexyus/constants";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="TalexyusPresentation"
        component={Presentation}
        durationInFrames={TOTAL_DURATION}
        fps={30}
        width={1920}
        height={1080}
        schema={presentationSchema}
        defaultProps={{
          headline: "Where vision meets velocity.",
          subline:
            "Talexyus is the modern platform that turns bold ideas into measurable outcomes — powered by expert talent, intelligent tooling, and relentless craft.",
          features: [
            {
              title: "Expert talent, on demand",
              description:
                "Tap into a vetted network of specialists ready to plug into your team and move work forward from day one.",
              icon: "✨",
            },
            {
              title: "Built for scale",
              description:
                "From first sprint to global rollout, our playbooks and platform grow with you — no rebuilds, no bottlenecks.",
              icon: "⚡",
            },
            {
              title: "Outcomes you can measure",
              description:
                "Transparent milestones, real-time dashboards, and honest reporting so you always know exactly where things stand.",
              icon: "\u{1F4C8}",
            },
          ],
          cta: "Let's build what's next.",
          url: "talexyus.com",
        }}
      />
    </>
  );
};
