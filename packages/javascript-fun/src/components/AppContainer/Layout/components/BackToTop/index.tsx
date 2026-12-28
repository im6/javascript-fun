import { FC } from 'react';

interface BackToTopProps {
  iconCdnUrl: string;
}

const BackToTop: FC<BackToTopProps> = ({ iconCdnUrl }) => (
  <button
    type="button"
    data-back-to-top
    hidden
    className="fixed right-0 bottom-32 grid size-11 cursor-pointer place-items-center rounded-l-md bg-brand transition-colors hover:bg-emerald-500 md:right-8 md:bottom-20 md:rounded-md dark:bg-zinc-700"
  >
    <img
      className="size-6"
      src={`${iconCdnUrl}/fa-chevron-up.svg`}
      alt="back to top"
    />
  </button>
);

export default BackToTop;
