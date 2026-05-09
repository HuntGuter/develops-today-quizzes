import { Column, Entity, ManyToOne, OneToMany } from 'typeorm';

import { QuestionType } from '../enums/question-type.enum';
import { BaseEntity } from './base.entity';
import { QuestionOption } from './question-option.entity';
import { Quiz } from './quiz.entity';

@Entity('questions')
export class Question extends BaseEntity {
  @Column({ name: 'text' })
  text!: string;

  @Column({
    type: 'text',
    name: 'type',
  })
  type!: QuestionType;

  @Column({ name: 'order' })
  order!: number;

  @Column({
    type: 'text',
    nullable: true,
    name: 'correct_text_answer',
  })
  correctTextAnswer!: string | null;

  @Column({
    type: 'boolean',
    nullable: true,
    name: 'correct_boolean_answer',
  })
  correctBooleanAnswer!: boolean | null;

  @ManyToOne(() => Quiz, (quiz) => quiz.questions, {
    onDelete: 'CASCADE',
  })
  quiz!: Quiz;

  @OneToMany(() => QuestionOption, (option) => option.question, {
    cascade: true,
  })
  options!: QuestionOption[];
}
