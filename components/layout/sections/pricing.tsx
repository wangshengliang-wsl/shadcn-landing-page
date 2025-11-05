import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Check } from "lucide-react";

enum PopularPlan {
  NO = 0,
  YES = 1,
}

interface PlanProps {
  title: string;
  popular: PopularPlan;
  price: number;
  description: string;
  buttonText: string;
  benefitList: string[];
}

const plans: PlanProps[] = [
  {
    title: "免费版",
    popular: 0,
    price: 0,
    description:
      "适合个人用户和小型项目，提供基础功能满足日常需求。",
    buttonText: "开始免费试用",
    benefitList: [
      "1 个团队成员",
      "1 GB 存储空间",
      "最多 2 个页面",
      "社区支持",
      "AI 辅助",
    ],
  },
  {
    title: "高级版",
    popular: 1,
    price: 45,
    description:
      "适合成长型团队，提供更多功能和优先支持服务。",
    buttonText: "立即开始",
    benefitList: [
      "4 个团队成员",
      "8 GB 存储空间",
      "最多 6 个页面",
      "优先支持",
      "AI 辅助",
    ],
  },
  {
    title: "企业版",
    popular: 0,
    price: 120,
    description:
      "为大型企业量身定制，提供全方位的功能和专属服务。",
    buttonText: "联系我们",
    benefitList: [
      "10 个团队成员",
      "20 GB 存储空间",
      "最多 10 个页面",
      "电话和邮件支持",
      "AI 辅助",
    ],
  },
];

export const PricingSection = () => {
  return (
    <section className="container py-24 sm:py-32">
      <h2 className="text-lg text-primary text-center mb-2 tracking-wider">
        价格方案
      </h2>

      <h2 className="text-3xl md:text-4xl text-center font-bold mb-4">
        获取无限制访问权限
      </h2>

      <h3 className="md:w-1/2 mx-auto text-xl text-center text-muted-foreground pb-14">
        选择最适合您的方案，灵活的定价满足不同规模团队的需求。
      </h3>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-4">
        {plans.map(
          ({ title, popular, price, description, buttonText, benefitList }) => (
            <Card
              key={title}
              className={
                popular === PopularPlan?.YES
                  ? "drop-shadow-xl shadow-black/10 dark:shadow-white/10 border-[1.5px] border-primary lg:scale-[1.1]"
                  : ""
              }
            >
              <CardHeader>
                <CardTitle className="pb-2">{title}</CardTitle>

                <CardDescription className="pb-4">
                  {description}
                </CardDescription>

                <div>
                  <span className="text-3xl font-bold">${price}</span>
                  <span className="text-muted-foreground"> /月</span>
                </div>
              </CardHeader>

              <CardContent className="flex">
                <div className="space-y-4">
                  {benefitList.map((benefit) => (
                    <span key={benefit} className="flex">
                      <Check className="text-primary mr-2" />
                      <h3>{benefit}</h3>
                    </span>
                  ))}
                </div>
              </CardContent>

              <CardFooter>
                <Button
                  variant={
                    popular === PopularPlan?.YES ? "default" : "secondary"
                  }
                  className="w-full"
                >
                  {buttonText}
                </Button>
              </CardFooter>
            </Card>
          )
        )}
      </div>
    </section>
  );
};
