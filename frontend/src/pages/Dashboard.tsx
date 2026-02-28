import { useState, useEffect } from 'react';
import { Plus, Edit, Wrench, Trash2 } from 'lucide-react';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { EquipmentFormDialog } from '@/components/EquipmentFormDialog';
import { MaintenanceLogDialog } from '@/components/MaintenanceLogDialog';
import type { Equipment } from '@/types';
import { getAllEquipment, deleteEquipment } from '@/services/api';

export function Dashboard() {
    const [equipmentList, setEquipmentList] = useState<Equipment[]>([]);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isMaintenanceOpen, setIsMaintenanceOpen] = useState(false);
    const [selectedEquipment, setSelectedEquipment] = useState<Equipment | null>(null);

    const fetchEquipment = async () => {
        try {
            const data = await getAllEquipment();
            setEquipmentList(data);
        } catch (error) {
            console.error('Failed to fetch equipment:', error);
        }
    };

    useEffect(() => {
        fetchEquipment();
    }, []);

    const handleAddClick = () => {
        setSelectedEquipment(null);
        setIsFormOpen(true);
    };

    const handleEditClick = (equipment: Equipment) => {
        setSelectedEquipment(equipment);
        setIsFormOpen(true);
    };

    const handleMaintenanceClick = (equipment: Equipment) => {
        setSelectedEquipment(equipment);
        setIsMaintenanceOpen(true);
    };

    const handleDeleteClick = async (id: number) => {
        if (window.confirm('Are you sure you want to delete this equipment?')) {
            try {
                await deleteEquipment(id);
                fetchEquipment();
            } catch (error) {
                console.error('Failed to delete equipment:', error);
                alert('Failed to delete equipment. It might have maintenance records attached.');
            }
        }
    };

    const getStatusBadgeVariant = (status: string) => {
        if (status.toUpperCase() === 'ACTIVE') return 'default';
        if (status.toUpperCase() === 'INACTIVE') return 'secondary';
        return 'destructive'; // 'UNDER_MAINTENANCE'
    };

    const formatStatus = (status: string) => {
        return status.split('_').map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join(' ');
    };

    return (
        <div className="container mx-auto py-10 px-4 md:px-8 max-w-7xl">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Equipment Management</h1>
                    <p className="text-muted-foreground mt-1">Manage all laboratory equipment, statuses, and maintenance logs.</p>
                </div>
                <Button onClick={handleAddClick} size="lg" className="shadow-sm">
                    <Plus className="mr-2 h-4 w-4" /> Add Equipment
                </Button>
            </div>

            <Card className="border shadow-sm">
                <CardHeader className="bg-muted/30 border-b">
                    <CardTitle>Equipment Roster</CardTitle>
                    <CardDescription>A complete list of registered equipment and their current statuses.</CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow className="bg-muted/10">
                                <TableHead className="w-[80px]">ID</TableHead>
                                <TableHead>Name</TableHead>
                                <TableHead>Type</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Last Cleaned</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {equipmentList.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={6} className="h-32 text-center text-muted-foreground">
                                        No equipment found. Click "Add Equipment" to get started.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                equipmentList.map((eq) => (
                                    <TableRow key={eq.id} className="group hover:bg-muted/30 transition-colors">
                                        <TableCell className="font-medium text-muted-foreground">#{eq.id}</TableCell>
                                        <TableCell className="font-semibold">{eq.name}</TableCell>
                                        <TableCell>{eq.type?.name}</TableCell>
                                        <TableCell>
                                            <Badge variant={getStatusBadgeVariant(eq.status)} className="font-medium">
                                                {formatStatus(eq.status)}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-muted-foreground">{eq.lastCleanedDate || 'Never'}</TableCell>
                                        <TableCell className="text-right">
                                            <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    className="h-8 w-8 p-0"
                                                    onClick={() => handleMaintenanceClick(eq)}
                                                    title="Maintenance Logs"
                                                >
                                                    <Wrench className="h-4 w-4 text-primary" />
                                                    <span className="sr-only">Maintenance Logs</span>
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    className="h-8 w-8 p-0"
                                                    onClick={() => handleEditClick(eq)}
                                                    title="Edit Equipment"
                                                >
                                                    <Edit className="h-4 w-4" />
                                                    <span className="sr-only">Edit</span>
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    className="h-8 w-8 p-0 hover:text-destructive"
                                                    onClick={() => handleDeleteClick(eq.id)}
                                                    title="Delete Equipment"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                    <span className="sr-only">Delete</span>
                                                </Button>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            <EquipmentFormDialog
                open={isFormOpen}
                onOpenChange={setIsFormOpen}
                equipment={selectedEquipment}
                onSuccess={fetchEquipment}
            />

            <MaintenanceLogDialog
                open={isMaintenanceOpen}
                onOpenChange={setIsMaintenanceOpen}
                equipment={selectedEquipment}
                onSuccess={fetchEquipment}
            />
        </div>
    );
}
