import React from 'react';
import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetFooter,
    SheetHeader,
    SheetTitle,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AlertError from '@/components/alert-error';
import { Product } from '@/types/product';

interface ProductUpdateSheetProps {
    isOpen: boolean;
    setIsOpen: (open: boolean) => void;
    product: Product;
    data: { name: string; description: string; price: string };
    setData: (field: string, value: string) => void;
    errors: Record<string, string>;
    processing: boolean;
    onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
}

export function ProductUpdateSheet({
    isOpen,
    setIsOpen,
    product,
    data,
    setData,
    errors,
    processing,
    onSubmit,
}: ProductUpdateSheetProps) {
    return (
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetContent>
                <form action="" onSubmit={onSubmit}>
                    <SheetHeader>
                        <SheetTitle>Update Product: {product.name}</SheetTitle>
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
                                autoFocus={false}
                            />
                        </div>
                        <div className="grid gap-3">
                            <Label htmlFor="description">Description</Label>
                            <Input
                                id="description"
                                value={data.description}
                                onChange={(e) => setData('description', e.target.value)}
                                autoFocus={false}
                                onFocus={(e) => {
                                    setTimeout(() => {
                                        e.target.setSelectionRange(e.target.value.length, e.target.value.length);
                                    }, 0);
                                }}
                            />
                        </div>
                        <div className="grid gap-3">
                            <Label htmlFor="price">Price</Label>
                            <Input
                                id="price"
                                type="number"
                                step="0.01"
                                value={data.price}
                                onChange={(e) => setData('price', e.target.value)}
                                autoFocus={false}
                                onFocus={(e) => {
                                    setTimeout(() => {
                                        e.target.setSelectionRange(e.target.value.length, e.target.value.length);
                                    }, 0);
                                }}
                            />
                        </div>
                    </div>
                    <SheetFooter>
                        <Button type="submit" disabled={processing}>
                            Update Product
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
