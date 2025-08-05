import { DataType, newDb } from 'pg-mem';
import { Url } from '../src/scraping/url.entity';
import { UrlGroup } from '../src/scraping/urlgroup.entity';
import 'dotenv/config';

export async function createInMemoryDataSource() {
  const pgMem = newDb();

  // Register TypeORM adapter in pg-mem
  pgMem.adapters.createTypeormDataSource({
    type: 'postgres',
    entities: [Url, UrlGroup],
  });
  pgMem.public.registerFunction({
    name: 'version',
    returns: DataType.text,
    implementation: () => 'PostgreSQL 13.3 on x86_64-pc-linux-gnu',
  });
  pgMem.public.registerFunction({
    name: 'current_database',
    returns: DataType.text,
    implementation: () => process.env.DB_NAME, // or whatever db name you want
  });

  // Get a TypeORM DataSource from pg-mem
  const dataSource = pgMem.adapters.createTypeormDataSource({
    type: 'postgres',
    entities: [Url, UrlGroup],
    synchronize: true, // sync schema automatically
  });

  await dataSource.initialize();

  return dataSource;
}
