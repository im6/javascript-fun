import { FC } from 'react';

import Footer from './components/Footer';
import TopNav from './components/TopNav';
import Slogan from './components/Slogan';
import Disqus from './components/Disqus';
import SideBar from './components/Sidebar';
import BackToTop from './components/BackToTop';
import GithubCorner from './components/GithubCorner';

import { TopNavConfigSchema } from '../../../typings/interface';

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
    <div className="min-h-screen bg-white text-brand md:grid md:grid-cols-6 lg:grid-cols-5 dark:bg-night dark:text-slate-300">
      <aside className="sticky top-0 z-10 h-12 bg-brand md:h-screen dark:bg-zinc-700">
        <SideBar defaultType={leftNavInitText} />
      </aside>
      <div className="flow-root md:col-span-5 lg:col-span-4">
        <Slogan text="" />
        {!hideGithubCorner && <GithubCorner url={gitRepo} />}
        <TopNav
          url={url}
          showDarkSwitch
          iconCdnUrl={iconCdnUrl}
          topNavConfig={topNavConfig}
          showGithubDiscuss={false}
        />
        <main className="px-5 pb-2 md:px-8 md:pb-8">{children}</main>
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
