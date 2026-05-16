import { Setting } from 'entities/settings.entity';
import { AppDataSource } from './data-source';
import { User } from 'entities/user.entity';
import { Profile } from 'entities/profile.entity';
import { Role } from 'entities/role.entity';
import { Permission } from 'entities/permission.entity';

async function runSeeds() {
    await AppDataSource.initialize();
    const settingRepository = AppDataSource.getRepository(Setting);
    const userRepository = AppDataSource.getRepository(User);
    const profileRepository = AppDataSource.getRepository(Profile);
    const roleRepository = AppDataSource.getRepository(Role);
    const permissionRepository = AppDataSource.getRepository(Permission);

    const userCount = await userRepository.count();
    const roleCount = await roleRepository.count();
    const profileCount = await profileRepository.count();
    const permissionCount = await permissionRepository.count();

    if (userCount + roleCount + profileCount + permissionCount === 0) {
        const permissions = await permissionRepository.save([
            // SuperAdmin permissions
            { label: "PERMISSION.FIND_ALL" },
            { label: "PERMISSION.CREATE" },
            { label: "PERMISSION.FIND" },
            { label: "PERMISSION.UPDATE" },
            { label: "PERMISSION.DELETE" },
            // Admin permissions
            { label: "PROFILE.GET" },
            { label: "USER.FIND_ALL" },
            { label: "USER.CREATE" },
            { label: "USER.FIND_ONE" },
            { label: "USER.UPDATE" },
            { label: "USER.DELETE" },
            // User permissions
            { label: "PROFILE.READ" },
            { label: "PROFILE.UPDATE" },
        ]);

        const superAdminRole = await roleRepository.save({ label: "super admin", permissions });
        const adminRole = await roleRepository.save({ label: "admin", permissions: [...permissions.slice(5, 11)] });
        const userRole = await roleRepository.save({ label: "user", permissions: [...permissions.slice(11)] });

        const superAdminProfile = await profileRepository.save({ firstName: "super", lastName: "admin" });
        const adminProfile = await profileRepository.save({ firstName: "admin", lastName: "user" });
        const userProfile = await profileRepository.save({ firstName: "normal", lastName: "user" });

        const superAdminUser = userRepository.create({
            username: "super_admin",
            password: "password",
            profile: superAdminProfile,
            role: superAdminRole
        });

        const adminUser = userRepository.create({
            username: "admin",
            password: "password",
            profile: adminProfile,
            role: adminRole
        });

        const normalUser = userRepository.create({
            username: "user",
            password: "password",
            profile: userProfile,
            role: userRole
        });

        await userRepository.save([superAdminUser, adminUser, normalUser]);

        if (await settingRepository.count() === 0) {
            await settingRepository.save([
                { key: 'user_role_id', value: userRole.id },
            ]);
        }
    }

    await AppDataSource.destroy();
}

runSeeds();
