import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function start() {
  const PORT = process.env.PORT;
  const app = await NestFactory.create(AppModule,{logger:false});

  await app.listen(process.env.PORT ?? 3000, ()=>{
    console.log(`Server start at: http://localhost:${PORT}`);
  });
}
start();
