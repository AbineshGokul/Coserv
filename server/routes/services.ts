import { Router, Request, Response } from 'express';
import { db } from '../db/database.js';

export const servicesRouter = Router();

servicesRouter.get('/', (req: Request, res: Response) => {
  const services = db.getServices();
  res.json(services);
});

servicesRouter.get('/categories', (req: Request, res: Response) => {
  const categories = db.getCategories();
  res.json(categories);
});

servicesRouter.get('/items', (req: Request, res: Response) => {
  const categoryId = req.query.categoryId as string | undefined;
  const services = db.getServices(categoryId);
  res.json(services);
});

servicesRouter.get('/items/:id', (req: Request, res: Response) => {
  const service = db.getServiceById(req.params.id);
  if (!service) {
    return res.status(404).json({ error: 'Service not found' });
  }
  res.json(service);
});

servicesRouter.get('/locations', (req: Request, res: Response) => {
  const locations = db.getLocations();
  res.json(locations);
});

servicesRouter.get('/provider-types', (req: Request, res: Response) => {
  const providerTypes = db.getProviderTypes();
  res.json(providerTypes);
});
