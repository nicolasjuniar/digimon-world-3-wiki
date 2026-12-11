import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { slugify } from '@/lib/data';

const Heading = ({ level: Level, children }) => {
  const text = String(children ?? '');
  return <Level id={slugify(text)}>{children}</Level>;
};

export default function Markdown({ content }) {
  if (!content) return null;

  return (
    <div className="prose-wiki max-w-none">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h2: ({ children }) => <Heading level="h2">{children}</Heading>,
          h3: ({ children }) => <Heading level="h3">{children}</Heading>,
          h4: ({ children }) => <Heading level="h4">{children}</Heading>,
          // Source links are not kept as hyperlinks; the referenced data is
          // presented directly as text in this wiki.
          a: ({ children }) => <span>{children}</span>,
          table: ({ node, ...props }) => (
            <div className="table-wrap">
              <table {...props} />
            </div>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
