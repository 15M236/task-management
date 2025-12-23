import express from 'express';
import cors from 'cors';
import sequelize from './config/database.js';
import todoRoutes from './routes/todo.routes.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api/todos', todoRoutes);

(async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync(); // auto-create table
    console.log('✅ Database connected');
    app.listen(PORT, () =>
      console.log(`🚀 Server running on http://localhost:${PORT}`)
    );
  } catch (error) {
    console.error('❌ DB connection failed:', error);
  }
})();
