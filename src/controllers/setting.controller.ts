import { Body, Controller, Get, Param, Post } from "@nestjs/common";
import { SettingSetDto } from "dto/setting-set.dto";
import { SettingService } from "services/settings.service";

@Controller("settings")
export class SettingController {
    constructor(
        private settingService: SettingService
    ) { }

    @Get()
    async FindAll() {
        return await this.settingService.findAll();
    }

    @Get(":key")
    async FindByKey(@Param("key") key: string) {
        return await this.settingService.findOne(key);
    }

    @Post("set")
    async Set(@Body() { key, value }: SettingSetDto) {
        return this.settingService.set(key, value);
    }
}