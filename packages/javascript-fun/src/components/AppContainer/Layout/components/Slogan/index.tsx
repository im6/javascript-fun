import { FC } from 'react';

interface SloganProps {
  text: string;
}

const Slogan: FC<SloganProps> = ({ text }) => {
  if (!text) return null;
  return (
    <h1 className="bg-blue-900 py-1 text-center text-lg text-white uppercase md:text-4xl">
      {text}
    </h1>
  );
};

export default Slogan;
