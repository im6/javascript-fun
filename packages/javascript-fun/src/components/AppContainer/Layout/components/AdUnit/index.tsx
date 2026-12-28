import { FC } from 'react';

interface AdUnitProps {
  slot: string;
  client: string;
}

const AdUnit: FC<AdUnitProps> = ({ client, slot }) => (
  <div className="mt-8 md:overflow-hidden md:rounded-md md:border-2 md:border-brand md:p-3 dark:md:border-zinc-700">
    <script
      async
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`}
      crossOrigin="anonymous"
    />
    <ins
      className="adsbygoogle block"
      data-ad-client={client}
      data-ad-slot={slot}
      data-ad-format="auto"
      data-full-width-responsive="true"
    />
    <script
      dangerouslySetInnerHTML={{
        __html: '(adsbygoogle = window.adsbygoogle || []).push({});',
      }}
    />
  </div>
);

export default AdUnit;
