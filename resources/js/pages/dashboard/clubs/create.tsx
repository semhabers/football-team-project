import { Head, Form } from "@inertiajs/react";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import InputError from '@/components/input-error';
import { create, store} from "@/routes/clubs";
// import {store} from "App/Http/Controllers/ClubController";

export default function Create(){
    return (
        <>
            <Head title="Clubs formulier" />

            <Form

                disableWhileProcessing
                className="flex flex-col gap-6"
                // {...store.form()}
                action={store()}
            >
{({ processing, errors }) => (
                    <>
                        <div className="grid gap-6">
                            <div className="grid gap-2">
                                <Label htmlFor="name">Clubnaam</Label>
                                <Input
                                    id="name"
                                    type="text"
                                    required
                                    autoFocus
                                    tabIndex={1}
                                    autoComplete="name"
                                    name="name"
                                    placeholder="Clubnaam"
                                />
                                <InputError
                                    message={errors.name}
                                    className="mt-2"
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="name">Adres</Label>
                                <Input
                                    id="address"
                                    type="text"
                                    required
                                    autoFocus
                                    tabIndex={1}
                                    autoComplete="address"
                                    name="address"
                                    placeholder="Adres"
                                />
                                <InputError
                                    message={errors.address}
                                    className="mt-2"
                                />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="name">Sportparknaam</Label>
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
                            </div>

                            <Button
                                type="submit"
                                className="mt-2 w-full"
                                tabIndex={5}
                                data-test="register-user-button"
                            >
                                {processing && <Spinner />}
                                Voeg club toe
                            </Button>
                        </div>

                    </>
                )}
            </Form>
        </>
    );
}

Create.layout = {
    title: "clubs",
    description: "Voeg een club toe",
    href: create()
}
