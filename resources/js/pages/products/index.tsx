import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { useFlashToast } from '@/hooks/use-flash-toast';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Product } from '@/types/product';
import { Head, useForm } from '@inertiajs/react';
import React from 'react';
import { ProductSheet } from './product-sheet';
import { ProductUpdateSheet } from './product-update-sheet';
import { Button } from '@/components/ui/button';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Products',
        href: '/products',
    },
];

export default function Products({ products }: { products: Product[] }) {
    const [isSheetOpen, setIsSheetOpen] = React.useState(false);
    const [isUpdateSheetOpen, setIsUpdateSheetOpen] = React.useState(false);
    const [selectedProduct, setSelectedProduct] = React.useState<Product | null>(null);
    
    const {
        data,
        setData,
        post,
        processing,
        errors,
        delete: destroy,
    } = useForm({
        name: '',
        description: '',
        price: '',
    });

    const {
        data: updateData,
        setData: setUpdateData,
        put,
        processing: updateProcessing,
        errors: updateErrors,
        reset,
    } = useForm({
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

    function deleteProduct(id: number) {
        destroy(`/products/${id}`);
    }

    function openUpdateSheet(product: Product) {
        setSelectedProduct(product);
        setUpdateData({
            name: product.name,
            description: product.description || '',
            price: product.price.toString(),
        });
        setIsUpdateSheetOpen(true);
    }

    function submitUpdate(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (!selectedProduct) return;
        
        put(`/products/${selectedProduct.id}`, {
            onSuccess: () => {
                setIsUpdateSheetOpen(false);
                setSelectedProduct(null);
                reset();
            },
        });
    }
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Products" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <ProductSheet
                    isOpen={isSheetOpen}
                    setIsOpen={setIsSheetOpen}
                    data={data}
                    setData={setData}
                    errors={errors}
                    processing={processing}
                    onSubmit={submit}
                />
                {selectedProduct && (
                    <ProductUpdateSheet
                        isOpen={isUpdateSheetOpen}
                        setIsOpen={setIsUpdateSheetOpen}
                        product={selectedProduct}
                        data={updateData}
                        setData={setUpdateData}
                        errors={updateErrors}
                        processing={updateProcessing}
                        onSubmit={submitUpdate}
                    />
                )}
                <div className="rounded-xl bg-muted/50 p-4">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[100px]">ID</TableHead>
                                <TableHead>Name</TableHead>
                                <TableHead>Description</TableHead>
                                <TableHead>Price</TableHead>
                                <TableHead className="text-right">
                                    Actions
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {products.map((product) => (
                                <TableRow key={product.id}>
                                    <TableCell>{product.id}</TableCell>
                                    <TableCell>{product.name}</TableCell>
                                    <TableCell>{product.description}</TableCell>
                                    <TableCell>{product.price}</TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex justify-end gap-2">
                                            <Button 
                                                variant="outline" 
                                                onClick={() => openUpdateSheet(product)}
                                            >
                                                Edit
                                            </Button>
                                            <AlertDialog>
                                                <AlertDialogTrigger asChild>
                                                    <Button variant="destructive">
                                                        Delete
                                                    </Button>
                                                </AlertDialogTrigger>
                                            <AlertDialogContent>
                                                <AlertDialogHeader>
                                                    <AlertDialogTitle>
                                                        You want to delete product {product.name} ?
                                                    </AlertDialogTitle>
                                                    <AlertDialogDescription>
                                                        This action cannot be
                                                        undone. This will
                                                        permanently delete your
                                                        account and remove your
                                                        data from our servers.
                                                    </AlertDialogDescription>
                                                </AlertDialogHeader>
                                                <AlertDialogFooter>
                                                    <AlertDialogCancel>
                                                        Cancel
                                                    </AlertDialogCancel>
                                                    <AlertDialogAction onClick={() => deleteProduct(product.id)}>
                                                        Delete
                                                    </AlertDialogAction>
                                                </AlertDialogFooter>
                                            </AlertDialogContent>
                                        </AlertDialog>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </div>
        </AppLayout>
    );
}
