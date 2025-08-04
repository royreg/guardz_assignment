import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UrlGroupModule } from './scraping/url-group.module';


@Module({
  imports: [    
		ConfigModule.forRoot({
      	isGlobal: true,
      	envFilePath: '.env',
    }),
	TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT || '5432', 10),
      username: process.env.DB_USER,
      password: process.env.DB_PASS,
      database: process.env.DB_NAME,
      autoLoadEntities: true,
      synchronize: false,
    }),
    UrlGroupModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
