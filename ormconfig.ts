import { DataSource } from 'typeorm';
import 'dotenv/config'
import { UrlGroup } from './src/scraping/urlgroup.entity';
import { Url } from './src/scraping/url.entity';





export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: +(process.env.DB_PORT || 5432),
  username: process.env.DB_USER ,
  password: process.env.DB_PASS ,
  database: process.env.DB_NAME ,
  entities: [UrlGroup,Url],
  migrations: ['src/migrations/*.ts'],
  synchronize: false,
});