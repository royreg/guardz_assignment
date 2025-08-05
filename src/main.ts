import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

import { init_app } from './init_app';



async function bootstrap() {
	const app = await NestFactory.create(AppModule);
	
	init_app(app);

	await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
