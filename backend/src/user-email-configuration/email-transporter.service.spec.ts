import { Test, TestingModule } from '@nestjs/testing';
import { EmailTransporterService } from './email-transporter.service.js';

describe('EmailTransporterService', () => {
  let service: EmailTransporterService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [EmailTransporterService],
    }).compile();

    service = module.get<EmailTransporterService>(EmailTransporterService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
