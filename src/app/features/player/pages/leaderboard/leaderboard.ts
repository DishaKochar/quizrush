import { Component, computed, Input } from '@angular/core';
import { PlayerService } from '../../../../core/services/player';
import { Router } from '@angular/router';
import { Player } from '../../../../core/models/player.model';

@Component({
  selector: 'app-leaderboard',
  standalone: true,
  imports: [],
  templateUrl: './leaderboard.html',
  styleUrl: './leaderboard.scss'
})
export class Leaderboard {
  @Input() showActions: boolean = true; // Show "Take Another Quiz" button by default

  constructor(
    public router: Router,
    public playerService: PlayerService
  ) {}

  // // Add computed sorted players
  // get sortedPlayers() {
  //   return computed(() => 
  //     [...this.playerService.players()].sort((a, b) => b.score - a.score)
  //   );
  // }

  sortedPlayers = computed(() => 
    [...this.playerService.players()].sort((a, b) => b.score - a.score)
  );
}
