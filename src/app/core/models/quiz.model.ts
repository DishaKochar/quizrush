import { WritableSignal } from "@angular/core";
import { Question } from "./question.model";

export interface QuizModel {
    id: number;
    // name: string;
    questions: Question[];
    isActive: boolean;
}