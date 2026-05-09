import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

import { QuizzesModule } from './quizzes/quizzes.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'sqljs',
        location:
          configService.get<string>('DB_DATABASE') || 'quiz-builder.sqlite',
        autoSave: true,
        autoLoadEntities: true,
        synchronize: true,
      }),
    }),

    QuizzesModule,
  ],
})
export class AppModule {}
