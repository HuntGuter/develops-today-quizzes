import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { CreateQuizDto } from './dto/create-quiz.dto';
import { Quiz } from './entities/quiz.entity';
import { QuestionType } from './enums/question-type.enum';

@Injectable()
export class QuizzesService {
  constructor(
    @InjectRepository(Quiz)
    private readonly quizRepository: Repository<Quiz>,
  ) {}

  async create(createQuizDto: CreateQuizDto) {
    this.validateQuestions(createQuizDto.questions);

    const quiz = this.quizRepository.create({
      title: createQuizDto.title.trim(),
      questions: createQuizDto.questions.map((question, questionIndex) => ({
        text: question.text.trim(),
        type: question.type,
        order: questionIndex,
        correctTextAnswer:
          question.type === QuestionType.INPUT
            ? question.correctTextAnswer?.trim() || null
            : null,
        correctBooleanAnswer:
          question.type === QuestionType.BOOLEAN
            ? (question.correctBooleanAnswer ?? null)
            : null,
        options:
          question.type === QuestionType.CHECKBOX
            ? question.options?.map((option, optionIndex) => ({
                text: option.text.trim(),
                isCorrect: option.isCorrect,
                order: optionIndex,
              }))
            : [],
      })),
    });

    return this.quizRepository.save(quiz);
  }

  async findAll() {
    const quizzes = await this.quizRepository.find({
      relations: {
        questions: true,
      },
      order: {
        createdAt: 'DESC',
      },
    });

    return quizzes.map((quiz) => ({
      id: quiz.id,
      title: quiz.title,
      questionsCount: quiz.questions.length,
      createdAt: quiz.createdAt,
    }));
  }

  async findOne(id: number) {
    const quiz = await this.quizRepository.findOne({
      where: { id },
      relations: {
        questions: {
          options: true,
        },
      },
    });

    if (!quiz) {
      throw new NotFoundException('Quiz not found');
    }

    quiz.questions.sort((a, b) => a.order - b.order);

    for (const question of quiz.questions) {
      question.options?.sort((a, b) => a.order - b.order);
    }

    return quiz;
  }

  async remove(id: number) {
    const quiz = await this.quizRepository.findOne({
      where: { id },
    });

    if (!quiz) {
      throw new NotFoundException('Quiz not found');
    }

    await this.quizRepository.remove(quiz);

    return {
      success: true,
    };
  }

  private validateQuestions(questions: CreateQuizDto['questions']) {
    for (const question of questions) {
      if (!question.text.trim()) {
        throw new BadRequestException('Question text is required');
      }

      if (question.type === QuestionType.BOOLEAN) {
        if (typeof question.correctBooleanAnswer !== 'boolean') {
          throw new BadRequestException(
            'Boolean questions must have correctBooleanAnswer',
          );
        }
      }

      if (question.type === QuestionType.INPUT) {
        if (!question.correctTextAnswer?.trim()) {
          throw new BadRequestException(
            'Input questions must have correctTextAnswer',
          );
        }
      }

      if (question.type === QuestionType.CHECKBOX) {
        if (!question.options || question.options.length < 2) {
          throw new BadRequestException(
            'Checkbox questions must have at least two options',
          );
        }

        const hasEmptyOption = question.options.some(
          (option) => !option.text.trim(),
        );

        if (hasEmptyOption) {
          throw new BadRequestException('Checkbox options cannot be empty');
        }

        const hasCorrectOption = question.options.some(
          (option) => option.isCorrect,
        );

        if (!hasCorrectOption) {
          throw new BadRequestException(
            'Checkbox questions must have at least one correct option',
          );
        }
      }
    }
  }
}
