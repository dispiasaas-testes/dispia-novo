// apps/api-core/src/app.module.ts
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { User } from './users/entities/user.entity';

@Module({
  imports: [
    // 1. Carrega as variáveis do .env
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // 2. Conecta no Postgres
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || '127.0.0.1', // Força IPv4 se a env falhar
      port: parseInt(process.env.DB_PORT || '5434'),
      username: process.env.DB_USER || 'dispia_admin',
      password: process.env.DB_PASS || 'dispia_password_secure',
      database: process.env.DB_NAME || 'dispia_core',
      entities: [User],
      synchronize: true,
    }),

    UsersModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}