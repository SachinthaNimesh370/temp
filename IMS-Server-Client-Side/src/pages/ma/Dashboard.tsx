import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, PackagePlus, FileText, TrendingUp } from 'lucide-react';
import StatsCard from '@/components/common/StatsCard';
import ActivityFeed from '@/components/common/ActivityFeed';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useQuery } from '@tanstack/react-query';
import { requestApi } from '@/lib/services/request.service';

const MADashboard: React.FC = () => {
  const { data: approvedRequests = [] } = useQuery({ queryKey: ['requests', 'HOD_APPROVED'], queryFn: () => requestApi.getByStatus('HOD_APPROVED') });
  const { data: purchasedRequests = [] } = useQuery({ queryKey: ['requests', 'PURCHASED'], queryFn: () => requestApi.getByStatus('PURCHASED') });
  
  const pendingPurchases = approvedRequests.length;
  const itemsToReceive = purchasedRequests.length; // Approximating items to receive based on purchased requests

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h1 className="text-3xl font-serif font-bold">Management Assistant Dashboard</h1>
        <p className="text-muted-foreground">Handle purchases and stock management</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard title="Approved Requests" value={pendingPurchases} icon={FileText} variant="success" />
        <StatsCard title="Pending Purchases" value={pendingPurchases} icon={ShoppingCart} variant="warning" />
        <StatsCard title="Items to Receive" value={itemsToReceive} icon={PackagePlus} variant="primary" />
        <StatsCard title="This Month Spend" value="Rs. 850K" icon={TrendingUp} />
      </div>
      <Card>
        <CardHeader><CardTitle className="font-serif">Recent Activity</CardTitle></CardHeader>
        <CardContent><div className="text-center py-6 text-muted-foreground text-sm">No recent activity</div></CardContent>
      </Card>
    </motion.div>
  );
};

export default MADashboard;
