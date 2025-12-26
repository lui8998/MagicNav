import { useSettings } from "@/hooks/use-settings";
import Link from "next/link";

export function Footer() {
  const { settings } = useSettings('basic');

  const socialLinks = [
    {
      key: 'githubUrl',
      icon: 'ri-github-fill',
      label: 'GitHub'
    },
    {
      key: 'twitterUrl',
      icon: 'ri-twitter-x-fill',
      label: 'Twitter'
    },
    {
      key: 'discordUrl',
      icon: 'ri-discord-fill',
      label: 'Discord'
    },
    {
      key: 'youtubeUrl',
      icon: 'ri-youtube-fill',
      label: 'YouTube'
    },
    {
      key: 'weixinUrl',
      icon: 'ri-wechat-fill',
      label: 'WeChat'
    },
    {
      key: 'weiboUrl',
      icon: 'ri-weibo-fill',
      label: 'Weibo'
    },
    {
      key: 'bilibiliUrl',
      icon: 'ri-bilibili-fill',
      label: 'Bilibili'
    },
    {
      key: 'zhihuUrl',
      icon: 'ri-zhihu-fill',
      label: 'Zhihu'
    }
  ];

  return (
    <footer className="w-full border-t bg-background">
      <div className="mx-auto px-4 py-6">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-4">
          {/* 左侧 Powered by 信息，根据设置显示 */}
          {settings.showPoweredBy === "true" && (
            <div className="text-sm text-muted-foreground order-first md:order-none flex items-center gap-1">
              <img src="/logo.svg" alt="MagicNav Logo" className="h-5 w-5" />
              Powered by{' '}
              <Link
                href="https://maijukeji.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:text-primary/90 transition-colors"
              >
                MagicNav
              </Link>
            </div>
          )}

          {/* 中间版权信息，支持HTML标签 */}
          <div className="text-sm text-muted-foreground text-center md:text-left flex items-center justify-center lg:justify-start">
            <span dangerouslySetInnerHTML={{ __html: settings.copyrightText }}></span>
          </div>

          {/* 右侧社交媒体链接 */}
          <div className="flex items-center space-x-4">
            {socialLinks.map(({ key, icon, label }) => 
              (key === 'contactEmail' ? settings[key] : settings[key]) && (
                <Link
                  key={key}
                  href={key === 'contactEmail' ? `mailto:${settings[key]}` : settings[key]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  aria-label={label}
                >
                  <i className={`${icon} h-6 w-6`} />
                </Link>
              )
            )}
          </div>
        </div>
      </div>
    </footer>
  );
} 