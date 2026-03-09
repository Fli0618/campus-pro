import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const difyUrl = process.env.DIFY_API_URL;
    const difyKey = process.env.DIFY_API_KEY;

    if (!difyUrl || !difyKey) {
      console.error("Missing Dify configuration");
      return NextResponse.json(
        { error: "AI 服务未配置。请在环境变量中添加 DIFY_API_URL 和 DIFY_API_KEY。" },
        { status: 400 }
      );
    }

    const { inputs, query, user } = await req.json();

    const response = await fetch(`${difyUrl}/chat-messages`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${difyKey}`,
      },
      body: JSON.stringify({
        inputs,
        query,
        user,
        response_mode: "streaming",
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Dify API 请求失败");
    }

    // 转发流式响应
    return new Response(response.body, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : "未知错误";
    console.error("AI Generation Error:", errorMessage);
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
