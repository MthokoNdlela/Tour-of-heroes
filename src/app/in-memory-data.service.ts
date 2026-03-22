import { Injectable } from '@angular/core';
import { InMemoryDbService } from 'angular-in-memory-web-api';
import { Hero } from './hero';
import  { Villain } from './villain';

@Injectable({
  providedIn: 'root'
})
export class InMemoryDataService  implements InMemoryDbService {
  createDb() {
    const heroes = [
      { id: 11, name: 'Dr Nice', powerLevel: 50 },
      { id: 12, name: 'Narco', powerLevel: 60 },
      { id: 13, name: 'Bombasto', powerLevel: 70 },
      { id: 14, name: 'Celeritas', powerLevel: 80 },
      { id: 15, name: 'Magneta', powerLevel: 90 },
      { id: 16, name: 'RubberMan', powerLevel: 40 },
      { id: 17, name: 'Dynama', powerLevel: 85 },
      { id: 18, name: 'Dr IQ', powerLevel: 95 },
      { id: 19, name: 'Magma', powerLevel: 75 },
      { id: 20, name: 'Tornado', powerLevel: 65 }
    ];

    const villains = [
      { id: 21, name: 'Dr. Evil', superpower: 'Mind Control', powerLevel: 90 },
      { id: 22, name: 'The Joker', superpower: 'Anarchy', powerLevel: 85 },
      { id: 23, name: 'The Riddler', superpower: 'Intelligence', powerLevel: 80 },
      { id: 24, name: 'Lex Luthor', superpower: 'Genius', powerLevel: 95 },
      { id: 25, name: 'Two-Face', superpower: 'Duality', powerLevel: 70 },
      { id: 26, name: 'Bane', superpower: 'Strength', powerLevel: 100 },
      { id: 27, name: 'Poison Ivy', superpower: 'Botany', powerLevel: 75 },
      { id: 28, name: 'Harley Quinn', superpower: 'Agility', powerLevel: 65 },
      { id: 29, name: 'The Penguin', superpower: 'Strategy', powerLevel: 60 }
    ];

    return { heroes, villains };
  }

  genId(list: Hero[] | Villain[]): number {
    return list.length > 0 ? Math.max(...list.map(listItem => listItem.id)) + 1 : 11;
  }
}
