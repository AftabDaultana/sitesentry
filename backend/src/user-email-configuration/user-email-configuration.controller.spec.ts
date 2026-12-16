import { Test, TestingModule } from '@nestjs/testing';
import { UserEmailConfigurationController } from './user-email-configuration.controller.js';

describe('UserEmailConfigurationController', () => {
  let controller: UserEmailConfigurationController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UserEmailConfigurationController],
    }).compile();

    controller = module.get<UserEmailConfigurationController>(UserEmailConfigurationController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
