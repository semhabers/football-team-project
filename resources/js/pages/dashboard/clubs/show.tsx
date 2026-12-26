import { Club } from "@/types/interfaces/club";

export default function Show({
    club,
}: {
    club: Club;
}) {
    return (
        <div>club: {club.name}</div>
    );
}
