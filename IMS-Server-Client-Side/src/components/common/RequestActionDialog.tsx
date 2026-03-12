import React, { useState } from 'react';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { InventoryRequest } from '@/lib/types';
import { CheckCircle2, XCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface RequestActionDialogProps {
  isOpen: boolean;
  onClose: () => void;
  request: InventoryRequest | null;
  userRole: string; // 'HOD' | 'LAB_IN_CHARGE'
  onAction: (id: number, action: 'approve' | 'reject', remarks: string) => void;
}

const RequestActionDialog: React.FC<RequestActionDialogProps> = ({
  isOpen, onClose, request, userRole, onAction
}) => {
  const [remarks, setRemarks] = useState('');
  const { toast } = useToast();

  if (!request) return null;

  const handleAction = (action: 'approve' | 'reject') => {
    if (action === 'reject' && !remarks.trim()) {
      toast({
        title: "Remarks Required",
        description: "Please provide a reason for rejection.",
        variant: "destructive"
      });
      return;
    }
    onAction(request.id, action, remarks);
    setRemarks('');
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Review Request: REQ-{request.id.toString().padStart(4, '0')}</DialogTitle>
          <DialogDescription>
            Requested by UID: {request.requestedById} for Dept: {request.departmentId}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="bg-muted p-3 rounded-lg text-sm space-y-2">
             <div className="flex justify-between">
                <span className="text-muted-foreground">Type:</span>
                <Badge variant="outline">{request.itemType}</Badge>
             </div>
             <div className="flex justify-between">
                <span className="text-muted-foreground">Item:</span>
                <span className="font-semibold">{request.quantity}x {request.itemName}</span>
             </div>
             <div>
                <span className="text-muted-foreground block mb-1">Purpose/Justification:</span>
                <p className="italic">{request.purpose || 'No purpose provided'}</p>
             </div>
             {request.specifications && (
               <div>
                  <span className="text-muted-foreground block mb-1">Specifications:</span>
                  <p className="italic">{request.specifications}</p>
               </div>
             )}
          </div>

          <div className="space-y-2">
            <Label>
              {userRole === 'LAB_IN_CHARGE' ? 'Technical Remarks' : 'Approval Remarks'}
            </Label>
            <Textarea
              placeholder="Add your comments here..."
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
            />
          </div>
        </div>

        <DialogFooter className="flex gap-2 sm:justify-between">
          <Button variant="outline" className="text-destructive hover:bg-destructive/10" onClick={() => handleAction('reject')}>
            <XCircle className="w-4 h-4 mr-2" />
            Reject
          </Button>
          <Button className="btn-primary-gradient" onClick={() => handleAction('approve')}>
            <CheckCircle2 className="w-4 h-4 mr-2" />
            Approve & Forward
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default RequestActionDialog;