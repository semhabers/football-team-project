import ClubController from '@/actions/App/Http/Controllers/ClubController';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { index, show } from '@/routes/clubs';
import { Club } from '@/types/interfaces/club';
import { InfiniteScroll, Link, router } from '@inertiajs/react';

export default function Index({ clubs }: { clubs: { data: Club[] } }) {
    const openClubPage = (id: number): void => {
        router.visit(show(id));
    };

    return (
        <>
            <div className="px-4 pt-10 pb-4">
                <h1 className="text-4xl font-semibold text-foreground">
                    Clubs
                </h1>
                <div className="mt-3 h-0.5 w-12 rounded-full bg-primary" />
            </div>
            <div className="px-4 pb-10">
                <div className="pr-5 pl-5">
                    <div className="flex border-b border-sidebar-border/70 px-4 py-4 dark:border-sidebar-border">
                        <Button>
                            <Link href={ClubController.create().url}>
                                nieuwe club
                            </Link>
                        </Button>
                    </div>
                    {clubs.data.length === 0 ? (
                        <p className="mt-6 rounded-lg border p-6">
                            Geen clubs beschikbaar
                        </p>
                    ) : (
                        <InfiniteScroll
                            data="clubs"
                            loading={
                                <p className="py-6 text-center text-sm text-muted-foreground">
                                    Laden...
                                </p>
                            }
                            className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4"
                        >
                            {clubs.data.map((club: Club) => (
                                <div
                                    className="flex flex-col items-start justify-between rounded-lg border bg-card p-5 text-left transition-colors hover:border-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                                    onClick={() => openClubPage(club.id)}
                                    key={club.id}
                                >
                                    <span className="mt-4">
                                        <span className="block font-semibold">
                                            {club.name}
                                        </span>
                                        <span className="text-sm text-muted-foreground capitalize">
                                            {club.teams.length} teams
                                        </span>
                                    </span>
                                </div>
                            ))}
                        </InfiniteScroll>
                    )}
                </div>
            </div>
        </>
    );
}

Index.layout = {
    title: 'clubs',
    description: 'Voeg een club toe',
    href: index(),
};
