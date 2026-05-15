import { Module } from '@nestjs/common';
import { AppService } from 'services/app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from 'entities/user.entity';
import { AppController } from 'controllers/app.controller';
import { UsersController } from 'controllers/users.controller';
import { UsersService } from 'services/users.service';
import { AuthController } from 'controllers/auth.controller';
import { JwtModule } from '@nestjs/jwt';
import { AuthService } from 'services/auth.service';
import { APP_GUARD } from '@nestjs/core';
import { AuthGuard } from 'guards/auth.guard';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'admin',
      password: 'password',
      database: 'app_db',
      entities: [User],
      synchronize: true,
    }),
    TypeOrmModule.forFeature([User]),
    JwtModule.register({
      global: true,
      secret: "jwt-secert-pass",
      signOptions: { expiresIn: '3d' },
    }),
  ],
  controllers: [AppController, UsersController, AuthController],
  providers: [
    AppService, UsersService, AuthService,
    {
      provide: APP_GUARD,
      useClass: AuthGuard,
    },
  ],

})
export class AppModule { }
