import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { format } from 'date-fns';
import { CalendarIcon } from 'lucide-react';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import type { Equipment, EquipmentType } from '@/types';
import { getEquipmentTypes, createEquipment, updateEquipment } from '@/services/api';

const formSchema = z.object({
    name: z.string().min(1, 'Name is required'),
    typeId: z.number().min(1, 'Type is required'),
    status: z.enum(['ACTIVE', 'INACTIVE', 'UNDER_MAINTENANCE']),
    lastCleanedDate: z.date(),
});

type FormValues = z.infer<typeof formSchema>;

interface EquipmentFormDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    equipment?: Equipment | null;
    onSuccess: () => void;
}

export function EquipmentFormDialog({ open, onOpenChange, equipment, onSuccess }: EquipmentFormDialogProps) {
    const [types, setTypes] = useState<EquipmentType[]>([]);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const form = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: '',
            typeId: 0,
            status: 'ACTIVE',
            lastCleanedDate: new Date(),
        }
    });

    useEffect(() => {
        const fetchTypes = async () => {
            try {
                const data = await getEquipmentTypes();
                setTypes(data);
            } catch (error) {
                console.error('Failed to fetch equipment types', error);
            }
        };
        if (open) {
            fetchTypes();

            if (equipment) {
                form.reset({
                    name: equipment.name,
                    typeId: equipment.typeId || (equipment.type ? equipment.type.id : 0),
                    status: (equipment.status as any).toUpperCase().replace(' ', '_'),
                    lastCleanedDate: equipment.lastCleanedDate ? new Date(equipment.lastCleanedDate) : new Date(),
                });
            } else {
                form.reset({
                    name: '',
                    typeId: 0,
                    status: 'ACTIVE',
                    lastCleanedDate: new Date(),
                });
            }
            setError(null);
        }
    }, [open, equipment, form]);

    const onSubmit = async (values: FormValues) => {
        setIsSubmitting(true);
        setError(null);
        try {
            const formattedValues = {
                ...values,
                lastCleanedDate: values.lastCleanedDate.toISOString().split('T')[0],
            };
            if (equipment) {
                await updateEquipment(equipment.id, formattedValues as any);
            } else {
                await createEquipment(formattedValues as any);
            }
            onSuccess();
            onOpenChange(false);
        } catch (err: any) {
            console.error('Form submission error:', err);
            // Usually backend throws specific error message like 'Cannot activate equipment not cleaned in 30 days'
            setError(err.response?.data?.message || 'Failed to save equipment. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>{equipment ? 'Edit Equipment' : 'Add New Equipment'}</DialogTitle>
                </DialogHeader>

                {error && <div className="text-sm font-medium text-destructive">{error}</div>}

                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Name</FormLabel>
                                    <FormControl>
                                        <Input placeholder="E.g. Centrifuge Alpha" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="typeId"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Equipment Type</FormLabel>
                                    <Select
                                        onValueChange={(value) => field.onChange(parseInt(value))}
                                        value={field.value ? field.value.toString() : ''}
                                    >
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select a type" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent className="z-[100]">
                                            {types.map((type) => (
                                                <SelectItem key={type.id} value={type.id.toString()}>
                                                    {type.name}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="lastCleanedDate"
                            render={({ field }) => (
                                <FormItem className="flex flex-col">
                                    <FormLabel>Last Cleaned Date</FormLabel>
                                    <Popover>
                                        <PopoverTrigger asChild>
                                            <FormControl>
                                                <Button
                                                    variant={"outline"}
                                                    className={cn(
                                                        "w-full pl-3 text-left font-normal",
                                                        !field.value && "text-muted-foreground"
                                                    )}
                                                >
                                                    {field.value instanceof Date && !isNaN(field.value.getTime()) ? (
                                                        format(field.value, "PPP")
                                                    ) : (
                                                        <span>Pick a date</span>
                                                    )}
                                                    <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                                </Button>
                                            </FormControl>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-auto p-0 z-[110]" align="start">
                                            <Calendar
                                                mode="single"
                                                selected={field.value}
                                                onSelect={field.onChange}
                                                disabled={(date) =>
                                                    date > new Date() || date < new Date("1900-01-01")
                                                }
                                                initialFocus
                                            />
                                        </PopoverContent>
                                    </Popover>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="status"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Status</FormLabel>
                                    <Select onValueChange={field.onChange} value={field.value}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select status" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent className="z-[110]">
                                            <SelectItem value="ACTIVE">Active</SelectItem>
                                            <SelectItem value="INACTIVE">Inactive</SelectItem>
                                            <SelectItem value="UNDER_MAINTENANCE">Under Maintenance</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <div className="flex justify-end pt-4">
                            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} className="mr-2">
                                Cancel
                            </Button>
                            <Button type="submit" disabled={isSubmitting}>
                                {isSubmitting ? 'Saving...' : 'Save Equipment'}
                            </Button>
                        </div>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}
