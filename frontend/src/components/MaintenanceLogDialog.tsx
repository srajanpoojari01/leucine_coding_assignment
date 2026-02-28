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
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import type { Equipment, MaintenanceLog } from '@/types';
import { getMaintenanceLogs, createMaintenanceLog } from '@/services/api';

const formSchema = z.object({
    maintenanceDate: z.date(),
    performedBy: z.string().min(1, 'Performed by is required'),
    notes: z.string().min(1, 'Notes are required'),
});

type FormValues = z.infer<typeof formSchema>;

interface MaintenanceLogDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    equipment: Equipment | null;
    onSuccess: () => void;
}

export function MaintenanceLogDialog({ open, onOpenChange, equipment, onSuccess }: MaintenanceLogDialogProps) {
    const [logs, setLogs] = useState<MaintenanceLog[]>([]);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const form = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            performedBy: '',
            notes: '',
        }
    });

    const fetchLogs = async () => {
        if (equipment) {
            try {
                const data = await getMaintenanceLogs(equipment.id);
                setLogs(data);
            } catch (err) {
                console.error('Failed to fetch maintenance logs', err);
            }
        }
    };

    useEffect(() => {
        if (open && equipment) {
            fetchLogs();
            form.reset({
                maintenanceDate: new Date(),
                performedBy: '',
                notes: '',
            });
            setError(null);
        }
    }, [open, equipment, form]);

    const onSubmit = async (values: FormValues) => {
        if (!equipment) return;
        setIsSubmitting(true);
        setError(null);
        try {
            await createMaintenanceLog({
                equipmentId: equipment.id,
                maintenanceDate: values.maintenanceDate.toISOString().split('T')[0],
                performedBy: values.performedBy,
                notes: values.notes,
            });
            form.reset({
                maintenanceDate: new Date(),
                performedBy: '',
                notes: '',
            });
            await fetchLogs();
            onSuccess(); // To refresh equipment list status to ACTIVE
        } catch (err: any) {
            console.error('Form submission error:', err);
            setError(err.response?.data?.message || 'Failed to save maintenance log.');
        } finally {
            setIsSubmitting(false);
        }
    };

    if (!equipment) return null;

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[550px] max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Maintenance Logs for {equipment.name}</DialogTitle>
                </DialogHeader>

                <div className="space-y-6">
                    <div className="border rounded-md p-4 bg-muted/20">
                        <h3 className="text-sm font-medium mb-4">Add New Log</h3>
                        {error && <div className="text-sm font-medium text-destructive mb-4">{error}</div>}

                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                                <FormField
                                    control={form.control}
                                    name="maintenanceDate"
                                    render={({ field }) => (
                                        <FormItem className="flex flex-col">
                                            <FormLabel>Date</FormLabel>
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
                                                            {field.value ? (
                                                                format(field.value, "PPP")
                                                            ) : (
                                                                <span>Pick a date</span>
                                                            )}
                                                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                                        </Button>
                                                    </FormControl>
                                                </PopoverTrigger>
                                                <PopoverContent className="w-auto p-0 z-[100]" align="start">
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
                                    name="performedBy"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Performed By</FormLabel>
                                            <FormControl>
                                                <Input placeholder="E.g. John Doe" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <FormField
                                    control={form.control}
                                    name="notes"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Notes</FormLabel>
                                            <FormControl>
                                                <Input placeholder="Calibration, cleaning, etc." {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                <Button type="submit" disabled={isSubmitting} className="w-full">
                                    {isSubmitting ? 'Adding...' : 'Add Maintenance Log'}
                                </Button>
                            </form>
                        </Form>
                    </div>

                    <div>
                        <h3 className="text-sm font-medium mb-4">History</h3>
                        {logs.length === 0 ? (
                            <p className="text-sm text-muted-foreground">No maintenance logs found.</p>
                        ) : (
                            <div className="space-y-4">
                                {logs.map((log) => (
                                    <div key={log.id} className="border rounded-md p-3 text-sm">
                                        <div className="flex justify-between items-start mb-1">
                                            <span className="font-semibold text-foreground">{log.maintenanceDate}</span>
                                            <span className="text-muted-foreground bg-muted px-2 py-0.5 rounded-sm text-xs">
                                                {log.performedBy}
                                            </span>
                                        </div>
                                        <p className="text-muted-foreground">{log.notes}</p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
