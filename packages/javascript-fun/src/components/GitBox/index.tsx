import { FC } from 'react';
import style from './style.less';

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
  <div className={`w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/5 ${style.box}`}>
    <img src={img} alt={name} data-i={lazyImg} />
    <div className={style.rightText}>
      <h3>{name}</h3>
      <a href={url} aria-label={`${formattedStarNum} stars in Github`}>
        {inactiveDate ? (
          <span title={`It has been left unattended since ${inactiveDate}`}>
            &#128164;
          </span>
        ) : (
          <>&#9733;</>
        )}
        &nbsp;{formattedStarNum}
      </a>
    </div>
  </div>
);

export default GitBox;
