import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { RoleCreateDto } from "dto/role-create.dto";
import { RoleUpdateDto } from "dto/role-update.dto";
import { Role } from "entities/role.entity";
import { Repository } from "typeorm";

@Injectable()
export class RoleService {
    constructor(
        @InjectRepository(Role)
        private roleRepository: Repository<Role>
    ) { }

    async findAll() {
        return await this.roleRepository.find();
    }

    async create(dto: RoleCreateDto) {
        const role = this.roleRepository.create(dto);
        return await this.roleRepository.save(role);
    }

    async findOne(id: string) {
        const role = await this.roleRepository.findOneBy({ id });
        if (!role) throw new NotFoundException(`role with id: ${id} not found`);
        return role;
    }

    async update(role: Role, dto: RoleUpdateDto) {
        Object.assign(role, dto);
        return this.roleRepository.save(role);
    }

    async delete(id: string) {
        try {
            await this.roleRepository.delete(id);
        } catch (err: any) {
            throw new NotFoundException(`role with id: ${id} not found`);
        }
    }
}