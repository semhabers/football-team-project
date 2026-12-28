import PlayerController from '@/actions/App/Http/Controllers/PlayerController';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Team } from '@/types/interfaces/team';
import { Link } from '@inertiajs/react';

export default function Show({ team }: { team: Team }) {
    const details = [
        ['Naam', team.name],
        ['Formatie', team.formation],
    ];

    return (
        <div className="grid items-start gap-6 p-4 md:p-6 lg:grid-cols-3">
            <Card className="min-w-0 gap-0 overflow-hidden">
                <CardHeader className="gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <h2 className="text-lg font-semibold">{team.name}</h2>
                </CardHeader>
                <CardContent className="border-t pt-6">
                    <dl className="grid grid-cols-2 gap-x-5 gap-y-6 lg:grid-cols-1 xl:grid-cols-2">
                        {details.map(([label, value]) => (
                            <div key={label} className="min-w-0 space-y-1">
                                <dt className="text-xs text-muted-foreground">
                                    {label}
                                </dt>
                                <dd className="text-sm font-medium break-words tabular-nums">
                                    {value}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </CardContent>
            </Card>
            <Card className="min-w-0 lg:col-span-2">
                <CardHeader className="gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <h2 className="text-lg font-semibold">
                        Teams: ({team.players.length})
                    </h2>
                    <div className="flex">
                        <Button>
                            <Link href={PlayerController.create([team.club.id, team.id]).url}>
                                Team toevoegen
                            </Link>
                        </Button>
                    </div>
                </CardHeader>
                <CardContent>
                    {team.players.length === 0 ? (
                        <div>geen spelers gevonden</div>
                    ) : (
                        <dl className="gap-x-5 gap-y-6 lg:grid-cols-1 xl:grid-cols-2">
                            {team.players.map((player) => (
                                <div
                                    key={player.id}
                                    className="min-w-0 space-y-1"
                                >
                                    <dd className="text-md font-medium break-words tabular-nums">
                                        {player.name} - {player.name}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
