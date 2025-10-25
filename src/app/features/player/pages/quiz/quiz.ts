import { Component, computed, effect, inject, signal } from '@angular/core';
import { QuizService } from '../../../../core/services/quiz';
import { Question } from '../../../../core/models/question.model';
import { CommonModule } from '@angular/common';
import { PlayerService } from '../../../../core/services/player';
import { QuizManagementService } from '../../../../core/services/quiz-management';
import { Router } from '@angular/router';
import { QuizModel } from '../../../../core/models/quiz.model';
import { Player } from '../../../../core/models/player.model';

@Component({
  selector: 'app-quiz',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './quiz.html',
  styleUrl: './quiz.scss'
})
export class Quiz {
  playerService= inject(PlayerService);
  quizService= inject(QuizService);
  quizManagement= inject(QuizManagementService);
  router= inject(Router);

  quiz = signal<QuizModel | null>(null);
  currentQuizId = signal<number>(0);
  isQuizActive = computed(() =>
    this.currentQuizId() > 0 && this.quizManagement.isQuizActive(this.currentQuizId())
  );
  currentQuestionIndex = signal(0);
  loading = signal(true);
  isStarted = signal(false);

  ngOnInit() {
    const currentPlayer = this.playerService.currentPlayer();
    
    if(!currentPlayer?.quizId) {
      this.router.navigate(['/player/welcome']);
      return;
    }
    
    this.currentQuizId.set(currentPlayer.quizId);
    
    const quiz = this.quizManagement.getQuizById(currentPlayer.quizId);
    if (!quiz || quiz.id === 0) {
      alert(`Quiz not found with ID: ${currentPlayer.quizId}. Please check the quiz ID.`);
      this.router.navigate(['/player/welcome']);
      return;  
    }
    this.quiz.set(quiz);
    this.quizService.questions.set(quiz!.questions);
    this.loading.set(false);
  }

  startQuiz() {
    this.isStarted.set(true);
  }

  currentQuestion = computed(() => {
    return this.quiz()!.questions[this.currentQuestionIndex()];
  })

  selectAnswer(option: string) {
    this.quizService.saveAnswer(this.currentQuestion().id, option);
  }

  nextQuestion() {
    this.currentQuestionIndex.update(i => i + 1);
  }

  prevQuestion() {
    this.currentQuestionIndex.update(i => i - 1);
  }

  submitQuiz() {
    const score = this.quizService.calculateScore();
    alert(`Quiz submitted! Your score is ${score}/${this.quiz()?.questions.length}`);
    this.playerService.updateScore(score);
    this.quizService.resetQuiz();
    this.router.navigate(['/player/leaderboard']);
  }
}
