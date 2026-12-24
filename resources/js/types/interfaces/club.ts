import { Model } from '../model';

export interface Club extends Model {
    name: string;
    address: string;
    ground_name: string;
    teams: any[];
}
