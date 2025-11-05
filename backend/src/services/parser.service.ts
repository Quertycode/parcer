import axios from 'axios';
import * as cheerio from 'cheerio';
import puppeteer from 'puppeteer';

export interface ParseOptions {
  url: string;
  usePuppeteer?: boolean;
  selectors?: {
    title?: string;
    content?: string;
    items?: string;
  };
}

export interface ParsedData {
  url: string;
  title?: string;
  content?: string;
  items?: any[];
  timestamp: Date;
}

export class ParserService {
  /**
   * Парсинг HTML страницы с помощью Cheerio (быстрый метод)
   */
  async parseWithCheerio(url: string, selectors?: ParseOptions['selectors']): Promise<ParsedData> {
    try {
      const response = await axios.get(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        }
      });

      const $ = cheerio.load(response.data);
      
      const result: ParsedData = {
        url,
        timestamp: new Date()
      };

      if (selectors?.title) {
        result.title = $(selectors.title).first().text().trim();
      }

      if (selectors?.content) {
        result.content = $(selectors.content).first().text().trim();
      }

      if (selectors?.items) {
        result.items = [];
        $(selectors.items).each((i, elem) => {
          result.items?.push($(elem).text().trim());
        });
      }

      return result;
    } catch (error) {
      throw new Error(`Ошибка парсинга: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  /**
   * Парсинг с помощью Puppeteer (для динамических страниц)
   */
  async parseWithPuppeteer(url: string, selectors?: ParseOptions['selectors']): Promise<ParsedData> {
    const browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    try {
      const page = await browser.newPage();
      await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36');
      await page.goto(url, { waitUntil: 'networkidle2' });

      const result: ParsedData = {
        url,
        timestamp: new Date()
      };

      if (selectors?.title) {
        result.title = await page.$eval(selectors.title, el => el.textContent?.trim() || '');
      }

      if (selectors?.content) {
        result.content = await page.$eval(selectors.content, el => el.textContent?.trim() || '');
      }

      if (selectors?.items) {
        result.items = await page.$$eval(selectors.items, elements => 
          elements.map(el => el.textContent?.trim() || '')
        );
      }

      return result;
    } finally {
      await browser.close();
    }
  }

  /**
   * Универсальный метод парсинга
   */
  async parse(options: ParseOptions): Promise<ParsedData> {
    if (options.usePuppeteer) {
      return this.parseWithPuppeteer(options.url, options.selectors);
    }
    return this.parseWithCheerio(options.url, options.selectors);
  }
}

