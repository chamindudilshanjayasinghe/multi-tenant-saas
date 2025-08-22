import { MongooseModule } from '@nestjs/mongoose';

export const AppDataSource = MongooseModule.forRoot(
  process.env.MONGO_URI || 'mongodb://localhost:27017/saas_db',
);
