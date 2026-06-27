import { Router } from 'express';
import { z } from 'zod';
import { generateCategorical, generateTemporal, generateHierarchical, generateRelational } from '../mocks';

const router = Router();
const widgetTypeSchema = z.enum(['categorical', 'temporal', 'hierarchical', 'relational']);

router.get('/:type/data', async (req, res) => {
  try {
    const { type } = req.params;
    const validatedType = widgetTypeSchema.parse(type);

    await new Promise((resolve) => setTimeout(resolve, 300 + Math.random() * 400));

    let data;
    switch (validatedType) {
      case 'categorical':
        data = generateCategorical();
        break;
      case 'temporal':
        data = generateTemporal();
        break;
      case 'hierarchical':
        data = generateHierarchical();
        break;
      case 'relational':
        data = generateRelational();
        break;
      default:
        return res.status(400).json({ error: 'Invalid widget type' });
    }

    res.json({ type: validatedType, data });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors });
    }
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;