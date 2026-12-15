
/* eslint-disable react/no-array-index-key */
/* eslint-disable @typescript-eslint/naming-convention */

import type React from "react";
import { useCallback, useState } from "react";
import type { MouseEvent as ReactMouseEvent } from "react";
import hhFooterData from "@houheaven/kit-assets/data/hh-site-footer-data";
import type { SiteFooterData, SiteFooterLink, SiteFooterLinkImageDialog } from "@houheaven/kit-assets/data/hh-site-footer-types";
import ImageDialog from "@/image-dialog/image-dialog.tsx";
import "./style/footer-site.less";

interface SiteFooterProps extends Partial<SiteFooterData> {
  // 开启后直接使用 houheaven 默认数据，优先级高于其它 props
  useHouheavenData?: boolean;
}

// 类型守卫:让 TS 缩小到 image-dialog 分支
function isImageDialogLink(link: SiteFooterLink): link is SiteFooterLinkImageDialog {
  return link.type === "image-dialog";
}

interface FooterLinkItemProps {
  link: SiteFooterLink;
  onImageDialog: (link: SiteFooterLinkImageDialog) => void;
}

// 抽出子组件规避 react/jsx-no-bind,使 map 循环里没有内联箭头
function FooterLinkItem(itemProps: FooterLinkItemProps): React.JSX.Element {
  const { link, onImageDialog } = itemProps;
  const handleImageDialog = useCallback(
    (evt: ReactMouseEvent<HTMLAnchorElement>): void => {
      evt.preventDefault();
      if (isImageDialogLink(link)) onImageDialog(link);
    },
    [link, onImageDialog]
  );
  if (isImageDialogLink(link)) {
    return (
      <a href="javascript:;" onClick={handleImageDialog}>
        {link.label}
      </a>
    );
  }
  const isExternal = link.external !== false;
  return (
    <a
      href={link.href}
      rel={isExternal ? "noreferrer" : undefined}
      target={isExternal ? "_blank" : undefined}
    >
      {link.label}
    </a>
  );
}

function SiteFooter(props: SiteFooterProps): React.JSX.Element {
  const { groups = [], copyright = "", useHouheavenData = false } = props;
  const currentGroups = useHouheavenData ? hhFooterData.groups : groups;
  const currentCopyright = useHouheavenData ? hhFooterData.copyright : copyright;

  const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false);
  const [dialogImage, setDialogImage] = useState<string>("");
  const [dialogText, setDialogText] = useState<string>("");

  const openImageDialog = useCallback((link: SiteFooterLinkImageDialog): void => {
    setDialogImage(link.image);
    setDialogText(link.text ?? "");
    setIsDialogOpen(true);
  }, []);

  return (
    <>
      <div className={`hh-footer hh-footer-grids-${currentGroups.length}`}>
        <div className="hh-footer-content">
          <div className="hh-footer-links-container">
            {currentGroups.map((group, gIdx) => (
              <div key={gIdx} className="hh-footer-links">
                <h3 className="hh-footer-links-title">{group.title}</h3>
                <ul className="hh-footer-links-list">
                  {group.links.map((link, lIdx) => (
                    <li key={lIdx} className="hh-footer-links-item">
                      <FooterLinkItem link={link} onImageDialog={openImageDialog} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="hh-footer-copyright">{currentCopyright}</p>
        </div>
      </div>
      <ImageDialog
        isOpen={isDialogOpen}
        image={dialogImage}
        text={dialogText}
        onOpenChange={setIsDialogOpen}
      />
    </>
  );
}

export default SiteFooter;
export type {
  SiteFooterProps,
};
