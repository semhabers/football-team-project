import { Head, Form } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import InputError from '@/components/input-error';
import { create, store } from '@/routes/teams';
import { Card, CardContent } from '@/components/ui/card';
import { Club } from '@/types/interfaces/club';

export default function Create({ club }: { club: Club }) {
    console.log('club', club);
    return (
        <>
            <Head title="Teams formulier" />

            <div className="px-4 pb-10">
                <Card className="w-full sm:max-w-md">
                    <CardContent>
                        <Form
                            disableWhileProcessing
                            className="flex flex-col gap-6"
                            // {...store.form()}
                            action={store(club)}
                        >
                            {({ processing, errors }) => (
                                <>
                                    <div className="grid gap-6">
                                        <div className="grid gap-2">
                                            <Label htmlFor="name">
                                                Teamnaam
                                            </Label>
                                            <Input
                                                id="name"
                                                type="text"
                                                required
                                                autoFocus
                                                tabIndex={1}
                                                autoComplete="name"
                                                name="name"
                                                placeholder="Teamnaam"
                                            />
                                            <InputError
                                                message={errors.name}
                                                className="mt-2"
                                            />
                                        </div>

                                        <div className="grid gap-2">
                                            <Label htmlFor="name">
                                                Formatie
                                            </Label>
                                            <Input
                                                id="formation"
                                                type="text"
                                                required
                                                autoFocus
                                                tabIndex={1}
                                                autoComplete="formation"
                                                name="formation"
                                                placeholder="Formatie"
                                            />
                                            <InputError
                                                message={errors.formation}
                                                className="mt-2"
                                            />
                                        </div>

                                        {/* <div className="grid gap-2">
                                            <Label htmlFor="name">
                                                Sportparknaam
                                            </Label>
                                            <Input
                                                id="ground"
                                                type="text"
                                                required
                                                autoFocus
                                                tabIndex={1}
                                                autoComplete="ground"
                                                name="ground_name"
                                                placeholder="Sportpark"
                                            />
                                            <InputError
                                                message={errors.ground}
                                                className="mt-2"
                                            />
                                        </div> */}

                                        <Button
                                            type="submit"
                                            className="mt-2 w-full"
                                            tabIndex={5}
                                            data-test="register-user-button"
                                        >
                                            {processing && <Spinner />}
                                            Voeg team toe
                                        </Button>
                                    </div>
                                </>
                            )}
                        </Form>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

Create.layout = {
    title: 'teams',
    description: 'Voeg een team toe',
    href: create,
};
