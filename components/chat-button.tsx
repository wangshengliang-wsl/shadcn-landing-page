"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogClose,
} from "@/components/ui/dialog";
import { MessageCircle, X } from "lucide-react";

export const ChatButton = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* 悬浮按钮 */}
      <Button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg hover:shadow-xl transition-all z-50"
        size="icon"
        aria-label="打开智能客服"
      >
        <MessageCircle className="h-6 w-6" />
      </Button>

      {/* 客服弹窗 */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-3xl h-[90vh] p-0 gap-0" hideCloseButton>
          {/* 自定义关闭按钮 - 左上角 */}
          <DialogClose className="absolute left-4 top-4 z-10 rounded-sm opacity-70 bg-background ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2">
            <X className="h-4 w-4" />
            <span className="sr-only">关闭</span>
          </DialogClose>
          
          {/* iframe 容器 - 完全填充弹窗 */}
          <div className="w-full h-full overflow-hidden rounded-lg">
            <iframe
              src="https://udify.app/chatbot/CCpnpZZlmO84Q3Ym"
              className="w-full h-full"
              style={{ border: "none" }}
              allow="microphone"
              title="智能客服"
            />
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

