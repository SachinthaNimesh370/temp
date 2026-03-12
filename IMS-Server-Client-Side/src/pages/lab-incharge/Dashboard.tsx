import React from 'react';
import { motion } from 'framer-motion';
import { Package, Wrench, AlertTriangle, Clock } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import StatsCard from '@/components/common/StatsCard';
import ActivityFeed from '@/components/common/ActivityFeed';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useQuery } from '@tanstack/react-query';
import { inventoryApi } from '@/lib/services/inventory.service';
import { requestApi } from '@/lib/services/request.service';
import { maintenanceApi } from '@/lib/services/maintenance.service';

const LabInchargeDashboard: React.FC = () => {
  const { user } = useAuth();
  const { data: inventoryItems = [] } = useQuery({ 
    queryKey: ['inventory', 'my-department'], 
    queryFn: () => inventoryApi.getMyDepartment(),
    enabled: !!user
  });
  const { data: pendingRequests = [] } = useQuery({ queryKey: ['requests', 'SUBMITTED'], queryFn: () => requestApi.getByStatus('SUBMITTED') });
  const { data: maintenanceLogs = [] } = useQuery({ queryKey: ['maintenance'], queryFn: maintenanceApi.getAll });

  const lowStockAlerts = inventoryItems.filter(i => i.quantity <= i.threshold).length;
  const inMaintenance = maintenanceLogs.filter(m => m.status === 'PENDING' || m.status === 'IN_SERVICE').length;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="text-3xl font-serif font-bold">Lab In-Charge Dashboard</h1>
        <p className="text-muted-foreground">Manage lab equipment and approve requests</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard title="Lab Equipment" value={inventoryItems.filter(i => i.departmentId === user?.departmentId).length} icon={Package} variant="primary" />
        <StatsCard title="Pending Requests" value={pendingRequests.length} icon={Clock} variant="warning" />
        <StatsCard title="In Maintenance" value={inMaintenance} icon={Wrench} variant="destructive" />
        <StatsCard title="Low Stock Alerts" value={lowStockAlerts} icon={AlertTriangle} />
      </div>
      <Card>
        <CardHeader><CardTitle className="font-serif">Recent Activity</CardTitle></CardHeader>
        <CardContent><div className="text-center py-6 text-muted-foreground text-sm">No recent activity</div></CardContent>
      </Card>
    </motion.div>
  );
};

export default LabInchargeDashboard;
