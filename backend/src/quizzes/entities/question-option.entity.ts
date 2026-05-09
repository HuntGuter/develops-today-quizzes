import { Column, Entity, ManyToOne } from 'typeorm';

import { BaseEntity } from './base.entity';
import { Question } from './question.entity';

@Entity('question_options')
export class QuestionOption extends BaseEntity {
  @Column({ name: 'text' })
  text!: string;

  @Column({
    default: false,
    name: 'is_correct',
  })
  isCorrect!: boolean;

  @Column({ name: 'order' })
  order!: number;

  @ManyToOne(() => Question, (question) => question.options, {
    onDelete: 'CASCADE',
  })
  question!: Question;
}
