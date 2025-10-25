import { Injectable, signal, computed } from '@angular/core';
import { QuizModel } from '../models/quiz.model';
import { QUESTIONS } from '../data/questions';

@Injectable({
  providedIn: 'root'
})
export class QuizManagementService {

  private _quizzes = signal<QuizModel[]>(this.loadQuizzes());
  private _activeQuizIds = signal<Set<number>>(this.loadActiveIds());

  // Public computed for accessing quizzes
  quizzes = computed(() => this._quizzes());

  constructor() {
    // Listen for localStorage changes from other tabs
    window.addEventListener('storage', (event) => {
      if (event.key === 'quizzes' || event.key === 'activeIds') {
        console.log('Quiz data changed in another tab, syncing...');
        this.syncFromStorage();
      }
    });
  }

  private loadQuizzes(): QuizModel[] {
    try {
      return JSON.parse(localStorage.getItem('quizzes') || '[]');
    } catch {
      return [];
    }
  }

  private loadActiveIds(): Set<number> {
    try {
      const ids = JSON.parse(localStorage.getItem('activeIds') || '[]');
      return new Set(ids);
    } catch {
      return new Set();
    }
  }

  private syncFromStorage() {
    this._activeQuizIds.set(this.loadActiveIds());
    this._quizzes.set(this.loadQuizzes());
  }

  private save() {
    localStorage.setItem('quizzes', JSON.stringify(this._quizzes()));
    localStorage.setItem('activeIds', JSON.stringify([...this._activeQuizIds()]));
  }

  createQuiz() {
    const quizId = this._quizzes().length + 1 || 1;
    const quiz: QuizModel = {
      id: quizId,
      questions: QUESTIONS,
      isActive: false
    };
    this._quizzes.update(quizzes => [...quizzes, quiz]);
    this.save();
    return quizId;
  }

  activateQuiz(quizId: number) {
    if(!this.quizExists(quizId)) return false;
    // this._activeQuizIds.update(ids => ids.add(quizId));
    this._activeQuizIds.update(ids => new Set([...ids, quizId]));
    this.save();
    return true;
  }

  quizExists(quizId: number): boolean {
    return this._quizzes().some(q => q.id == quizId);
  }

  isQuizActive(quizId: number) {
    return this._activeQuizIds().has(quizId);
  }

  getQuizById(quizId: number): QuizModel | null {
    const quiz = this._quizzes().find(quiz => quiz.id == quizId) || null;
    return quiz;
  }
}
