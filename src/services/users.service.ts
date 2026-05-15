import { ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { UserCreateDto } from "dto/user-create.dto";
import { UserUpdateDto } from "dto/user-update.dto";
import { User } from "entities/user.entity";
import { Repository } from "typeorm";

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private usersRepository: Repository<User>,
    ) { }

    async findAll(): Promise<Partial<User>[]> {
        return this.usersRepository.find();
    }

    async findOneById(id: number): Promise<User> {
        const user = await this.usersRepository.findOneBy({ id });
        if (!user) throw new NotFoundException(`User with id ${id} not found`);
        return user;
    }

    async findOneByUsername(username: string): Promise<User> {
        const user = await this.usersRepository.findOneBy({ username });
        if (!user) throw new NotFoundException(`User with username ${username} not found`);
        return user;
    }

    async create(dto: UserCreateDto): Promise<User> {
        try {
            const user = await this.usersRepository.create(dto);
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

    async remove(id: number): Promise<void> {
        await this.usersRepository.delete(id);
    }
}