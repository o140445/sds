import type { Route } from "./+types/home";

const SITE_URL = "https://sandshui.com"; // 部署后替换为你的域名

export function meta({}: Route.MetaArgs) {
  const title = "PHP React 全栈开发 | Laravel React 接单 | 网站与系统定制 | 三点水";
  const description =
    "10年 PHP 与 React 开发经验。提供网站开发、后台系统、支付对接、小程序接口、企业官网等定制服务。可承接中小型项目，沟通直接，交付稳定。";

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "三点水",
    description,
    url: SITE_URL,
    jobTitle: "PHP React 全栈开发者",
    knowsAbout: [
      "PHP",
      "React",
      "Laravel",
      "PHP 后端开发",
      "React 前端开发",
      "TypeScript",
      "MySQL",
      "Web开发",
    ],
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "professional experience",
      name: "10年 PHP React 开发经验",
    },
    offers: {
      "@type": "Offer",
      itemOffered: [
        {
          "@type": "Service",
          name: "PHP 后端开发",
          description: "Laravel PHP 框架、API 接口、支付系统、广告投放系统",
        },
        {
          "@type": "Service",
          name: "React 前端开发",
          description: "React TypeScript 单页应用、组件化开发、响应式界面",
        },
      ],
    },
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "PHP React 全栈开发 - 三点水",
    url: SITE_URL,
    description: "PHP 后端与 React 前端全栈开发服务，Laravel React 技术栈",
    inLanguage: "zh-CN",
    potentialAction: {
      "@type": "ContactAction",
      target: SITE_URL + "#contact",
      name: "联系接单",
    },
  };

  return [
    { title },
    { name: "description", content: description },
    { name: "robots", content: "index, follow" },
    { tagName: "link", rel: "canonical", href: SITE_URL },
    { property: "og:type", content: "website" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: SITE_URL },
    { property: "og:locale", content: "zh_CN" },
    { property: "og:site_name", content: "PHP React 全栈开发 - 三点水" },
    { property: "twitter:card", content: "summary_large_image" },
    { property: "twitter:title", content: title },
    { property: "twitter:description", content: description },
    {
      tagName: "script",
      type: "application/ld+json",
      children: JSON.stringify(personSchema),
    },
    {
      tagName: "script",
      type: "application/ld+json",
      children: JSON.stringify(websiteSchema),
    },
  ];
}

const services = [
  {
    title: "企业官网开发",
    desc: "响应式官网、多语言支持、SEO优化、可视化内容管理",
    icon: "🌐",
    tech: "React · SEO · CMS",
  },
  {
    title: "后台管理系统",
    desc: "订单管理、用户管理、权限系统、数据统计报表",
    icon: "📊",
    tech: "Laravel · MySQL",
  },
  {
    title: "支付对接与接口开发",
    desc: "第三方支付接入、API接口开发、系统对接",
    icon: "💳",
    tech: "PHP · API · 支付",
  },
];

const cases = [
  {
    title: "企业官网 + CMS",
    desc: "React 多语言企业官网，支持可视化内容管理。",
    tech: ["React", "TypeScript", "Tailwind"],
    result: "SEO 友好，加载速度 < 2s",
  },
  {
    title: "生鲜配送SAAS系统",
    desc: "基于 Yii2 框架开发的后台管理系统，支持生鲜配送、订单管理、用户管理、库存管理等功能。Vue3 前端，支持多商户、多门店、多用户、多角色、多权限管理。",
    tech: ["PHP", "Yii2", "Vue3"],
    result: "支撑日均 5000+ 订单处理",
  },
  {
    title: "支付系统",
    desc: "基于 Laravel 框架开发的后台管理系统，支持支多个国家的支付方式，支持多语言、多货币、多商户、多店铺、多用户、多角色、多权限管理。",
    tech: ["PHP", "Laravel", "MySQL"],
    result: "支持多个国家的支付方式，支持多语言、多货币、多商户、多用户、多角色、多权限管理。",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* 导航 */}
      <header>
        <nav
          className="fixed top-0 left-0 right-0 z-50 border-b border-stone-200/60 bg-paper/80 backdrop-blur-md dark:border-stone-700/60"
          aria-label="主导航"
        >
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-6">
          <a href="#" className="text-lg font-semibold tracking-tight">
            三点水
          </a>
          <div className="flex items-center gap-4">
            <a
              href="#about"
              className="hidden text-sm font-medium text-stone-600 hover:text-stone-900 sm:block dark:text-stone-400 dark:hover:text-stone-100"
            >
              关于
            </a>
            <a
              href="#cases"
              className="hidden text-sm font-medium text-stone-600 hover:text-stone-900 sm:block dark:text-stone-400 dark:hover:text-stone-100"
            >
              案例
            </a>
            <a
              href="#contact"
              className="rounded-full bg-accent px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
            >
              立即咨询
            </a>
          </div>
        </div>
        </nav>
      </header>

      <main>
      {/* Hero */}
      <section className="relative pt-32 pb-24 px-6">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-widest text-stone-500">
          网站开发 · 后台系统 · 小型项目可接
        </p>

        <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
          PHP  / React 项目定制开发
        </h1>

        <p className="mx-auto max-w-2xl text-lg text-stone-600">
          可承接中小型网站、后台系统、支付对接、企业官网等项目。
          沟通直接，价格合理，交付稳定。
        </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-base font-medium text-white transition-colors hover:bg-accent-hover"
            >
              立即咨询
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>
            <a
              href="#cases"
              className="inline-flex items-center gap-2 rounded-full border border-stone-300 px-6 py-3 text-base font-medium transition-colors hover:border-stone-400 hover:bg-stone-100 dark:border-stone-600 dark:hover:bg-stone-800"
            >
              查看案例
            </a>
          </div>
        </div>
      </section>

      {/* 服务介绍 */}
      <section id="services" className="border-t border-stone-200/60 py-24 px-6 dark:border-stone-700/60">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-4 text-center text-2xl font-bold sm:text-3xl">
            我能帮你做什么
          </h2>
          <p className="mx-auto mb-16 max-w-xl text-center text-stone-600 dark:text-stone-400">
            根据需求定制方案，灵活协作，高效交付
          </p>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <div
                key={s.title}
                className="group rounded-2xl border border-stone-200/80 bg-white p-6 transition-all hover:border-accent/40 hover:shadow-lg dark:border-stone-700/80 dark:bg-stone-900/50"
              >
                <span className="mb-4 block text-3xl">{s.icon}</span>
                <h3 className="mb-2 font-semibold">{s.title}</h3>
                <p className="mb-3 text-sm text-stone-600 dark:text-stone-400">
                  {s.desc}
                </p>
                <p className="text-xs font-medium text-accent">{s.tech}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 案例展示 */}
      <section
        id="cases"
        className="border-t border-stone-200/60 py-24 px-6 dark:border-stone-700/60"
      >
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-4 text-center text-2xl font-bold sm:text-3xl">
            项目案例
          </h2>
          <p className="mx-auto mb-16 max-w-xl text-center text-stone-600 dark:text-stone-400">
            PHP Laravel 与 React 实战项目案例，支付系统、SaaS、企业官网，可定制类似方案
          </p>
          <div className="space-y-8">
            {cases.map((c) => (
              <article
                key={c.title}
                className="rounded-2xl border border-stone-200/80 bg-white p-6 transition-all hover:border-accent/40 hover:shadow-lg dark:border-stone-700/80 dark:bg-stone-900/50 sm:p-8"
              >
                <h3 className="mb-2 text-lg font-semibold">{c.title}</h3>
                <p className="mb-4 text-stone-600 dark:text-stone-400">
                  {c.desc}
                </p>
                <div className="mb-3 flex flex-wrap gap-2">
                  {c.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-stone-100 px-2.5 py-1 text-xs font-medium dark:bg-stone-800"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <p className="text-sm font-medium text-accent">{c.result}</p>
              </article>
            ))}
          </div>
        </div>
      </section>


      {/* 关于 */}
      <section
        id="about"
        className="border-t border-stone-200/60 py-24 px-6 dark:border-stone-700/60"
      >
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-16 text-center text-2xl font-bold sm:text-3xl">
            关于
          </h2>

          <div className="space-y-16">
            <div>
              <p className="leading-relaxed text-stone-600 dark:text-stone-400">
              10 年开发经验，做过官网、后台系统、SaaS 平台与支付系统。
              目前以个人工作室形式承接项目，沟通直接，响应快速。
              </p>
            </div>

            <div>
              <h3 className="mb-3 text-lg font-semibold text-stone-900 dark:text-stone-100">
                技术栈
              </h3>
              <p className="mb-4 leading-relaxed text-stone-600 dark:text-stone-400">
                Laravel、PHP、Redis、MySQL。高并发场景下的队列、缓存、数据库优化有实战经验。
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  "Laravel",
                  "PHP",
                  "Redis",
                  "MySQL",
                  "Docker",
                  "Linux",
                ].map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg bg-stone-100 px-3 py-1.5 text-sm font-medium dark:bg-stone-800"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-3 text-lg font-semibold text-stone-900 dark:text-stone-100">
                做过的系统
              </h3>
              <ul className="space-y-2 text-stone-600 dark:text-stone-400">
                <li className="flex gap-2">
                  <span className="text-accent">·</span>
                  生鲜配送 SaaS 系统
                </li>
                <li className="flex gap-2">
                  <span className="text-accent">·</span>
                  企业官网 + CMS 内容管理
                </li>
                <li className="flex gap-2">
                  <span className="text-accent">·</span>
                  支付系统
                </li>
                <li className="flex gap-2">
                  <span className="text-accent">·</span>
                  广告投放系统
                </li>
                <li className="flex gap-2">
                  <span className="text-accent">·</span>
                  API 架构与第三方对接
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-3 text-lg font-semibold text-stone-900 dark:text-stone-100">
                合作方式
              </h3>
              <p className="leading-relaxed text-stone-600 dark:text-stone-400">
                提供长期技术合作。系统架构设计、核心模块开发、性能优化、技术债务清理。沟通直接，进度透明。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 联系方式 */}
      <section
        id="contact"
        className="border-t border-stone-200/60 bg-stone-50/50 py-24 px-6 dark:border-stone-700/60 dark:bg-stone-900/30"
      >
        <div className="mx-auto max-w-xl">
         {/* 直接显示联系方式 */}
          <p className="text-center text-lg font-medium text-stone-900 dark:text-stone-100">
            联系方式
          </p>
          <p className="text-center text-sm text-stone-600 dark:text-stone-400">
            Email: <a href="mailto:o140445s@gmail.com" className="text-accent hover:underline">o140445s@gmail.com</a>
          </p>
          <p className="text-center text-sm text-stone-600 dark:text-stone-400">
            Wechat: <a href="wechat:li0099san">li0099san</a>
          </p>
          <p className="text-center text-sm text-stone-600 dark:text-stone-400">
            Telegram: <a href="telegram:ysjsd1">ysjsd1</a>
          </p>
        </div>
      </section>

      </main>

      {/* 页脚 */}
      <footer className="border-t border-stone-200/60 py-8 px-6 dark:border-stone-700/60" role="contentinfo">
        <div className="mx-auto max-w-4xl text-center text-sm text-stone-500">
          © {new Date().getFullYear()} 三点水 · 用心接单，用心交付
        </div>
      </footer>
    </div>
  );
}
