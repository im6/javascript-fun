import { FC } from 'react';

interface GitBoxProps {
  url: string;
  name: string;
  img?: string;
  formattedStarNum: string;
  lazyImg?: string;
  inactiveDate: string;
}

const GitBox: FC<GitBoxProps> = ({
  name,
  url,
  img,
  formattedStarNum,
  lazyImg,
  inactiveDate,
}) => (
  <div className="flex items-center gap-2 border-t border-zinc-200 py-2 pr-2 md:gap-3 dark:border-zinc-800">
    <img
      className="size-12 shrink-0 rounded-md"
      src={img}
      alt={name}
      data-i={lazyImg}
    />
    <div className="min-w-0">
      <h3 className="truncate text-sm md:text-lg">{name}</h3>
      <a
        className="flex w-fit items-center gap-1 text-xs text-zinc-600 transition-colors hover:text-emerald-300 md:text-sm dark:text-slate-400"
        href={url}
        aria-label={`${formattedStarNum} stars in Github`}
      >
        {inactiveDate ? (
          <span title={`It has been left unattended since ${inactiveDate}`}>
            &#128164;
          </span>
        ) : (
          <span>&#9733;</span>
        )}
        {formattedStarNum}
      </a>
    </div>
  </div>
);

export default GitBox;
