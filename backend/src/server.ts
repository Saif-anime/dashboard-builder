import express from 'express';
import cors from 'cors';
import widgetRoutes from './routes/widgets';

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/widgets', widgetRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});