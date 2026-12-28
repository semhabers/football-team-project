import TeamController from '@/actions/App/Http/Controllers/TeamController';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { show } from '@/routes/clubs/teams';
import { Club } from '@/types/interfaces/club';
import { Link, router } from '@inertiajs/react';

export default function Show({ club }: { club: Club }) {
    const details = [
        ['Adres', club.address],
        ['Sportpark', club.ground_name],
    ];

    const openTeam = (teamId: number) => {
        router.visit(show([club.id, teamId]));
    };

    return (
        <div className="grid items-start gap-6 p-4 md:p-6 lg:grid-cols-3">
            <Card className="min-w-0 gap-0 overflow-hidden">
                <CardHeader className="gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <h2 className="text-lg font-semibold">{club.name}</h2>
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
                        Teams: ({club.teams.length})
                    </h2>
                    <div className="flex">
                        <Button>
                            <Link href={TeamController.create(club.id).url}>
                                Team toevoegen
                            </Link>
                        </Button>
                    </div>
                </CardHeader>
                <CardContent>
                    {club.teams.length === 0 ? (
                        <div>geen teams gevonden</div>
                    ) : (
                        <dl className="gap-x-5 gap-y-6 lg:grid-cols-1 xl:grid-cols-2">
                            {club.teams.map((team) => (
                                <div
                                    key={team.id}
                                    className="min-w-0 space-y-1"
                                    onClick={() => openTeam(team.id)}
                                >
                                    <dd className="text-md font-medium break-words tabular-nums">
                                        {club.name} - {team.name}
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
