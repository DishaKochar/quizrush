import { inject, Injectable, signal } from '@angular/core';
import { Player } from '../models/player.model';
import { Question } from '../models/question.model';
import { Observable, of, delay } from 'rxjs';
import { QuizManagementService } from './quiz-management';

@Injectable({
  providedIn: 'root'
})
export class QuizService {
  // New quiz signals
  questions = signal<Question[]>([]);
  // currentQuestionIndex = signal(0);
  selectedAnswers = signal<{ [key: number]: string }>({}); // { questionId: selectedOption }
  score = signal(0);

  public quizManagement = inject(QuizManagementService);

  saveAnswer(questionId: number, selectedOption: string) {
    this.selectedAnswers.update(ans => ({...ans, [questionId]: selectedOption}));
  }

  calculateScore() {
    let total=0;
    this.questions().forEach(ques => {
      if (this.selectedAnswers()[ques.id] == ques.answer) total++;
    });
    this.score.set(total);
    return total;
  }

  resetQuiz() {
    this.questions.set([]);
    this.selectedAnswers.set({});
    // this.currentQuestionIndex.set(0);
    this.score.set(0);
  }

}
