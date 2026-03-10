import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ScraperModule } from './modules/scraper/scraper.module';
import { AutomatedActionModule } from './modules/automated-action/automated-action.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'jobs.sqlite',
      entities: [__dirname + '/db/entities/*{.ts,.js}'],
      synchronize: false,
      migrations: [__dirname + '/db/migrations/*{.ts,.js}'],
      migrationsRun: true,
    }),
    ScraperModule,
    AutomatedActionModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
