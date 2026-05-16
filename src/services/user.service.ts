import { ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { UserCreateDto } from "dto/user-create.dto";
import { UserUpdateDto } from "dto/user-update.dto";
import { Profile } from "entities/profile.entity";
import { User } from "entities/user.entity";
import { Repository } from "typeorm";

@Injectable()
export class UserService {
    constructor(
        @InjectRepository(User)
        private usersRepository: Repository<User>,
    ) { }

    async findAll(): Promise<Partial<User>[]> {
        return this.usersRepository.find();
    }

    async findOneById(id: string, relations?: { profile?: boolean, role?: boolean }): Promise<User> {
        // const user = await this.usersRepository.findOneBy({ id: id });
        const user = await this.usersRepository.findOne({ where: { id: id }, relations });
        if (!user) throw new NotFoundException(`User with id ${id} not found`);
        return user;
    }

    async findOneByUsername(username: string, relations?: { profile?: boolean, role?: boolean }): Promise<User> {
        const user = await this.usersRepository.findOne({ where: { username }, relations });
        if (!user) throw new NotFoundException(`User with username ${username} not found`);
        return user;
    }

    async create(dto: UserCreateDto): Promise<User> {
        try {
            const { username, password, firstName, lastName } = dto;
            const user = await this.usersRepository.create({ username, password, profile: { firstName, lastName } });
            return await this.usersRepository.save(user);
        } catch (err: any) {
            if (err.code === "23505")
                throw new ConflictException('username already used');
            throw err;
        }
    }

    async update(user: User, dto: UserUpdateDto): Promise<Partial<User>> {
        Object.assign(user, dto);
        return await this.usersRepository.save(user);
    }

    async remove(id: string): Promise<void> {
        await this.usersRepository.delete(id);
    }
}