import React, { useState, useCallback, useMemo } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { tomorrow } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { AppButton } from '../AppButton';
import { AppIcon } from '../AppIcon';
import { AppTooltip } from '../AppTooltip/AppTooltip';
import './AppRichTextEditor.css';

export interface AppRichTextEditorProps {
  value: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  readOnly?: boolean;
  height?: string | number;
  maxHeight?: string | number;
  showPreview?: boolean;
  toolbar?: boolean;
  label?: string;
  error?: string;
  required?: boolean;
  className?: string;
}

interface ToolbarAction {
  icon: string;
  title: string;
  action: () => void;
  shortcut?: string;
}

export const AppRichTextEditor: React.FC<AppRichTextEditorProps> = ({
  value,
  onChange,
  placeholder = 'Введите текст...',
  disabled = false,
  readOnly = false,
  height = '300px',
  maxHeight,
  showPreview = false,
  toolbar = true,
  label,
  error,
  required = false,
  className = '',
}) => {
  const [isPreviewMode, setIsPreviewMode] = useState(showPreview);
  const [textareaRef, setTextareaRef] = useState<HTMLTextAreaElement | null>(null);

  // Вставка текста в позицию курсора
  const insertText = useCallback((before: string, after = '', placeholder = '') => {
    if (!textareaRef || !onChange) return;

    const start = textareaRef.selectionStart;
    const end = textareaRef.selectionEnd;
    const selectedText = value.substring(start, end);
    const textToInsert = selectedText || placeholder;
    
    const newValue = value.substring(0, start) + before + textToInsert + after + value.substring(end);
    onChange(newValue);

    // Установка курсора после вставки
    setTimeout(() => {
      if (textareaRef) {
        const newCursorPos = start + before.length + textToInsert.length + after.length;
        textareaRef.setSelectionRange(newCursorPos, newCursorPos);
        textareaRef.focus();
      }
    }, 0);
  }, [textareaRef, value, onChange]);

  // Вставка текста в новую строку
  const insertLine = useCallback((text: string) => {
    if (!textareaRef || !onChange) return;

    const start = textareaRef.selectionStart;
    const beforeCursor = value.substring(0, start);
    const afterCursor = value.substring(start);
    
    const lineStart = beforeCursor.lastIndexOf('\n') + 1;
    const currentLine = beforeCursor.substring(lineStart);
    
    let newValue: string;
    if (currentLine.trim() === '') {
      // Если текущая строка пустая, заменяем её
      newValue = beforeCursor.substring(0, lineStart) + text + afterCursor;
    } else {
      // Иначе добавляем новую строку
      newValue = beforeCursor + '\n' + text + afterCursor;
    }
    
    onChange(newValue);

    setTimeout(() => {
      if (textareaRef) {
        const newCursorPos = newValue.length - afterCursor.length;
        textareaRef.setSelectionRange(newCursorPos, newCursorPos);
        textareaRef.focus();
      }
    }, 0);
  }, [textareaRef, value, onChange]);

  // Действия toolbar
  const toolbarActions = useMemo<ToolbarAction[]>(() => [
    {
      icon: 'format-bold',
      title: 'Жирный текст',
      action: () => insertText('**', '**', 'жирный текст'),
      shortcut: 'Ctrl+B'
    },
    {
      icon: 'format-italic',
      title: 'Курсивный текст',
      action: () => insertText('*', '*', 'курсивный текст'),
      shortcut: 'Ctrl+I'
    },
    {
      icon: 'format-strikethrough',
      title: 'Зачёркнутый текст',
      action: () => insertText('~~', '~~', 'зачёркнутый текст')
    },
    {
      icon: 'format-header-1',
      title: 'Заголовок 1',
      action: () => insertLine('# Заголовок 1')
    },
    {
      icon: 'format-header-2',
      title: 'Заголовок 2',
      action: () => insertLine('## Заголовок 2')
    },
    {
      icon: 'format-header-3',
      title: 'Заголовок 3',
      action: () => insertLine('### Заголовок 3')
    },
    {
      icon: 'format-list-bulleted',
      title: 'Маркированный список',
      action: () => insertLine('- Элемент списка')
    },
    {
      icon: 'format-list-numbered',
      title: 'Нумерованный список',
      action: () => insertLine('1. Элемент списка')
    },
    {
      icon: 'link',
      title: 'Ссылка',
      action: () => insertText('[', '](url)', 'текст ссылки')
    },
    {
      icon: 'image',
      title: 'Изображение',
      action: () => insertText('![', '](url)', 'alt текст')
    },
    {
      icon: 'code',
      title: 'Код',
      action: () => insertText('`', '`', 'код')
    },
    {
      icon: 'code-braces',
      title: 'Блок кода',
      action: () => insertText('```\n', '\n```', 'код')
    },
    {
      icon: 'format-quote-close',
      title: 'Цитата',
      action: () => insertLine('> Цитата')
    },
    {
      icon: 'table',
      title: 'Таблица',
      action: () => insertText('\n| Заголовок 1 | Заголовок 2 |\n|-------------|-------------|\n| Ячейка 1    | Ячейка 2    |\n')
    }
  ], [insertText, insertLine]);

  // Обработка горячих клавиш
  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (disabled || readOnly) return;

    if (e.ctrlKey || e.metaKey) {
      switch (e.key) {
        case 'b':
          e.preventDefault();
          insertText('**', '**', 'жирный текст');
          break;
        case 'i':
          e.preventDefault();
          insertText('*', '*', 'курсивный текст');
          break;
        case 'k':
          e.preventDefault();
          insertText('[', '](url)', 'текст ссылки');
          break;
        default:
          break;
      }
    }

    // Tab для отступов
    if (e.key === 'Tab') {
      e.preventDefault();
      insertText('  ');
    }
  }, [disabled, readOnly, insertText]);

  // Компонент для рендеринга кода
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

  const containerStyle = {
    height: typeof height === 'number' ? `${height}px` : height,
    maxHeight: maxHeight ? (typeof maxHeight === 'number' ? `${maxHeight}px` : maxHeight) : undefined,
  };

  return (
    <div className={`app-rich-text-editor ${className} ${disabled ? 'app-rich-text-editor--disabled' : ''}`}>
      {label && (
        <label className={`app-rich-text-editor__label ${required ? 'app-rich-text-editor__label--required' : ''}`}>
          {label}
        </label>
      )}

      {toolbar && !readOnly && (
        <div className="app-rich-text-editor__toolbar">
          <div className="app-rich-text-editor__toolbar-group">
            {toolbarActions.slice(0, 3).map((action) => (
              <AppTooltip key={action.icon} title={action.title} description={action.shortcut}>
                <AppButton
                  variant="text"
                  size="small"
                  onClick={action.action}
                  disabled={disabled}
                  className="app-rich-text-editor__toolbar-button"
                >
                  <AppIcon icon={action.icon} size={16} />
                </AppButton>
              </AppTooltip>
            ))}
          </div>

          <div className="app-rich-text-editor__toolbar-separator" />

          <div className="app-rich-text-editor__toolbar-group">
            {toolbarActions.slice(3, 6).map((action) => (
              <AppTooltip key={action.icon} title={action.title}>
                <AppButton
                  variant="text"
                  size="small"
                  onClick={action.action}
                  disabled={disabled}
                  className="app-rich-text-editor__toolbar-button"
                >
                  <AppIcon icon={action.icon} size={16} />
                </AppButton>
              </AppTooltip>
            ))}
          </div>

          <div className="app-rich-text-editor__toolbar-separator" />

          <div className="app-rich-text-editor__toolbar-group">
            {toolbarActions.slice(6, 8).map((action) => (
              <AppTooltip key={action.icon} title={action.title}>
                <AppButton
                  variant="text"
                  size="small"
                  onClick={action.action}
                  disabled={disabled}
                  className="app-rich-text-editor__toolbar-button"
                >
                  <AppIcon icon={action.icon} size={16} />
                </AppButton>
              </AppTooltip>
            ))}
          </div>

          <div className="app-rich-text-editor__toolbar-separator" />

          <div className="app-rich-text-editor__toolbar-group">
            {toolbarActions.slice(8, 14).map((action) => (
              <AppTooltip key={action.icon} title={action.title}>
                <AppButton
                  variant="text"
                  size="small"
                  onClick={action.action}
                  disabled={disabled}
                  className="app-rich-text-editor__toolbar-button"
                >
                  <AppIcon icon={action.icon} size={16} />
                </AppButton>
              </AppTooltip>
            ))}
          </div>

          <div className="app-rich-text-editor__toolbar-actions">
            <AppButton
              variant="text"
              size="small"
              onClick={() => setIsPreviewMode(!isPreviewMode)}
              className={`app-rich-text-editor__preview-toggle ${isPreviewMode ? 'app-rich-text-editor__preview-toggle--active' : ''}`}
            >
              <AppIcon icon={isPreviewMode ? 'pencil' : 'eye'} size={16} />
              {isPreviewMode ? 'Редактировать' : 'Предпросмотр'}
            </AppButton>
          </div>
        </div>
      )}

      <div className="app-rich-text-editor__content" style={containerStyle}>
        {isPreviewMode ? (
          <div className="app-rich-text-editor__preview">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                code: CodeBlock,
              }}
            >
              {value || '*Нет контента для предпросмотра*'}
            </ReactMarkdown>
          </div>
        ) : (
          <textarea
            ref={setTextareaRef}
            className="app-rich-text-editor__textarea"
            value={value}
            onChange={(e) => onChange?.(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            disabled={disabled}
            readOnly={readOnly}
          />
        )}
      </div>

      {error && (
        <div className="app-rich-text-editor__error">
          {error}
        </div>
      )}
    </div>
  );
};