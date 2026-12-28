import { FC } from 'react';
import { TopNavConfigSchema } from '../../../../../typings/interface';

interface TopNavProps {
  url: string;
  iconCdnUrl: string;
  topNavConfig: TopNavConfigSchema[];
  showDarkSwitch?: boolean;
  showGithubDiscuss: boolean;
}

const navButtonClass =
  'grid size-11 place-items-center transition-colors focus-visible:-outline-offset-2 md:w-14';

const TopNav: FC<TopNavProps> = ({
  url,
  topNavConfig,
  iconCdnUrl,
  showDarkSwitch,
  showGithubDiscuss,
}) => (
  <div className="my-6 flex items-center justify-center gap-2" role="group">
    <div className="flex divide-x divide-black/10 overflow-hidden rounded-md">
      {topNavConfig.map((v: TopNavConfigSchema) => {
        const isActivated = v.to === url;
        return (
          <a
            key={v.to}
            className={`${navButtonClass} bg-zinc-100 hover:bg-zinc-200 aria-[current=page]:bg-zinc-300 aria-[current=page]:inset-shadow-sm dark:bg-zinc-700 dark:hover:bg-zinc-600 dark:aria-[current=page]:bg-zinc-500`}
            title={v.title}
            href={isActivated ? undefined : v.to}
            aria-label={v.title}
            aria-current={isActivated ? 'page' : undefined}
          >
            <img
              className="size-5"
              src={`${iconCdnUrl}/${v.img}`}
              alt={v.alt}
            />
          </a>
        );
      })}
      {showGithubDiscuss && (
        <a
          className={`${navButtonClass} bg-emerald-500 hover:bg-emerald-600`}
          title="Submit Github Link"
          href="https://github.com/im6/javascript-fun/discussions/7"
          aria-label="Submit Github Link"
          target="_blank"
        >
          <img
            className="size-5"
            src={`${iconCdnUrl}/fa-plus-wht.svg`}
            alt=""
          />
        </a>
      )}
    </div>
    {showDarkSwitch && (
      <button
        type="button"
        data-theme-toggle
        title="Switch Dark Mode"
        aria-label="Switch Dark Mode"
        className="size-11 cursor-pointer text-2xl"
      >
        <span className="dark:hidden">☀️</span>
        <span className="hidden dark:inline">🌙</span>
      </button>
    )}
  </div>
);

export default TopNav;
