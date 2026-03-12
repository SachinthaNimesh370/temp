import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Package, ArrowRightLeft, Wrench, AlertTriangle, Plus } from 'lucide-react';
import StatsCard from '@/components/common/StatsCard';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import DataTable from '@/components/common/DataTable';
import { useQuery } from '@tanstack/react-query';
import { inventoryApi } from '@/lib/services/inventory.service';
import { maintenanceApi } from '@/lib/services/maintenance.service';
import { useAuth } from '@/contexts/AuthContext';

const LabTODashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { data: inventoryItems = [] } = useQuery({ 
    queryKey: ['inventory'], 
    queryFn: () => inventoryApi.getAll(),
    enabled: !!user
  });
  const { data: maintenanceLogs = [] } = useQuery({ queryKey: ['maintenance'], queryFn: maintenanceApi.getAll });

  const maintenanceNeeded = maintenanceLogs.filter(m => m.status === 'PENDING').length;
  const lowStockAlerts = inventoryItems.filter(i => i.quantity <= (i.threshold || 5)).length;

  const columns = [
    { key: 'name', label: 'Item Name' },
    { key: 'type', label: 'Type', render: (val: string) => <Badge variant="outline">{val}</Badge> },
    { key: 'quantity', label: 'Stock Qty' },
    { 
      key: 'status', 
      label: 'Status', 
      render: (val: string) => (
        <Badge variant={val === 'ACTIVE' ? 'success' : 'destructive'}>
          {val}
        </Badge>
      )
    }
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-serif font-bold">Lab Operations</h1>
          <p className="text-muted-foreground">Computer Engineering Lab 01</p>
        </div>
        <Button className="btn-primary-gradient" onClick={() => navigate('/lab-to/create-request')}>
          <Plus className="w-4 h-4 mr-2" /> Request New Equipment
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatsCard title="Lab Equipment" value={inventoryItems.length} icon={Package} variant="primary" />
        <StatsCard title="Currently Issued" value={12} icon={ArrowRightLeft} variant="warning" />
        <StatsCard title="Maintenance Needed" value={maintenanceNeeded} icon={Wrench} variant="destructive" />
        <StatsCard title="Low Stock Alerts" value={lowStockAlerts} icon={AlertTriangle} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => navigate('/lab-to/issue')}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ArrowRightLeft className="w-5 h-5 text-primary" />
              Issue & Return
            </CardTitle>
            <CardDescription>Manage equipment lending to students/staff</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="secondary" className="w-full">Go to Issue Counter</Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => navigate('/lab-to/maintenance')}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wrench className="w-5 h-5 text-destructive" />
              Maintenance Logs
            </CardTitle>
            <CardDescription>Report repairs and track service status</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="secondary" className="w-full">Log Maintenance</Button>
          </CardContent>
        </Card>
      </div>

      <div className="mt-8">
        <h2 className="text-xl font-bold mb-4">Lab Inventory</h2>
        <Card>
          <CardContent className="pt-6">
            <DataTable 
              data={inventoryItems} 
              columns={columns} 
              searchPlaceholder="Search lab equipment..."
              emptyMessage="No equipment found in this lab."
            />
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );
};
export default LabTODashboard;