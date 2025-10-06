import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetFooter,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/sheet';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, useForm } from '@inertiajs/react';
import { AlertCircleIcon } from 'lucide-react';
import React from 'react';
import { useFlashToast } from '@/hooks/use-flash-toast';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Products',
        href: '/products',
    },
];

export default function Products() {
    const [isSheetOpen, setIsSheetOpen] = React.useState(false);
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        description: '',
        price: '',
    });
    useFlashToast();

    function submit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        post('/products', {
            onSuccess: () => {
                setIsSheetOpen(false);
                setData({
                    name: '',
                    description: '',
                    price: '',
                });
            },
        });
    }
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Products" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
                    <SheetTrigger asChild>
                        <Button className="w-28">Create Product</Button>
                    </SheetTrigger>
                    <SheetContent>
                        <form action="" onSubmit={submit}>
                            <SheetHeader>
                                <SheetTitle>Create Product</SheetTitle>
                                {Object.keys(errors).length > 0 && (
                                    <Alert variant="destructive">
                                        <AlertCircleIcon />
                                        <AlertTitle>
                                            Validation Error
                                        </AlertTitle>
                                        <AlertDescription>
                                            {Object.entries(errors).map(
                                                ([key, value]) => (
                                                    <ul
                                                        className="list-inside list-disc"
                                                        key={key}
                                                    >
                                                        <li>{value}</li>
                                                    </ul>
                                                ),
                                            )}
                                        </AlertDescription>
                                    </Alert>
                                )}
                            </SheetHeader>
                            <div className="grid flex-1 auto-rows-min gap-6 px-4">
                                <div className="grid gap-3">
                                    <Label htmlFor="name">Name</Label>
                                    <Input
                                        id="name"
                                        value={data.name}
                                        onChange={(e) =>
                                            setData('name', e.target.value)
                                        }
                                    />
                                </div>
                                <div className="grid gap-3">
                                    <Label htmlFor="description">
                                        Description
                                    </Label>
                                    <Input
                                        id="description"
                                        value={data.description}
                                        onChange={(e) =>
                                            setData(
                                                'description',
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                                <div className="grid gap-3">
                                    <Label htmlFor="price">Price</Label>
                                    <Input
                                        id="price"
                                        value={data.price}
                                        onChange={(e) =>
                                            setData('price', e.target.value)
                                        }
                                    />
                                </div>
                            </div>
                            <SheetFooter>
                                <Button type="submit" disabled={processing}>
                                    Create Product
                                </Button>
                                <SheetClose asChild>
                                    <Button variant="outline">Close</Button>
                                </SheetClose>
                            </SheetFooter>
                        </form>
                    </SheetContent>
                </Sheet>
            </div>
        </AppLayout>
    );
}
