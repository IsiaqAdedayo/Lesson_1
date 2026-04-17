import 'dotenv/config';
import { NestFactory, HttpAdapterHost } from '@nestjs/core';
import { AppModule } from './app.module';
import { MyLoggerService } from './my-logger/my-logger.service';
import { AllExceptionsFilter } from './all-exceptions.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    bufferLogs: true,
    logger: ['error', 'warn', 'log'], // this is to set the logger to only show error, warn and log
  });

  const { httpAdapter } = app.get(HttpAdapterHost);
  app.useGlobalFilters(new AllExceptionsFilter(httpAdapter));

  app.setGlobalPrefix('api'); // this is to set the global prefix for the api
  app.enableCors(); // for everyone to access the api
  app.useLogger(app.get(MyLoggerService)); // this is to set the logger to only show error, warn and log
  await app.listen(process.env.PORT ?? 3000); // this is to start the server on the specified port
}
bootstrap();
