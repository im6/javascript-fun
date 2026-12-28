import { FC } from 'react';

interface FooterProps {
  domain: string;
  author: string;
  pageSpeedUrl: string;
  hideAuthor: boolean;
  year: string;
}

const Footer: FC<FooterProps> = ({
  domain,
  hideAuthor,
  author,
  year,
  pageSpeedUrl,
}) => (
  <footer className="mt-28 space-y-2 border-t border-zinc-200 py-3 text-center text-sm text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
    <div>
      Full score ✅ by{' '}
      <a
        href={pageSpeedUrl}
        className="text-blue-600 hover:underline dark:text-blue-400"
        target="_blank"
        rel="noopener"
      >
        Google PageSpeed
      </a>
    </div>
    <div>
      &copy; Copyright {year}{' '}
      {hideAuthor ? (
        domain
      ) : (
        <a
          href="/about/"
          className="font-bold text-blue-600 hover:underline dark:text-blue-400"
        >
          {author}
        </a>
      )}
    </div>
    <div>All rights reserved.</div>
  </footer>
);

export default Footer;
