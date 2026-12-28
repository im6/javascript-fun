import { FC } from 'react';

import Footer from './components/Footer';
import TopNav from './components/TopNav';
import Slogan from './components/Slogan';
import Disqus from './components/Disqus';
import SideBar from './components/Sidebar';
import BackToTop from './components/BackToTop';
import GithubCorner from './components/GithubCorner';

import { TopNavConfigSchema } from '../../../typings/interface';

import style from './style.less';

interface LayoutProps {
  url: string;
  iconCdnUrl: string;
  domain: string;
  author: string;
  pageSpeedUrl: string;
  hideGithubCorner: boolean;
  gitRepo: string;
  showDisqus: boolean;
  year: string;
  children: JSX.Element;
  topNavConfig: TopNavConfigSchema[];
  leftNavInitText: string;
}

const Layout: FC<LayoutProps> = ({
  url,
  year,
  domain,
  children,
  leftNavInitText,
  author,
  showDisqus,
  pageSpeedUrl,
  iconCdnUrl,
  topNavConfig,
  hideGithubCorner,
  gitRepo,
}) => {
  const selectedNavConfig = topNavConfig.filter((v) => v.to === url)[0];
  return (
    <div className="flex flex-wrap content-start">
      <div className={`w-full md:w-1/6 lg:w-1/5 ${style.left}`}>
        <SideBar defaultType={leftNavInitText} />
      </div>
      <div className={`w-full md:w-5/6 lg:w-4/5 ${style.right}`}>
        <Slogan text="" />
        {!hideGithubCorner && <GithubCorner url={gitRepo} />}
        <TopNav
          url={url}
          showDarkSwitch
          iconCdnUrl={iconCdnUrl}
          topNavConfig={topNavConfig}
          showGithubDiscuss={false}
        />
        {children}
        <TopNav
          url={url}
          showDarkSwitch={false}
          topNavConfig={topNavConfig}
          showGithubDiscuss={!hideGithubCorner}
          iconCdnUrl={iconCdnUrl}
        />
        {showDisqus && (
          <Disqus
            title={`${domain}-${selectedNavConfig.title}`}
            identifier={selectedNavConfig.disqusId!}
            canonicalUrl={`https://www.${domain}${url}`}
          />
        )}
        <Footer
          year={year}
          domain={domain}
          author={author}
          hideAuthor={hideGithubCorner}
          pageSpeedUrl={pageSpeedUrl}
        />
        <BackToTop iconCdnUrl={iconCdnUrl} />
      </div>
    </div>
  );
};

export default Layout;
