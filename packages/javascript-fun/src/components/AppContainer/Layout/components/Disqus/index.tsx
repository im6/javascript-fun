import { FC } from 'react';

interface DisqusProps {
  title: string;
  identifier: string;
  canonicalUrl: string;
}

const Disqus: FC<DisqusProps> = ({ title, canonicalUrl, identifier }) => (
  <div className="px-5 py-1 md:px-8">
    <button
      type="button"
      data-comments-toggle
      className="mx-auto block w-full max-w-64 cursor-pointer rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
    >
      💬 Display Comments
    </button>
    <div id="disqus_thread" />
    <script
      dangerouslySetInnerHTML={{
        __html: `var disqus_config=function(){this.page.url='${canonicalUrl}';this.page.identifier='${identifier}';this.page.title='${title}';};`,
      }}
    />
    <noscript>
      Please enable JavaScript to view the
      <a href="https://disqus.com/?ref_noscript">comments powered by Disqus.</a>
    </noscript>
  </div>
);

export default Disqus;
