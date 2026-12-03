import React, {ReactNode, useEffect, useId, useRef, useState, useCallback} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import BrowserOnly from '@docusaurus/BrowserOnly';
import useBaseUrl from '@docusaurus/useBaseUrl';

import styles from './index.module.css';

/* React Bits 组件导入 */
import SpotlightCard from '../components/ReactBits/SpotlightCard';
import ShinyText from '../components/ReactBits/ShinyText';
import StarBorder from '../components/ReactBits/StarBorder';
import Particles from '../components/ReactBits/Particles';
import TiltCard from '../components/ReactBits/TiltCard';
import AnimatedCounter from '../components/ReactBits/AnimatedCounter';

/* 移动端客户端固定下载入口，发布新版本时无需修改此地址。 */
const ANDROID_DOWNLOAD_URL = 'https://jigubao.app/download/android';
const ANDROID_PAN_DOWNLOAD_URL = 'https://pan.baidu.com/s/1l2p2nbnnFEnjUZz7LqPZmg?pwd=p87x';
const IOS_APP_STORE_URL = 'https://apps.apple.com/us/app/%E5%9F%BA%E4%BC%B0%E5%AE%9D/id6838238109?l=zh-Hans-CN';
const IOS_TESTFLIGHT_URL = 'https://testflight.apple.com/join/udRTkp4E';

/* 滚动显示组件 (Reveal Animation) */
function Reveal({ children, delay = 0, className = '' }: { children: ReactNode, delay?: number, className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add(styles.revealActive);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={clsx(styles.reveal, className)} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

/* SVG 图标 — 统一使用 Lucide 风格 24x24 viewBox (ui-ux-pro-max: consistent icon set) */
function TrendingUpIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
      <polyline points="16 7 22 7 22 13" />
    </svg>
  );
}

function LayersIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </svg>
  );
}

function DatabaseIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
    </svg>
  );
}

function SmartphoneIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
      <path d="M12 18h.01" />
    </svg>
  );
}

function CloudIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function ExternalLinkIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 3h6v6" />
      <path d="M10 14 21 3" />
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

function TerminalIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="4 17 10 11 4 5" />
      <line x1="12" y1="19" x2="20" y2="19" />
    </svg>
  );
}

function BotIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 8V4H8" />
      <rect width="16" height="12" x="4" y="8" rx="2" />
      <path d="M2 14h2" />
      <path d="M20 14h2" />
      <path d="M15 13v2" />
      <path d="M9 13v2" />
    </svg>
  );
}

function StethoscopeIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4v5a8 8 0 0 0 16 0V4" />
      <circle cx="12" cy="18" r="3" />
      <path d="M12 15v-1" />
    </svg>
  );
}

function CloudSyncIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
      <path d="M12 12v9" />
      <path d="m8 17 4 4 4-4" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </svg>
  );
}

function WalletIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 1 0-4h3" />
      <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
    </svg>
  );
}

function CopyIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}

function AndroidIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 16V10a7 7 0 0 1 14 0v6a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2Z" />
      <path d="m8 3 1.5 2.5" />
      <path d="m16 3-1.5 2.5" />
      <circle cx="9.5" cy="10.5" r="0.8" fill="currentColor" />
      <circle cx="14.5" cy="10.5" r="0.8" fill="currentColor" />
      <path d="M9 18v3" />
      <path d="M15 18v3" />
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.33c.67-.81 1.12-1.94 1-3.08-.96.04-2.13.64-2.82 1.45-.61.7-.115 1.85-.99 2.97 1.08.08 2.14-.53 2.81-1.34Z" />
    </svg>
  );
}

function ChevronDownIcon({ className }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}>
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

const cliFeatureItems = [
  {
    icon: <TerminalIcon />,
    iconClass: styles.featureIconCyan,
    title: '⚡️ 极速只读行情',
    description: '覆盖基金搜索、实时估值、历史净值、阶段涨跌、重仓股、分红与全市场排行，v1 全量命令零副作用只读，毫秒级响应，生产环境安全无忧。',
    spotlightColor: 'rgba(34, 211, 238, 0.25)',
  },
  {
    icon: <GlobeIcon />,
    iconClass: styles.featureIconYellow,
    title: '🌐 全球行情与板块归因',
    description: '批量获取 A 股、美股、港股及全球核心指数实时报价，查询 A 股交易日历，并按行业/概念板块追踪主力资金流向，辅助宏观归因研判。',
    spotlightColor: 'rgba(251, 191, 36, 0.25)',
  },
  {
    icon: <WalletIcon />,
    iconClass: styles.featureIconPink,
    title: '💼 持仓盈亏全景对账',
    description: '一条命令把账户搬进终端：持仓列表与实时估值、自选池、分组标签、交易流水、待处理队列、定投计划及每日盈亏，全程只读对账零修改。',
    spotlightColor: 'rgba(244, 114, 182, 0.25)',
  },
  {
    icon: <BotIcon />,
    iconClass: styles.featureIconBlue,
    title: '🤖 AI Agent 原生支持',
    description: '统一 JSON 响应信封与 --json/--text 双模式输出，配合分级退出码与管道流式操作，无缝接入 OpenClaw、LangChain 与 Shell 自动化管道。',
    spotlightColor: 'rgba(96, 165, 250, 0.25)',
  },
  {
    icon: <StethoscopeIcon />,
    iconClass: styles.featureIconGreen,
    title: '🩺 智能自检与诊断',
    description: 'describe 输出全量命令树元数据与 JSON Schema 供智能体能力发现，doctor 一键自检运行时、权限、缓存库、会员身份与多数据源连通延迟。',
    spotlightColor: 'rgba(52, 211, 153, 0.25)',
  },
  {
    icon: <CloudSyncIcon />,
    iconClass: styles.featureIconPurple,
    title: '🔐 跨端云数据同步',
    description: '登录联动 Supabase 云端账号，终端与 PC/Web 端共享同一份账户数据，查询结果即云端最新，无需手动导入导出或来回切换设备。',
    spotlightColor: 'rgba(167, 139, 250, 0.25)',
  },
];

/* 特性数据 — 结合 React Bits 光斑主题色彩 */
const featureItems = [
  {
    icon: <TrendingUpIcon />,
    iconClass: styles.featureIconCyan,
    title: '实时估值',
    description: '通过基金编号实时获取单位净值、估值净值及涨跌幅，数据每秒刷新，把握每一个市场脉搏。',
    spotlightColor: 'rgba(34, 211, 238, 0.22)',
  },
  {
    icon: <LayersIcon />,
    iconClass: styles.featureIconBlue,
    title: '重仓追踪',
    description: '自动获取基金前 10 大重仓股票，实时追踪盘中涨跌，清晰展示持仓结构与行业分布。',
    spotlightColor: 'rgba(96, 165, 250, 0.22)',
  },
  {
    icon: <DatabaseIcon />,
    iconClass: styles.featureIconGreen,
    title: '持仓管理',
    description: '记录持有份额和成本价，自动计算持仓收益与累计收益，支持买入/卖出交易记录。',
    spotlightColor: 'rgba(52, 211, 153, 0.22)',
  },
  {
    icon: <CloudIcon />,
    iconClass: styles.featureIconPurple,
    title: '云端同步',
    description: '通过 Supabase 云端备份，支持多设备间数据同步与冲突处理，随时随地管理你的基金。',
    spotlightColor: 'rgba(167, 139, 250, 0.22)',
  },
  {
    icon: <SmartphoneIcon />,
    iconClass: styles.featureIconPink,
    title: '响应式设计',
    description: '完美适配 PC 与移动端，针对小屏优化文字展示、间距及交互体验，随地查看行情。',
    spotlightColor: 'rgba(244, 114, 182, 0.22)',
  },
  {
    icon: <ShieldIcon />,
    iconClass: styles.featureIconYellow,
    title: 'Serverless 全栈架构',
    description: '结合 Next.js 与 Supabase 云原生技术，提供实时数据同步、可靠的数据库存储和更安全的云端体验。',
    spotlightColor: 'rgba(251, 191, 36, 0.22)',
  },
];

/* 技术栈数据 */
const techItems = [
  'Next.js', 'React', 'Supabase', 'Glassmorphism',
  'PostgreSQL', 'Serverless', 'Responsive',
];

/* 统计数据 */
const stats = [
  { value: '15+', label: '核心特性' },
  { value: '实时', label: '数据同步' },
  { value: 'Serverless', label: '云端架构' },
];

function HeroSection() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={styles.heroBanner}>
      <div className={styles.heroBgGlow}>
        <div className={clsx(styles.heroGlowOrb, styles.heroGlowCyan)} />
        <div className={clsx(styles.heroGlowOrb, styles.heroGlowBlue)} />
        {/* React Bits 互动粒子背景 */}
        <BrowserOnly>
          {() => <Particles particleCount={65} connectionDistance={120} />}
        </BrowserOnly>
      </div>
      <div className={styles.heroContent}>
        <Heading as="h1" className={styles.heroTitle}>
          <ShinyText speed={4}>{siteConfig.title}</ShinyText>
        </Heading>
        <p className={styles.heroSubtitle}>
          <ShinyText speed={5}>{siteConfig.tagline}</ShinyText> —— 一站式基金估值、重仓追踪、持仓管理工具，让你的投资决策更从容。
        </p>
        <div className={styles.heroButtons}>
          <StarBorder
            to="https://jigubao.app"
            color="#22d3ee"
            speed="4s"
            className={styles.starBtnWrapper}>
            <ExternalLinkIcon /> 在线体验
          </StarBorder>
          <a
            className={styles.heroBtnSecondary}
            href="#mobile-download">
            <DownloadIcon /> 移动端下载
          </a>
          <Link
            className={styles.heroBtnSecondary}
            to="/docs/help">
            查看文档
          </Link>
        </div>
        <div className={styles.statsRow}>
          {stats.map((s, i) => (
            <div key={i} className={styles.statItem}>
              <AnimatedCounter value={s.value} label={s.label} delay={i * 150} />
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}

function ScreenshotSection() {
  return (
    <section className={styles.screenshotSection}>
      <div className="container">
        <Reveal delay={200}>
          {/* React Bits 3D 悬浮透视倾斜卡片 */}
          <TiltCard maxTilt={5} glareOpacity={0.15} className={styles.tiltShowcase}>
            <div className={styles.screenshotShowcase}>
              <div className={styles.screenshotPC}>
                <img
                  src={useBaseUrl('/img/demo/pc-demo-01.png')}
                  alt="基估宝 PC 端主界面"
                  loading="lazy"
                />
                <img
                  src={useBaseUrl('/img/demo/pc-demo-02.png')}
                  alt="基估宝 PC 端详情界面"
                  className={styles.pcImageOverlay}
                  loading="lazy"
                />
              </div>
              <div className={styles.screenshotMobile}>
                <img
                  src={useBaseUrl('/img/demo/mobile-demo-01.png')}
                  alt="基估宝 移动端主界面"
                  loading="lazy"
                />
              </div>
            </div>
          </TiltCard>
        </Reveal>
      </div>
    </section>
  );
}

function FeaturesSection() {
  return (
    <section className={styles.featuresSection}>
      <div className="container">
        <Reveal>
          <Heading as="h2" className={styles.featuresSectionTitle}>
            <ShinyText speed={4}>核心特性</ShinyText>
          </Heading>
          <p className={styles.featuresSectionDesc}>
            从实时行情到持仓管理，基估宝提供完整的基金投资追踪体验
          </p>
        </Reveal>
        <div className={styles.featuresGrid}>
          {featureItems.map((item, idx) => (
            <Reveal key={idx} delay={idx * 100}>
              {/* React Bits 光影跟随卡片 */}
              <SpotlightCard
                className={styles.featureCardCustom}
                spotlightColor={item.spotlightColor}
                spotlightSize={350}>
                <div className={clsx(styles.featureIcon, item.iconClass)}>
                  {item.icon}
                </div>
                <Heading as="h3" className={styles.featureTitle}>
                  {item.title}
                </Heading>
                <p className={styles.featureDesc}>{item.description}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function DownloadPopoverButton({
  label,
  color,
  triggerClassName,
  popoverClassName,
  children,
}: {
  label: string;
  color: string;
  triggerClassName: string;
  popoverClassName: string;
  children: ReactNode;
}) {
  const popoverRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const popoverId = useId();
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);

  const cancelScheduledClose = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const openPopover = useCallback(() => {
    cancelScheduledClose();
    const popover = popoverRef.current;
    if (!popover || typeof popover.showPopover !== 'function') return;
    if (!popover.matches(':popover-open')) {
      try {
        popover.showPopover();
      } catch {
        // Ignore concurrent popover state transitions
      }
    }
  }, [cancelScheduledClose]);

  const closePopover = useCallback(() => {
    cancelScheduledClose();
    const popover = popoverRef.current;
    if (!popover || typeof popover.hidePopover !== 'function') return;
    if (popover.matches(':popover-open')) {
      try {
        popover.hidePopover();
      } catch {
        // Ignore if already hidden
      }
    }
  }, [cancelScheduledClose]);

  const scheduleClose = useCallback(() => {
    cancelScheduledClose();
    closeTimerRef.current = window.setTimeout(() => {
      closeTimerRef.current = null;
      const popover = popoverRef.current;
      if (popover && popover.contains(document.activeElement)) return;
      closePopover();
    }, 180);
  }, [cancelScheduledClose, closePopover]);

  useEffect(() => {
    const popover = popoverRef.current;
    if (!popover) return;
    const handleToggle = (e: Event) => {
      const toggleEvent = e as ToggleEvent;
      setIsPopoverOpen(toggleEvent.newState === 'open');
    };
    popover.addEventListener('toggle', handleToggle);
    return () => {
      popover.removeEventListener('toggle', handleToggle);
      cancelScheduledClose();
    };
  }, [cancelScheduledClose]);

  const handlePointerEnter = useCallback(
    (e: React.PointerEvent) => {
      if (e.pointerType === 'touch') return;
      openPopover();
    },
    [openPopover]
  );

  const handlePointerLeave = useCallback(
    (e: React.PointerEvent) => {
      if (e.pointerType === 'touch') return;
      scheduleClose();
    },
    [scheduleClose]
  );

  const handleContainerBlur = useCallback(
    (e: React.FocusEvent<HTMLDivElement>) => {
      if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
        closePopover();
      }
    },
    [closePopover]
  );

  return (
    <div className={styles.mobileCardActions} onBlur={handleContainerBlur}>
      <StarBorder
        as="button"
        type="button"
        popoverTarget={popoverId}
        popoverTargetAction="show"
        aria-expanded={isPopoverOpen}
        aria-controls={popoverId}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        color={color}
        speed="4s"
        className={clsx(styles.mobileDownloadStarBtn, triggerClassName)}>
        <DownloadIcon />
        <span>{label}</span>
        <ChevronDownIcon
          className={clsx(
            styles.downloadChevron,
            isPopoverOpen && styles.downloadChevronOpen
          )}
        />
      </StarBorder>

      <div
        ref={popoverRef}
        id={popoverId}
        popover="auto"
        className={clsx(styles.downloadPopover, popoverClassName)}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}>
        <div className={styles.downloadPopoverList}>{children}</div>
      </div>
    </div>
  );
}

function MobileDownloadSection() {
  return (
    <section id="mobile-download" className={styles.mobileSection}>
      <div className="container">
        <Reveal>
          <Heading as="h2" className={styles.featuresSectionTitle}>
            <ShinyText speed={4}>移动端下载</ShinyText>
          </Heading>
          <p className={styles.featuresSectionDesc}>
            掌上实时追踪基金估值与重仓动态，云端账号多设备无缝同步
          </p>
        </Reveal>

        <div className={styles.mobileDownloadGrid}>
          <Reveal delay={100}>
            <SpotlightCard
              className={styles.mobileCard}
              spotlightColor="rgba(52, 211, 153, 0.22)"
              spotlightSize={380}>
              <div className={styles.mobileCardHeader}>
                <div className={clsx(styles.featureIcon, styles.featureIconGreen, styles.mobilePlatformIcon)}>
                  <AndroidIcon />
                </div>
                <span className={clsx(styles.platformBadge, styles.platformBadgeReady)}>
                  <span className={styles.statusDotReady} /> 已支持
                </span>
              </div>
              <Heading as="h3" className={styles.mobileCardTitle}>
                Android 客户端
              </Heading>
              <p className={styles.mobileCardDesc}>
                原生级流畅体验，完整支持盘中实时估值、重仓股追踪、收益日历与多分组持仓管理，随时随地掌握行情脉搏。
              </p>
              <div className={styles.mobileMetaTags}>
                <span className={styles.mobileMetaTag}>Android 8.0+</span>
                <span className={styles.mobileMetaTag}>APK 直装</span>
                <span className={styles.mobileMetaTag}>云端同步</span>
              </div>
              <DownloadPopoverButton
                label="下载安卓版 (.apk)"
                color="#34d399"
                triggerClassName={styles.androidDownloadTrigger}
                popoverClassName={styles.androidDownloadPopover}>
                <a
                  href={ANDROID_DOWNLOAD_URL}
                  className={clsx(styles.downloadOption, styles.downloadOptionPrimary)}>
                  <span className={clsx(styles.downloadOptionIcon, styles.downloadOptionIconPrimary)}>
                    <DownloadIcon />
                  </span>
                  <span className={styles.downloadOptionText}>
                    <span className={styles.downloadOptionTitle}>直接下载</span>
                    <span className={styles.downloadOptionDesc}>官方直链 · APK 安装包</span>
                  </span>
                  <ArrowRightIcon className={styles.downloadOptionArrow} />
                </a>

                <a
                  href={ANDROID_PAN_DOWNLOAD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={clsx(styles.downloadOption, styles.downloadOptionSecondary)}>
                  <span className={clsx(styles.downloadOptionIcon, styles.downloadOptionIconSecondary)}>
                    <CloudIcon />
                  </span>
                  <span className={styles.downloadOptionText}>
                    <span className={styles.downloadOptionTitle}>网盘下载</span>
                    <span className={styles.downloadOptionDesc}>百度网盘高速备用通道</span>
                  </span>
                  <span className={styles.downloadOptionArrow}>
                    <ExternalLinkIcon />
                  </span>
                </a>
              </DownloadPopoverButton>
            </SpotlightCard>
          </Reveal>

          <Reveal delay={200}>
            <SpotlightCard
              className={styles.mobileCard}
              spotlightColor="rgba(96, 165, 250, 0.22)"
              spotlightSize={380}>
              <div className={styles.mobileCardHeader}>
                <div className={clsx(styles.featureIcon, styles.featureIconBlue, styles.mobilePlatformIcon)}>
                  <AppleIcon />
                </div>
                <span className={clsx(styles.platformBadge, styles.platformBadgeReady)}>
                  <span className={styles.statusDotReady} /> 已支持
                </span>
              </div>
              <Heading as="h3" className={styles.mobileCardTitle}>
                iOS 客户端
              </Heading>
              <p className={styles.mobileCardDesc}>
                原生级流畅体验，已上架美区 App Store（可直接搜索“基估宝”）并提供 TestFlight 公测，完整支持盘中实时估值、重仓股追踪、收益日历与多分组持仓管理。
              </p>
              <div className={styles.mobileMetaTags}>
                <span className={styles.mobileMetaTag}>iPhone / iPad</span>
                <span className={styles.mobileMetaTag}>App Store / TestFlight</span>
                <span className={styles.mobileMetaTag}>云端同步</span>
              </div>
              <DownloadPopoverButton
                label="下载 iOS 版"
                color="#60a5fa"
                triggerClassName={styles.iosDownloadTrigger}
                popoverClassName={styles.iosDownloadPopover}>
                <a
                  href={IOS_APP_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={clsx(styles.downloadOption, styles.downloadOptionIos)}>
                  <span className={clsx(styles.downloadOptionIcon, styles.downloadOptionIconIos)}>
                    <AppleIcon />
                  </span>
                  <span className={styles.downloadOptionText}>
                    <span className={styles.downloadOptionTitle}>美区 App Store</span>
                    <span className={styles.downloadOptionDesc}>官方正式版 · 或在美区搜索“基估宝”</span>
                  </span>
                  <span className={styles.downloadOptionArrow}>
                    <ExternalLinkIcon />
                  </span>
                </a>

                <a
                  href={IOS_TESTFLIGHT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={clsx(styles.downloadOption, styles.downloadOptionSecondary)}>
                  <span className={clsx(styles.downloadOptionIcon, styles.downloadOptionIconSecondary)}>
                    <DownloadIcon />
                  </span>
                  <span className={styles.downloadOptionText}>
                    <span className={styles.downloadOptionTitle}>TestFlight 公测版</span>
                    <span className={styles.downloadOptionDesc}>针对中国大陆地区用户下载</span>
                  </span>
                  <span className={styles.downloadOptionArrow}>
                    <ExternalLinkIcon />
                  </span>
                </a>
              </DownloadPopoverButton>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function CliInstallPill() {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText('npm install -g @jigubao/cli').then(() => {
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
      }, 2000);
    }).catch(() => {
      try {
        const input = document.createElement('input');
        input.value = 'npm install -g @jigubao/cli';
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        console.error('复制失败:', err);
      }
    });
  }, []);

  return (
    <div
      className={clsx(styles.cliInstallPill, copied && styles.cliInstallPillCopied)}
      onClick={handleCopy}
      role="button"
      tabIndex={0}
      title="点击复制指令"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleCopy();
        }
      }}>
      <code>$ npm install -g @jigubao/cli</code>
      <button
        type="button"
        className={clsx(styles.copyIconBtn, copied && styles.copyIconBtnCopied)}
        onClick={(e) => {
          e.stopPropagation();
          handleCopy();
        }}
        title={copied ? '已复制！' : '复制指令'}
        aria-label={copied ? '已复制指令' : '复制指令'}>
        <span className={clsx(styles.iconWrapper, copied ? styles.iconHidden : styles.iconVisible)}>
          <CopyIcon />
        </span>
        <span className={clsx(styles.iconWrapper, copied ? styles.iconVisible : styles.iconHidden)}>
          <CheckIcon />
        </span>
      </button>
      {copied && (
        <span className={styles.copiedTooltip}>
          ✨ 已复制指令
        </span>
      )}
    </div>
  );
}

function CliSection() {
  return (
    <section className={styles.cliSection}>
      <div className="container">
        <Reveal>
          <Heading as="h2" className={styles.featuresSectionTitle}>
            <ShinyText speed={4}>基估宝命令行接口 (@jigubao/cli)</ShinyText>
          </Heading>
          <p className={styles.featuresSectionDesc}>
            无需打开浏览器，在终端、Shell 脚本或 AI Agent 中毫秒级触达全网行情与个人持仓
          </p>
        </Reveal>

        <div className={styles.cliShowcaseRow}>
          <Reveal delay={150}>
            <TiltCard maxTilt={6} glareOpacity={0.2} className={styles.cliTerminalTilt}>
              <div className={styles.cliTerminal}>
                <div className={styles.cliTerminalHeader}>
                  <div className={styles.cliTrafficLights}>
                    <span className={clsx(styles.cliLight, styles.cliLightRed)} />
                    <span className={clsx(styles.cliLight, styles.cliLightYellow)} />
                    <span className={clsx(styles.cliLight, styles.cliLightGreen)} />
                  </div>
                  <div className={styles.cliTerminalTitle}>zsh — jgb holding list — 80×24</div>
                </div>
                <div className={styles.cliTerminalBody}>
                  <div>
                    <span className={styles.cliPrompt}>~</span>
                    <span className={styles.cliCommand}>jgb holding list</span>
                  </div>
                  <div className={styles.cliOutput}>
                    <div>代码       名称                 份额        成本净值    持仓金额     持有收益     收益率</div>
                    <div>──────────────────────────────────────────────────────────────────────────────────────────</div>
                    <div>005827    易方达蓝筹精选混合    10000.00    1.1500      ¥12400.00    <span className={styles.cliOutputHighlight}>+900.00      +7.83%</span></div>
                    <div>012345    半导体先锋股票A       50000.00    1.5000      ¥92800.00    <span className={styles.cliOutputHighlight}>+17800.00    +23.73%</span></div>
                    <div>合计: 持仓金额 ¥105,200.00  总收益 +18,700.00  收益率 +21.62%</div>
                  </div>
                  <div>
                    <span className={styles.cliPrompt}>~</span>
                    <span className={styles.cliCommand}>jgb info 005827 --text</span>
                  </div>
                  <div className={styles.cliOutput}>
                    <div>基金名称: 易方达蓝筹精选混合</div>
                    <div>最新估值: 1.2400 (涨幅: +0.45%)</div>
                  </div>
                  <div>
                    <span className={styles.cliPrompt}>~</span>
                    <span className={styles.cliCommand}>jgb market --filter a-share</span>
                    <span className={styles.cliCursor} />
                  </div>
                </div>
              </div>
            </TiltCard>
          </Reveal>
        </div>

        <div className={styles.cliFeaturesGrid}>
          {cliFeatureItems.map((item, idx) => (
            <Reveal key={idx} delay={200 + idx * 80}>
              <SpotlightCard
                className={styles.featureCardCustom}
                spotlightColor={item.spotlightColor}
                spotlightSize={300}>
                <div className={clsx(styles.featureIcon, item.iconClass)}>
                  {item.icon}
                </div>
                <Heading as="h3" className={styles.featureTitle}>
                  {item.title}
                </Heading>
                <p className={styles.featureDesc}>{item.description}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        <Reveal delay={400}>
          <div className={styles.cliActionRow}>
            <StarBorder
              to="/docs/cli/intro"
              color="#22d3ee"
              speed="3.5s"
              className={styles.starBtnWrapper}>
              📖 浏览 CLI 手册
            </StarBorder>
            <CliInstallPill />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function TechStackSection() {
  return (
    <section className={styles.techSection}>
      <div className="container">
        <Reveal>
          <Heading as="h2" className={styles.featuresSectionTitle}>
            <ShinyText speed={5}>技术栈</ShinyText>
          </Heading>
          <p className={styles.featuresSectionDesc}>
            现代、可靠的 Serverless 全栈技术选型
          </p>
        </Reveal>
        <div className={styles.techGrid}>
          {techItems.map((name, idx) => (
            <Reveal key={idx} delay={idx * 50}>
              <span className={styles.techBadge}>
                {name}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title="首页"
      description={siteConfig.tagline}>
      <HeroSection />
      <main>
        <ScreenshotSection />
        <FeaturesSection />
        <MobileDownloadSection />
        <CliSection />
        <TechStackSection />
      </main>
    </Layout>
  );
}
