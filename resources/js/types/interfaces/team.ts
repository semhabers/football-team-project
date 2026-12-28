import { Model } from '../model';
import { Club } from './club';
import { Player } from './player';

export interface Team extends Model {
    name: string;
    formation: string;
    club: Club;
    players: Player[];
}
