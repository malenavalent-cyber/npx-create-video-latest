import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { z } from "zod";
import { Background } from "./Background";
import { CTAScene } from "./CTAScene";
import { FEATURE_COUNT, SCENE_DURATIONS } from "./constants";
import { FeatureScene } from "./FeatureScene";
import { IntroScene } from "./IntroScene";
import { TaglineScene } from "./TaglineScene";

const featureSchema = z.object({
  title: z.string(),
  description: z.string(),
  icon: z.string(),
});

export const presentationSchema = z.object({
  headline: z.string(),
  subline: z.string(),
  features: z.array(featureSchema).length(FEATURE_COUNT),
  cta: z.string(),
  url: z.string(),
});

export type PresentationProps = z.infer<typeof presentationSchema>;

export const Presentation: React.FC<PresentationProps> = ({
  headline,
  subline,
  features,
  cta,
  url,
}) => {
  const introStart = 0;
  const taglineStart = introStart + SCENE_DURATIONS.intro;
  const featuresStart = taglineStart + SCENE_DURATIONS.tagline;
  const ctaStart = featuresStart + SCENE_DURATIONS.feature * FEATURE_COUNT;

  return (
    <AbsoluteFill>
      <Background />

      <Sequence from={introStart} durationInFrames={SCENE_DURATIONS.intro}>
        <IntroScene />
      </Sequence>

      <Sequence from={taglineStart} durationInFrames={SCENE_DURATIONS.tagline}>
        <TaglineScene headline={headline} subline={subline} />
      </Sequence>

      {features.map((feature, index) => (
        <Sequence
          key={`${feature.title}-${index}`}
          from={featuresStart + index * SCENE_DURATIONS.feature}
          durationInFrames={SCENE_DURATIONS.feature}
        >
          <FeatureScene
            index={index}
            total={features.length}
            title={feature.title}
            description={feature.description}
            icon={feature.icon}
          />
        </Sequence>
      ))}

      <Sequence from={ctaStart} durationInFrames={SCENE_DURATIONS.cta}>
        <CTAScene cta={cta} url={url} />
      </Sequence>
    </AbsoluteFill>
  );
};
