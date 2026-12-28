import type { Config } from "@react-router/dev/config";

export default {
  basename: "/",
  ssr: true,
  // 发布的是预渲染 HTML，静态站没有供可见链接按需查询的 /__manifest 接口。
  routeDiscovery: { mode: "initial" },
} satisfies Config;
