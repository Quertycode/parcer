import { Router, Request, Response } from 'express';
import { ParserService, ParseOptions } from '../services/parser.service';

const router = Router();
const parserService = new ParserService();

router.post('/parse', async (req: Request, res: Response) => {
  try {
    const options: ParseOptions = req.body;

    if (!options.url) {
      return res.status(400).json({ error: 'URL обязателен' });
    }

    const result = await parserService.parse(options);
    res.json(result);
  } catch (error) {
    res.status(500).json({ 
      error: 'Ошибка парсинга', 
      message: error instanceof Error ? error.message : 'Unknown error' 
    });
  }
});

router.get('/test', (req: Request, res: Response) => {
  res.json({ message: 'Parser route работает' });
});

export { router as parserRouter };

