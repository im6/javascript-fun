import { FC } from 'react';

interface LinkBoxProps {
  url: string;
  name: string;
  desc?: string;
}

const LinkBox: FC<LinkBoxProps> = ({ url, name, desc }) => (
  <h3 className="border-b border-dashed border-zinc-200 py-2 pr-2 text-sm wrap-anywhere md:text-lg dark:border-zinc-800">
    <a
      className="transition-colors hover:text-emerald-700 dark:hover:text-emerald-400"
      href={url}
      title={desc}
    >
      {name}
    </a>
  </h3>
);

export default LinkBox;
