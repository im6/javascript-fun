import { FC } from 'react';

interface SidebarProps {
  defaultType: string;
}

const Sidebar: FC<SidebarProps> = ({ defaultType }) => (
  <header className="flex h-full items-center gap-1 px-4 text-lg text-white md:relative md:top-1/5 md:block md:h-auto md:px-0 md:text-center">
    <h1 className="flex gap-1 md:block md:text-xl lg:text-4xl">
      <span className="font-bold md:block">JavaScript</span>
      <span data-typed-prefix className="transition-colors duration-500">
        for
      </span>
    </h1>
    <div className="text-cyan-200 lg:text-2xl">
      <span data-typed-text>
        <noscript>{defaultType}</noscript>
      </span>
    </div>
  </header>
);

export default Sidebar;
