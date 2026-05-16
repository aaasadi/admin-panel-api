import { DataSource } from 'typeorm';
import { Setting } from 'entities/settings.entity';
import { Role } from 'entities/role.entity';
import { User } from 'entities/user.entity';
import { Profile } from 'entities/profile.entity';
import { Permission } from 'entities/permission.entity';

export const AppDataSource = new DataSource({
    type: 'postgres',
    host: 'localhost',
    port: 5432,
    username: 'admin',
    password: 'password',
    database: 'app_db',
    entities: [Setting, User, Profile, Role, Permission],
    synchronize: true,
});