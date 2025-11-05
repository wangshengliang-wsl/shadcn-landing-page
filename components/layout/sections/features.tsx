import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { icons } from "lucide-react";

interface FeaturesProps {
  icon: string;
  title: string;
  description: string;
}

const featureList: FeaturesProps[] = [
  {
    icon: "TabletSmartphone",
    title: "移动端友好",
    description:
      "完美适配各种移动设备，为用户提供流畅的移动端体验，随时随地访问。",
  },
  {
    icon: "BadgeCheck",
    title: "社交证明",
    description:
      "展示真实的用户评价和成功案例，建立可信度，让潜在客户更有信心。",
  },
  {
    icon: "Goal",
    title: "精准内容",
    description:
      "针对目标受众定制内容，确保每个访客都能找到他们需要的信息。",
  },
  {
    icon: "PictureInPicture",
    title: "强大的视觉效果",
    description:
      "运用高质量的图片和视频，以视觉冲击力吸引用户注意，提升品牌形象。",
  },
  {
    icon: "MousePointerClick",
    title: "清晰的行动号召",
    description:
      "明确的按钮和引导语，让用户知道下一步该做什么，提高转化率。",
  },
  {
    icon: "Newspaper",
    title: "清晰的标题",
    description:
      "简洁有力的标题传达核心价值，让访客在几秒内就能了解您的服务。",
  },
];

export const FeaturesSection = () => {
  return (
    <section id="features" className="container py-24 sm:py-32">
      <h2 className="text-lg text-primary text-center mb-2 tracking-wider">
        功能特色
      </h2>

      <h2 className="text-3xl md:text-4xl text-center font-bold mb-4">
        我们的与众不同之处
      </h2>

      <h3 className="md:w-1/2 mx-auto text-xl text-center text-muted-foreground mb-8">
        我们提供一整套完善的功能，从移动端适配到精准营销，从视觉设计到用户体验，全方位满足您的需求。
      </h3>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {featureList.map(({ icon, title, description }) => (
          <div key={title}>
            <Card className="h-full bg-background border-0 shadow-none">
              <CardHeader className="flex justify-center items-center">
                <div className="bg-primary/20 p-2 rounded-full ring-8 ring-primary/10 mb-4">
                  <Icon
                    name={icon as keyof typeof icons}
                    size={24}
                    color="hsl(var(--primary))"
                    className="text-primary"
                  />
                </div>

                <CardTitle>{title}</CardTitle>
              </CardHeader>

              <CardContent className="text-muted-foreground text-center">
                {description}
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </section>
  );
};
