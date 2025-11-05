import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { icons } from "lucide-react";

interface BenefitsProps {
  icon: string;
  title: string;
  description: string;
}

const benefitList: BenefitsProps[] = [
  {
    icon: "Blocks",
    title: "建立品牌信任",
    description:
      "通过专业的设计和优质的内容，建立强大的品牌形象，赢得客户的信任和认可。",
  },
  {
    icon: "LineChart",
    title: "获取更多潜在客户",
    description:
      "优化的用户体验和有效的营销策略，帮助您吸引更多的潜在客户，扩大业务范围。",
  },
  {
    icon: "Wallet",
    title: "提高转化率",
    description:
      "通过精心设计的用户流程和清晰的行动号召，显著提高访客到客户的转化率。",
  },
  {
    icon: "Sparkle",
    title: "测试营销创意",
    description:
      "快速验证和测试不同的营销策略，找到最适合您业务的推广方式。",
  },
];

export const BenefitsSection = () => {
  return (
    <section id="benefits" className="container py-24 sm:py-32">
      <div className="grid lg:grid-cols-2 place-items-center lg:gap-24">
        <div>
          <h2 className="text-lg text-primary mb-2 tracking-wider">优势特点</h2>

          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            您通往成功的捷径
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            我们提供全面的解决方案，帮助您的业务快速成长。从品牌建设到客户转化，每一步都为您的成功铺平道路。
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-4 w-full">
          {benefitList.map(({ icon, title, description }, index) => (
            <Card
              key={title}
              className="bg-muted/50 dark:bg-card hover:bg-background transition-all delay-75 group/number"
            >
              <CardHeader>
                <div className="flex justify-between">
                  <Icon
                    name={icon as keyof typeof icons}
                    size={32}
                    color="hsl(var(--primary))"
                    className="mb-6 text-primary"
                  />
                  <span className="text-5xl text-muted-foreground/15 font-medium transition-all delay-75 group-hover/number:text-muted-foreground/30">
                    0{index + 1}
                  </span>
                </div>

                <CardTitle>{title}</CardTitle>
              </CardHeader>

              <CardContent className="text-muted-foreground">
                {description}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
