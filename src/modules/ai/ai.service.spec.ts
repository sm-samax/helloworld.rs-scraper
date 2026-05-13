import { Test, TestingModule } from '@nestjs/testing';
import { ConfigModule } from '@nestjs/config';
import { AiService } from './ai.service';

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

  it('should answer correctly', async () => {
    let resp = await service.answer('What kind of animal is Aslan from Narnia?');
    expect(resp.text).toBe('Lion');
  }, 30000);
});
