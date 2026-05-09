import { Column, Entity, OneToMany } from 'typeorm';

import { BaseEntity } from './base.entity';
import { Question } from './question.entity';

@Entity('quizzes')
export class Quiz extends BaseEntity {
  @Column({ name: 'title' })
  title!: string;

  @OneToMany(() => Question, (question) => question.quiz, {
    cascade: true,
    orphanedRowAction: 'delete',
  })
  questions!: Question[];
}
