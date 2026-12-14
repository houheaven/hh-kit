
interface SiteFooterLinkBase {
  label: string;
  // 外链默认新窗口打开，内部链接可以设为 false
  external?: boolean;
}

// 普通链接：type 可省略，默认视为 href
interface SiteFooterLinkHref extends SiteFooterLinkBase {
  type?: "href";
  href: string;
}

// 图片弹窗链接：点击后弹出一张图片(如二维码)
interface SiteFooterLinkImageDialog extends SiteFooterLinkBase {
  type: "image-dialog";
  image: string;
  text?: string;
}

type SiteFooterLink = SiteFooterLinkHref | SiteFooterLinkImageDialog;

interface SiteFooterGroup {
  title: string;
  links: SiteFooterLink[];
}

interface SiteFooterData {
  groups: SiteFooterGroup[];
  copyright: string;
}

export type {
  SiteFooterLinkBase,
  SiteFooterLinkHref,
  SiteFooterLinkImageDialog,
  SiteFooterLink,
  SiteFooterGroup,
  SiteFooterData,
};
