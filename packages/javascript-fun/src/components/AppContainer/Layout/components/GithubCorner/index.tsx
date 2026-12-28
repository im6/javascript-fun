// https://github.com/tholman/github-corners
import { FC } from 'react';

const title = 'View source code';
interface GithubCornerProps {
  url: string;
}

const GithubCorner: FC<GithubCornerProps> = ({ url }) => (
  <a
    className="group absolute top-0 right-0 hidden md:block"
    href={url}
    aria-label={title}
    title={title}
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 250 250"
      className="size-20 fill-white dark:fill-night"
    >
      <path
        className="fill-brand dark:fill-zinc-700"
        d="M0 0l115 115h15l12 27 108 108V0z"
      />
      <path
        className="origin-[52%_42.4%] motion-safe:group-hover:animate-wave"
        d="M128 109c-15-9-9-19-9-19 3-7 2-11 2-11-1-7 3-2 3-2 4 5 2 11 2 11-3 10 5 15 9 16"
      />
      <path d="M115 115s4 2 5 0l14-14c3-2 6-3 8-3-8-11-15-24 2-41 5-5 10-7 16-7 1-2 3-7 12-11 0 0 5 3 7 16 4 2 8 5 12 9s7 8 9 12c14 3 17 7 17 7-4 8-9 11-11 11 0 6-2 11-7 16-16 16-30 10-41 2 0 3-1 7-5 11l-12 11c-1 1 1 5 1 5z" />
      <title>{title}</title>
    </svg>
  </a>
);

export default GithubCorner;
