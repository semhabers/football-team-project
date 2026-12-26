import { Model } from "../model";
import { Club } from "./club";

export interface Team extends Model {
    name: string;
    formation: string;
    club: Club;
}
