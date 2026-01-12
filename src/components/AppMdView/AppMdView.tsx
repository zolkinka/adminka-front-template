import React, { useCallback } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { tomorrow } from 'react-syntax-highlighter/dist/esm/styles/prism';
import './AppMdView.css';

export interface AppMdViewProps {
  /** Markdown строка для отображения */
  data: string;
  /** Текст, показываемый когда data пустая */
  emptyText?: string;
  /** Дополнительный класс */
  className?: string;
  /** Ограничение высоты (px | rem | %) */
  maxHeight?: string | number;
  /** Разрешить вертикальный скролл при переполнении */
  scroll?: boolean;
}

/**
 * Простой компонент для отображения markdown как HTML. Включает GFM и подсветку синтаксиса.
 */
export const AppMdView: React.FC<AppMdViewProps> = ({
  data,
  emptyText = '*Нет данных*',
  className = '',
  maxHeight,
  scroll = true,
}) => {
  const CodeBlock = useCallback(({ node, inline, className, children, ...props }: any) => {
    const match = /language-(\w+)/.exec(className || '');
    return !inline && match ? (
      <SyntaxHighlighter
        style={tomorrow}
        language={match[1]}
        PreTag="div"
        {...props}
      >
        {String(children).replace(/\n$/, '')}
      </SyntaxHighlighter>
    ) : (
      <code className={className} {...props}>
        {children}
      </code>
    );
  }, []);

  const style: React.CSSProperties = {
    maxHeight: maxHeight ? (typeof maxHeight === 'number' ? `${maxHeight}px` : maxHeight) : undefined,
    overflowY: scroll ? 'auto' : undefined,
  };

  return (
    <div className={`app-md-view ${className}`.trim()} style={style}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          code: CodeBlock,
        }}
      >
        {data && data.trim().length > 0 ? data : emptyText}
      </ReactMarkdown>
    </div>
  );
};

export default AppMdView;
