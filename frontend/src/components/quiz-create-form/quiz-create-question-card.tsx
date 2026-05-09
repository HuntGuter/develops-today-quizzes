"use client";

import { Plus, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";

import type { QuizCreateFormApi } from "@/hooks/quiz-create-form.hook";
import {
  createEmptyOption,
  MIN_OPTIONS_COUNT,
  normalizeQuestionForType,
  QUESTION_TYPE_OPTIONS,
} from "@/lib/quiz-create-form.helpers";
import { QuizCreateFormFieldErrors } from "./quiz-create-form-field-errors";

type QuizCreateQuestionCardProps = {
  canRemove: boolean;
  form: QuizCreateFormApi;
  questionIndex: number;
  onRemoveQuestion: () => void;
};

export function QuizCreateQuestionCard({
  canRemove,
  form,
  questionIndex,
  onRemoveQuestion,
}: QuizCreateQuestionCardProps) {
  return (
    <form.Field name={`questions[${questionIndex}]`}>
      {(questionField) => {
        const question = questionField.state.value;

        if (!question) {
          return null;
        }

        return (
          <Card>
            <CardHeader className="flex flex-row items-start justify-between gap-4">
              <CardTitle className="text-lg">
                Question {questionIndex + 1}
              </CardTitle>

              <Button
                disabled={!canRemove}
                size="icon"
                type="button"
                variant="ghost"
                onClick={onRemoveQuestion}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </CardHeader>

            <CardContent className="space-y-5">
              <div className="space-y-2">
                <Label>Question type</Label>

                <form.Field name={`questions[${questionIndex}].type`}>
                  {(typeField) => (
                    <>
                      <Select
                        value={typeField.state.value}
                        onValueChange={(value) =>
                          form.setFieldValue(
                            `questions[${questionIndex}]`,
                            normalizeQuestionForType(
                              question,
                              value as (typeof question)["type"],
                            ),
                          )
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select question type" />
                        </SelectTrigger>

                        <SelectContent>
                          {QUESTION_TYPE_OPTIONS.map((option) => (
                            <SelectItem key={option.value} value={option.value}>
                              {option.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>

                      <QuizCreateFormFieldErrors field={typeField} />
                    </>
                  )}
                </form.Field>
              </div>

              <div className="space-y-2">
                <Label>Question text</Label>

                <form.Field name={`questions[${questionIndex}].text`}>
                  {(textField) => (
                    <>
                      <Textarea
                        placeholder="Enter question text"
                        value={textField.state.value}
                        onBlur={textField.handleBlur}
                        onChange={(event) =>
                          textField.handleChange(event.target.value)
                        }
                      />

                      <QuizCreateFormFieldErrors field={textField} />
                    </>
                  )}
                </form.Field>
              </div>

              <Separator />

              {question.type === "BOOLEAN" && (
                <div className="space-y-3">
                  <Label>Correct answer</Label>

                  <form.Field
                    name={`questions[${questionIndex}].correctBooleanAnswer`}
                  >
                    {(booleanField) => (
                      <>
                        <RadioGroup
                          value={String(booleanField.state.value)}
                          onValueChange={(value) =>
                            booleanField.handleChange(value === "true")
                          }
                        >
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem
                              id={`${question.clientId}-true`}
                              value="true"
                            />
                            <Label htmlFor={`${question.clientId}-true`}>
                              True
                            </Label>
                          </div>

                          <div className="flex items-center space-x-2">
                            <RadioGroupItem
                              id={`${question.clientId}-false`}
                              value="false"
                            />
                            <Label htmlFor={`${question.clientId}-false`}>
                              False
                            </Label>
                          </div>
                        </RadioGroup>

                        <QuizCreateFormFieldErrors field={booleanField} />
                      </>
                    )}
                  </form.Field>
                </div>
              )}

              {question.type === "INPUT" && (
                <div className="space-y-2">
                  <Label>Correct answer</Label>

                  <form.Field
                    name={`questions[${questionIndex}].correctTextAnswer`}
                  >
                    {(answerField) => (
                      <>
                        <Input
                          placeholder="Example: const"
                          value={answerField.state.value}
                          onBlur={answerField.handleBlur}
                          onChange={(event) =>
                            answerField.handleChange(event.target.value)
                          }
                        />

                        <QuizCreateFormFieldErrors field={answerField} />
                      </>
                    )}
                  </form.Field>
                </div>
              )}

              {question.type === "CHECKBOX" && (
                <form.Field
                  mode="array"
                  name={`questions[${questionIndex}].options`}
                >
                  {(optionsField) => (
                    <div className="space-y-4">
                      <div className="space-y-1">
                        <Label>Options</Label>
                        <p className="text-sm text-muted-foreground">
                          Add options and mark at least one of them as correct.
                        </p>
                      </div>

                      <QuizCreateFormFieldErrors field={optionsField} />

                      <div className="space-y-3">
                        {optionsField.state.value.map((option, optionIndex) => (
                          <div
                            key={option.clientId}
                            className="grid gap-3 rounded-lg border p-3 sm:grid-cols-[1fr_auto_auto]"
                          >
                            <form.Field
                              name={`questions[${questionIndex}].options[${optionIndex}].text`}
                            >
                              {(optionTextField) => (
                                <div className="space-y-2">
                                  <Input
                                    placeholder={`Option ${optionIndex + 1}`}
                                    value={optionTextField.state.value}
                                    onBlur={optionTextField.handleBlur}
                                    onChange={(event) =>
                                      optionTextField.handleChange(
                                        event.target.value,
                                      )
                                    }
                                  />

                                  <QuizCreateFormFieldErrors
                                    field={optionTextField}
                                  />
                                </div>
                              )}
                            </form.Field>

                            <form.Field
                              name={`questions[${questionIndex}].options[${optionIndex}].isCorrect`}
                            >
                              {(optionCorrectField) => (
                                <div className="flex items-center gap-2">
                                  <Checkbox
                                    checked={optionCorrectField.state.value}
                                    onCheckedChange={(checked) =>
                                      optionCorrectField.handleChange(
                                        checked === true,
                                      )
                                    }
                                  />
                                  <span className="text-sm">Correct</span>
                                </div>
                              )}
                            </form.Field>

                            <Button
                              disabled={
                                optionsField.state.value.length <=
                                MIN_OPTIONS_COUNT
                              }
                              size="icon"
                              type="button"
                              variant="ghost"
                              onClick={() =>
                                optionsField.removeValue(optionIndex)
                              }
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        ))}
                      </div>

                      <Button
                        type="button"
                        variant="outline"
                        onClick={() =>
                          optionsField.pushValue(createEmptyOption())
                        }
                      >
                        <Plus className="mr-2 h-4 w-4" />
                        Add option
                      </Button>
                    </div>
                  )}
                </form.Field>
              )}
            </CardContent>
          </Card>
        );
      }}
    </form.Field>
  );
}
