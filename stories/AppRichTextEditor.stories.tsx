import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { AppRichTextEditor } from '../src/components/AppRichTextEditor';

const meta: Meta<typeof AppRichTextEditor> = {
  title: 'Example/AppRichTextEditor',
  component: AppRichTextEditor,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    value: {
      control: 'text',
      description: 'Markdown контент',
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder текст',
    },
    disabled: {
      control: 'boolean',
      description: 'Отключено ли поле',
    },
    readOnly: {
      control: 'boolean',
      description: 'Только для чтения',
    },
    height: {
      control: 'text',
      description: 'Высота редактора',
    },
    maxHeight: {
      control: 'text',
      description: 'Максимальная высота',
    },
    showPreview: {
      control: 'boolean',
      description: 'Показывать предпросмотр по умолчанию',
    },
    toolbar: {
      control: 'boolean',
      description: 'Показывать панель инструментов',
    },
    label: {
      control: 'text',
      description: 'Метка поля',
    },
    error: {
      control: 'text',
      description: 'Сообщение об ошибке',
    },
    required: {
      control: 'boolean',
      description: 'Обязательное поле',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const sampleMarkdown = `# Заголовок первого уровня

Это обычный параграф с **жирным текстом**, *курсивным текстом* и ~~зачёркнутым текстом~~.

## Заголовок второго уровня

### Списки

#### Маркированный список:
- Первый элемент
- Второй элемент
  - Вложенный элемент
  - Ещё один вложенный элемент

#### Нумерованный список:
1. Первый пункт
2. Второй пункт
3. Третий пункт

### Ссылки и изображения

[Ссылка на Google](https://google.com)

![Изображение](https://via.placeholder.com/300x200/007bff/ffffff?text=Изображение)

### Код

Инлайн код: \`console.log('Hello, World!')\`

Блок кода:
\`\`\`javascript
function greet(name) {
  return \`Hello, \${name}!\`;
}

const message = greet('World');
console.log(message);
\`\`\`

### Цитаты

> Это цитата.
> Она может занимать несколько строк.

### Таблицы

| Заголовок 1 | Заголовок 2 | Заголовок 3 |
|-------------|-------------|-------------|
| Ячейка 1    | Ячейка 2    | Ячейка 3    |
| Данные 1    | Данные 2    | Данные 3    |

---

**Горизонтальная линия выше**`;

// Базовая история
export const Default: Story = {
  args: {
    value: '',
    placeholder: 'Начните писать ваш Markdown...',
    height: '400px',
  },
};

// С предзаполненным контентом
export const WithContent: Story = {
  args: {
    value: sampleMarkdown,
    label: 'Описание статьи',
    height: '500px',
  },
};

// В режиме предпросмотра
export const PreviewMode: Story = {
  args: {
    value: sampleMarkdown,
    showPreview: true,
    label: 'Предпросмотр документа',
    height: '500px',
  },
};

// Без панели инструментов
export const WithoutToolbar: Story = {
  args: {
    value: sampleMarkdown,
    toolbar: false,
    label: 'Простой редактор',
    height: '400px',
  },
};

// Только для чтения
export const ReadOnly: Story = {
  args: {
    value: sampleMarkdown,
    readOnly: true,
    label: 'Документ только для чтения',
    height: '400px',
  },
};

// Отключенный
export const Disabled: Story = {
  args: {
    value: 'Этот редактор отключен',
    disabled: true,
    label: 'Отключенный редактор',
    height: '300px',
  },
};

// С ошибкой
export const WithError: Story = {
  args: {
    value: 'Неверный контент',
    error: 'Контент содержит недопустимые элементы',
    label: 'Редактор с ошибкой',
    height: '300px',
  },
};

// Обязательное поле
export const Required: Story = {
  args: {
    value: '',
    required: true,
    label: 'Обязательное поле',
    placeholder: 'Это поле обязательно для заполнения',
    height: '300px',
  },
};

// Компактный размер
export const Compact: Story = {
  args: {
    value: '# Компактный редактор\n\nМинимальная высота для быстрых заметок.',
    height: '200px',
    label: 'Быстрые заметки',
  },
};

// Большой редактор
export const Large: Story = {
  args: {
    value: sampleMarkdown,
    height: '600px',
    maxHeight: '800px',
    label: 'Большой документ',
  },
};

// Интерактивная история - блог редактор
export const BlogEditor = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState(`# Заголовок статьи

## Введение

Начните писать вашу статью здесь...

## Основная часть

### Подзаголовок

Содержание секции.

## Заключение

Подведите итоги статьи.`);
  const [error, setError] = useState('');

  const handleContentChange = (value: string) => {
    setContent(value);
    
    // Простая валидация
    if (value.length < 50) {
      setError('Статья должна содержать минимум 50 символов');
    } else if (!value.includes('#')) {
      setError('Статья должна содержать хотя бы один заголовок');
    } else {
      setError('');
    }
  };

  const wordCount = content.trim().split(/\s+/).filter(word => word.length > 0).length;
  const charCount = content.length;

  return (
    <div style={{ width: '800px', margin: '0 auto', padding: '20px' }}>
      <h2>Редактор блога</h2>
      
      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>
          Заголовок статьи
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Введите заголовок статьи..."
          style={{
            width: '100%',
            padding: '12px',
            border: '1px solid #ccc',
            borderRadius: '8px',
            fontSize: '16px',
          }}
        />
      </div>

      <AppRichTextEditor
        value={content}
        onChange={handleContentChange}
        label="Содержание статьи"
        placeholder="Напишите вашу статью..."
        height="500px"
        required
        error={error}
      />
      
      <div style={{ 
        marginTop: '20px', 
        padding: '16px', 
        backgroundColor: '#f8f9fa', 
        borderRadius: '8px',
        fontSize: '14px',
        color: '#666'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
          <span><strong>Статистика:</strong></span>
          <span>Заголовок: {title.length > 0 ? '✓' : '✗'}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Символов: {charCount}</span>
          <span>Слов: {wordCount}</span>
        </div>
        {error && (
          <div style={{ color: 'red', marginTop: '8px' }}>
            <strong>Ошибка:</strong> {error}
          </div>
        )}
      </div>
    </div>
  );
};

// Документация с примерами
export const Documentation = () => {
  const [activeExample, setActiveExample] = useState('basic');
  
  const examples = {
    basic: {
      title: 'Базовое форматирование',
      content: `# Заголовки

# H1 - Заголовок первого уровня
## H2 - Заголовок второго уровня  
### H3 - Заголовок третьего уровня

## Форматирование текста

**Жирный текст**
*Курсивный текст*
~~Зачёркнутый текст~~

## Списки

### Маркированный список:
- Элемент 1
- Элемент 2
- Элемент 3

### Нумерованный список:
1. Первый
2. Второй
3. Третий`
    },
    advanced: {
      title: 'Продвинутые возможности',
      content: `## Ссылки и изображения

[Текст ссылки](https://example.com)

![Alt текст](https://via.placeholder.com/400x200)

## Код

Инлайн код: \`const variable = 'value'\`

Блок кода:
\`\`\`javascript
function hello(name) {
  console.log(\`Hello, \${name}!\`);
}
\`\`\`

## Цитаты

> Это важная цитата
> которая может занимать
> несколько строк

## Таблицы

| Колонка 1 | Колонка 2 | Колонка 3 |
|-----------|-----------|-----------|
| Данные 1  | Данные 2  | Данные 3  |
| Значение  | Значение  | Значение  |`
    },
    github: {
      title: 'GitHub Flavored Markdown',
      content: `## Task Lists

- [x] Завершённая задача
- [ ] Незавершённая задача
- [x] Ещё одна выполненная задача

## Таблицы с выравниванием

| Левое | Центр | Правое |
|:------|:-----:|-------:|
| Left  | Center| Right  |
| L     | C     | R      |

## Strikethrough

~~Зачёркнутый текст~~

## Автоссылки

https://github.com
user@example.com

## Разделители

---

**Горизонтальная линия выше**`
    }
  };

  return (
    <div style={{ width: '1000px', margin: '0 auto', padding: '20px' }}>
      <h2>Документация AppRichTextEditor</h2>
      
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        {Object.entries(examples).map(([key, example]) => (
          <button
            key={key}
            onClick={() => setActiveExample(key)}
            style={{
              padding: '8px 16px',
              border: activeExample === key ? '2px solid #007bff' : '1px solid #ccc',
              borderRadius: '6px',
              background: activeExample === key ? '#e3f2fd' : 'white',
              cursor: 'pointer',
            }}
          >
            {example.title}
          </button>
        ))}
      </div>

      <AppRichTextEditor
        value={examples[activeExample as keyof typeof examples].content}
        onChange={() => {}} // Только для демонстрации
        label={`Пример: ${examples[activeExample as keyof typeof examples].title}`}
        height="400px"
        showPreview
      />
      
      <div style={{ 
        marginTop: '20px', 
        padding: '16px', 
        backgroundColor: '#f8f9fa', 
        borderRadius: '8px'
      }}>
        <h3>Горячие клавиши:</h3>
        <ul style={{ margin: 0, paddingLeft: '20px' }}>
          <li><kbd>Ctrl/Cmd + B</kbd> - Жирный текст</li>
          <li><kbd>Ctrl/Cmd + I</kbd> - Курсивный текст</li>
          <li><kbd>Ctrl/Cmd + K</kbd> - Вставить ссылку</li>
          <li><kbd>Tab</kbd> - Отступ (2 пробела)</li>
        </ul>
      </div>
    </div>
  );
};