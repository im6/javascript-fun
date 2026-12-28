import { FC } from 'react';
import style from './style.less';

interface LinkBoxProps {
  url: string;
  name: string;
  desc?: string;
}

const LinkBox: FC<LinkBoxProps> = ({ url, name, desc }) => (
  <div className={`w-1/2 lg:w-1/3 xl:w-1/4 ${style.box}`}>
    <h3>
      <a href={url} title={desc}>
        {name}
      </a>
    </h3>
  </div>
);

export default LinkBox;
