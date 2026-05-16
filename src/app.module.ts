import { Module } from '@nestjs/common';
import { AppService } from 'services/app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from 'entities/user.entity';
import { Role } from 'entities/role.entity';
import { Permission } from 'entities/permission.entity';
import { AppController } from 'controllers/app.controller';
import { SettingController } from 'controllers/setting.controller';
import { UsersController } from 'controllers/users.controller';
import { AuthController } from 'controllers/auth.controller';
import { ProfileController } from 'controllers/profile.controller';
import { RolesController } from 'controllers/roles.controller';
import { PermissionController } from 'controllers/permission.controller';
import { JwtModule } from '@nestjs/jwt';
import { APP_GUARD } from '@nestjs/core';
import { AuthGuard } from 'guards/auth.guard';
import { UserService } from 'services/user.service';
import { AuthService } from 'services/auth.service';
import { ProfileService } from 'services/profile.service';
import { RoleService } from 'services/role.service';
import { PermissionService } from 'services/permission.service';

import { Profile } from 'entities/profile.entity';
import { SettingService } from 'services/settings.service';
import { Setting } from 'entities/settings.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'admin',
      password: 'password',
      database: 'app_db',
      entities: [Setting, User, Profile, Role, Permission],
      synchronize: true,
    }),
    TypeOrmModule.forFeature([Setting, User, Profile, Role, Permission]),
    JwtModule.register({
      global: true,
      secret: "jwt-secert-pass",
      signOptions: { expiresIn: '3d' },
    }),
  ],
  controllers: [AppController, SettingController, UsersController, AuthController, ProfileController, RolesController, PermissionController],
  providers: [
    AppService, SettingService, UserService, AuthService, ProfileService, RoleService, PermissionService,
    {
      provide: APP_GUARD,
      useClass: AuthGuard,
    },
  ],

})
export class AppModule { }
