import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ScraperModule } from './modules/scraper/scraper.module';
import { AutomatedActionModule } from './modules/automated-action/automated-action.module';
import { JobModule } from './modules/job/job.module';
import { CompanyModule } from './modules/company/company.module';
import { AiModule } from './modules/ai/ai.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'jobs.sqlite',
      entities: [__dirname + '/modules/*/*entity{.ts,.js}'],
      synchronize: false,
      migrations: [__dirname + '/db/migrations/*{.ts,.js}'],
      migrationsRun: true,
    }),
    ScraperModule,
    AutomatedActionModule,
    JobModule,
    CompanyModule,
    AiModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
