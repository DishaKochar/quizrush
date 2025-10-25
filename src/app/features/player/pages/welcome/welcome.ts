import { CommonModule } from '@angular/common';
import { Component, signal, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PlayerService } from '../../../../core/services/player'; 
import { QuizManagementService } from '../../../../core/services/quiz-management';

@Component({
  selector: 'app-welcome',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './welcome.html',
  styleUrl: './welcome.scss'
})
export class Welcome {
  public router = inject(Router);
  public playerService = inject(PlayerService);
  public quizManagement = inject(QuizManagementService);
  public playerId = '';
  public playerName = '';
  public quizId: number = 0;


  goToQuiz() {
    const quizExists = this.quizManagement.quizExists(this.quizId);
    if(!quizExists) {
      alert("Quiz not found");
      return;
    }
    const addedSuccessfully = this.playerService.registerPlayer(this.playerId, this.playerName, this.quizId);
    if(!addedSuccessfully) {
      alert("Player already exist with this id. Please enter unique ID");
      return;
    }
    this.router.navigate(['/player/quiz']);
  }

}
