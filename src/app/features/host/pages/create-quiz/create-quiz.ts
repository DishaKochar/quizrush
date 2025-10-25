import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { QuizManagementService } from '../../../../core/services/quiz-management';
import { Leaderboard } from '../../../player/pages/leaderboard/leaderboard';

@Component({
  selector: 'app-create-quiz',
  imports: [FormsModule, CommonModule, Leaderboard],
  templateUrl: './create-quiz.html',
  styleUrl: './create-quiz.scss'
})
export class CreateQuiz {
  public quizManagement = inject(QuizManagementService);
  createQuiz() {
    const quizId = this.quizManagement.createQuiz();
    alert(`Quiz created successfully with ID: ${quizId}`);
  }

  activateQuiz(quizId: number) {
    const quizActivated = this.quizManagement.activateQuiz(quizId);
    if(!quizActivated) {
      alert(`Quiz not found with ID: ${quizId}. Please enter a valid quiz ID`);
      return;
    }
    alert(`Quiz activated successfully with ID: ${quizId}`);
  }
}
