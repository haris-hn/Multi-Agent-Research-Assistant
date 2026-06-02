import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();

  if (process.env.VERCEL) {
    await app.init();
    return app.getHttpAdapter().getInstance();
  } else {
    const port = process.env.PORT || 3001;
    await app.listen(port);
    console.log(`🚀 Application is running on: http://localhost:${port}`);
    return app;
  }
}

// If running locally as a standalone node application
if (!process.env.VERCEL) {
  bootstrap();
}

// For Vercel Serverless deployment
export default async (req: any, res: any) => {
  try {
    const app = await NestFactory.create(AppModule);
    app.enableCors();
    await app.init();
    const server = app.getHttpAdapter().getInstance();
    return server(req, res);
  } catch (err) {
    console.error('❌ Vercel Handler Error:', err);
    res.status(500).send('Internal Server Error: ' + err.message);
  }
};
