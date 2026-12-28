import { Model } from '../model';

export interface Player extends Model {
    name: string;
    birthdate: Date;
    position: Position;
    team_id: number;
    shirt_number: number;
}

export enum Position {
    Coach,
    Goalkeeper,
    Defender,
    Midfielder,
    Attacker,
}
