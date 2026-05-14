import { Test, TestingModule } from '@nestjs/testing';
import { ConfigModule } from '@nestjs/config';
import { AiService } from './ai.service';
import { readFileSync } from 'fs';
import { join } from 'path';

describe('AiService', () => {
  let service: AiService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [ConfigModule.forRoot()],
      providers: [AiService],
    }).compile();

    service = module.get<AiService>(AiService);
  });

  it('should be defined', async () => {
    expect(service).toBeDefined();
  });

  it('should summarize job description', async () => {
    let description = readFileSync(
      join(process.cwd(), 'test/resources/job-description.html'),
      'utf8',
    );
    let resp = await service.summarizeJobDescription(description);
    console.log(resp.text);
  }, 30000);

  it('should summarize company description', async () => {
    let description = readFileSync(
      join(process.cwd(), 'test/resources/company-description.html'),
      'utf8',
    );
    let resp = await service.summarizeCompanyDescription(description);
    console.log(resp.text);
  }, 30000);
});
