import { Injectable, signal } from '@angular/core';
import { Player } from '../models/player.model';

@Injectable({
  providedIn: 'root'
})
export class PlayerService {
  private _loadedPlayers = this.loadPlayers(); // Load once
  players = signal<Player[]>(this._loadedPlayers);
  currentPlayer = signal<Player | null>(this._loadedPlayers[0] || null);

  constructor() {
    // Listen for localStorage changes from other tabs
    window.addEventListener('storage', (event) => {
      if (event.key === 'players') {
        console.log('Player data changed in another tab, syncing...');
        this.syncFromStorage();
      }
    });
  }

  private syncFromStorage() {
    this.players.set(this.loadPlayers());
  }

  private loadPlayers(): Player[] {
    return JSON.parse(localStorage.getItem('players') || '[]');
  }

  private savePlayers() {
    localStorage.setItem('players',JSON.stringify(this.players()));
  }

  registerPlayer(playerId: string, playerName: string, quizId: number) {
    const ifExist = this.players().find(p=> p.playerId === playerId);
    if(ifExist) return false;

    const newPlayer: Player = { playerId, playerName, quizId, score:0 };
    this.currentPlayer.set(newPlayer);
    this.players.update(players => [...players, newPlayer]);
    this.savePlayers();
    return true;
  }

  updateScore(score: number) {
    const currPlayer = this.currentPlayer();
    if(!currPlayer) return;

    this.players.update(players => 
      players.map(p =>
        p.playerId === currPlayer.playerId ? {...p, score} : p
      )
    );

    this.savePlayers();
  }


}
