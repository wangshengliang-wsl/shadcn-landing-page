import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface FAQProps {
  question: string;
  answer: string;
  value: string;
}

const FAQList: FAQProps[] = [
  {
    question: "这个模板是免费的吗？",
    answer: "是的。这是一个免费的 NextJS Shadcn 模板。",
    value: "item-1",
  },
  {
    question: "如何开始使用这个模板？",
    answer:
      "您可以从 GitHub 克隆或下载项目，然后运行 npm install 安装依赖，最后使用 npm run dev 启动开发服务器。详细的安装说明请参阅文档。",
    value: "item-2",
  },
  {
    question:
      "我可以用这个模板来创建商业项目吗？",
    answer:
      "可以。这个模板使用 MIT 许可证，您可以自由地用于个人或商业项目。",
    value: "item-3",
  },
  {
    question: "这个模板是否提供技术支持？",
    answer: "我们提供社区支持。您可以在 GitHub 上提交问题或加入我们的 Discord 社区寻求帮助。",
    value: "item-4",
  },
  {
    question:
      "我可以自定义模板的样式和组件吗？",
    answer: "当然可以。模板基于 Shadcn UI 构建，所有组件都完全可定制，您可以根据需要修改颜色、字体和布局。",
    value: "item-5",
  },
];

export const FAQSection = () => {
  return (
    <section id="faq" className="container md:w-[700px] py-24 sm:py-32">
      <div className="text-center mb-8">
        <h2 className="text-lg text-primary text-center mb-2 tracking-wider">
          常见问题
        </h2>

        <h2 className="text-3xl md:text-4xl text-center font-bold">
          常见问题解答
        </h2>
      </div>

      <Accordion type="single" collapsible className="AccordionRoot">
        {FAQList.map(({ question, answer, value }) => (
          <AccordionItem key={value} value={value}>
            <AccordionTrigger className="text-left">
              {question}
            </AccordionTrigger>

            <AccordionContent>{answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
};
