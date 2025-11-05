import React, { useState } from 'react';
import { parserService } from '../services/parser.service';
import './HomePage.css';

export const HomePage: React.FC = () => {
  const [url, setUrl] = useState('');
  const [usePuppeteer, setUsePuppeteer] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleParse = async () => {
    if (!url.trim()) {
      setError('Введите URL');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await parserService.parse({
        url: url.trim(),
        usePuppeteer,
        selectors: {
          title: 'h1, title',
          content: 'main, article, .content',
        },
      });
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка парсинга');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home-page">
      <div className="parser-form">
        <h2>Парсинг данных</h2>
        
        <div className="form-group">
          <label htmlFor="url">URL страницы:</label>
          <input
            id="url"
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://example.com"
            className="url-input"
          />
        </div>

        <div className="form-group">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={usePuppeteer}
              onChange={(e) => setUsePuppeteer(e.target.checked)}
            />
            Использовать Puppeteer (для динамических страниц)
          </label>
        </div>

        <button
          onClick={handleParse}
          disabled={loading}
          className="parse-button"
        >
          {loading ? 'Парсинг...' : 'Начать парсинг'}
        </button>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {result && (
          <div className="result">
            <h3>Результат парсинга:</h3>
            <div className="result-content">
              <p><strong>URL:</strong> {result.url}</p>
              {result.title && <p><strong>Заголовок:</strong> {result.title}</p>}
              {result.content && (
                <div>
                  <strong>Содержимое:</strong>
                  <pre>{result.content.substring(0, 500)}...</pre>
                </div>
              )}
              {result.items && result.items.length > 0 && (
                <div>
                  <strong>Элементы ({result.items.length}):</strong>
                  <ul>
                    {result.items.slice(0, 10).map((item: string, index: number) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
              <p><strong>Время парсинга:</strong> {new Date(result.timestamp).toLocaleString()}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

