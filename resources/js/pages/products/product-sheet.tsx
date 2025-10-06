import React from 'react';
import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetFooter,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AlertError from '@/components/alert-error';

interface ProductSheetProps {
    isOpen: boolean;
    setIsOpen: (open: boolean) => void;
    data: { name: string; description: string; price: string };
    setData: (field: string, value: string) => void;
    errors: Record<string, string>;
    processing: boolean;
    onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
}

export function ProductSheet({
    isOpen,
    setIsOpen,
    data,
    setData,
    errors,
    processing,
    onSubmit,
}: ProductSheetProps) {
    return (
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
                <Button className="w-28">Create Product</Button>
            </SheetTrigger>
            <SheetContent>
                <form action="" onSubmit={onSubmit}>
                    <SheetHeader>
                        <SheetTitle>Create Product</SheetTitle>
                        {Object.keys(errors).length > 0 && (
                            <AlertError errors={Object.values(errors)} />
                        )}
                    </SheetHeader>
                    <div className="grid flex-1 auto-rows-min gap-6 px-4">
                        <div className="grid gap-3">
                            <Label htmlFor="name">Name</Label>
                            <Input
                                id="name"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                            />
                        </div>
                        <div className="grid gap-3">
                            <Label htmlFor="description">Description</Label>
                            <Input
                                id="description"
                                value={data.description}
                                onChange={(e) => setData('description', e.target.value)}
                            />
                        </div>
                        <div className="grid gap-3">
                            <Label htmlFor="price">Price</Label>
                            <Input
                                id="price"
                                value={data.price}
                                onChange={(e) => setData('price', e.target.value)}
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
    );
}
