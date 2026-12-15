
import Layout from "./layout.tsx";
import Header from "./header.tsx";
import RouterHeader from "./header-router.tsx";
import Content from "./content.tsx";
import Footer from "./footer.tsx";
import SiteFooter from "./footer-site.tsx";

// type LayoutType = typeof Layout;
// type LayoutFinalType = LayoutType & {
//   Header: typeof Header;
//   RouterHeader: typeof RouterHeader;
//   Content: typeof Content;
//   Footer: typeof Footer;
//   SiteFooter: typeof SiteFooter;
// };
// const LayoutFinal = Layout as LayoutFinalType;
// LayoutFinal.Header = Header;
// LayoutFinal.RouterHeader = RouterHeader;
// LayoutFinal.Content = Content;
// LayoutFinal.Footer = Footer;
// LayoutFinal.SiteFooter = SiteFooter;

const LayoutFinal = Object.assign(Layout, {
  Header,
  RouterHeader,
  Content,
  Footer,
  SiteFooter,
});

export default LayoutFinal;
