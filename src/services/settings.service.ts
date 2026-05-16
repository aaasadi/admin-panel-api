import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Setting } from "entities/settings.entity";
import { Repository } from "typeorm";

@Injectable()
export class SettingService {
    constructor(
        @InjectRepository(Setting)
        private settingRepository: Repository<Setting>
    ) { }

    async findAll(): Promise<Setting[]> {
        return await this.settingRepository.find();
    }

    async findOne(key: string): Promise<Setting> {
        const setting = await this.settingRepository.findOneBy({ key });
        if (!setting) throw new NotFoundException(`setting with key: ${key} not found`);
        return setting;
    }

    async set(key: string, value: string): Promise<Setting> {
        const setting = await this.findOne(key);
        setting.value = value;
        return await this.settingRepository.save(setting);
    }
}