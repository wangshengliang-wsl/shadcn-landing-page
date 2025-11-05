import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

enum ProService {
  YES = 1,
  NO = 0,
}
interface ServiceProps {
  title: string;
  pro: ProService;
  description: string;
}
const serviceList: ServiceProps[] = [
  {
    title: "自定义域名集成",
    description:
      "轻松绑定您的专属域名，提升品牌专业度和用户信任度。",
    pro: 0,
  },
  {
    title: "社交媒体集成",
    description:
      "与主流社交平台无缝集成，扩大您的品牌影响力和覆盖范围。",
    pro: 0,
  },
  {
    title: "邮件营销集成",
    description: "强大的邮件营销工具，帮助您与客户保持联系。",
    pro: 0,
  },
  {
    title: "SEO 优化",
    description: "全面的搜索引擎优化，让您的网站在搜索结果中脱颖而出。",
    pro: 1,
  },
];

export const ServicesSection = () => {
  return (
    <section id="services" className="container py-24 sm:py-32">
      <h2 className="text-lg text-primary text-center mb-2 tracking-wider">
        服务项目
      </h2>

      <h2 className="text-3xl md:text-4xl text-center font-bold mb-4">
        助力您的业务增长
      </h2>
      <h3 className="md:w-1/2 mx-auto text-xl text-center text-muted-foreground mb-8">
        从营销和销售到运营和策略，我们拥有丰富的专业知识，帮助您实现业务目标。
      </h3>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"></div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-4 w-full lg:w-[60%] mx-auto">
        {serviceList.map(({ title, description, pro }) => (
          <Card
            key={title}
            className="bg-muted/60 dark:bg-card h-full relative"
          >
            <CardHeader>
              <CardTitle>{title}</CardTitle>
              <CardDescription>{description}</CardDescription>
            </CardHeader>
            <Badge
              data-pro={ProService.YES === pro}
              variant="secondary"
              className="absolute -top-2 -right-3 data-[pro=false]:hidden"
            >
              PRO
            </Badge>
          </Card>
        ))}
      </div>
    </section>
  );
};
