import { FC, Fragment } from 'react';

interface BoxGroupProps {
  isWebsite: boolean;
  title: string;
  anchorId: string;
  linkIconUrl: string;
  children: JSX.Element[];
}

const BoxGroup: FC<BoxGroupProps> = ({
  title,
  linkIconUrl,
  anchorId,
  children,
  isWebsite,
}) => {
  const columns = isWebsite
    ? 'lg:grid-cols-3 xl:grid-cols-4'
    : 'md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5';
  return (
    <Fragment>
      <h2
        id={anchorId}
        className={`mt-8 mb-2 scroll-mt-14 text-base md:scroll-mt-2 md:text-xl ${
          isWebsite ? 'text-rose-600 dark:text-rose-400' : ''
        }`}
      >
        <a
          href={`#${anchorId}`}
          className="group inline-flex items-center gap-1"
        >
          {title}
          <img
            className="size-4 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
            src={linkIconUrl}
            alt=""
          />
        </a>
      </h2>
      <div className={`grid grid-cols-2 ${columns}`}>{children}</div>
    </Fragment>
  );
};

export default BoxGroup;
