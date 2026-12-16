import { Test, TestingModule } from '@nestjs/testing';
import { UserEmailConfigurationService } from './user-email-configuration.service.js';

describe('UserEmailConfigurationService', () => {
  let service: UserEmailConfigurationService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UserEmailConfigurationService],
    }).compile();

    service = module.get<UserEmailConfigurationService>(UserEmailConfigurationService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
