import api from '@/lib/api';
import { InventoryRequest, StandardResponse, RequestStatus } from '@/lib/types';

export const requestApi = {
  // Common
  getAll: async (): Promise<InventoryRequest[]> => {
    const response = await api.get<StandardResponse<InventoryRequest[]>>('/request/all');
    return response.data.data;
  },

  getByStatus: async (status: RequestStatus): Promise<InventoryRequest[]> => {
    const response = await api.get<StandardResponse<InventoryRequest[]>>(`/request/status/${status}`);
    return response.data.data;
  },

  getByDepartment: async (deptId: number): Promise<InventoryRequest[]> => {
    const response = await api.get<StandardResponse<InventoryRequest[]>>(`/request/department/${deptId}`);
    return response.data.data;
  },

  getByRequester: async (userId: number): Promise<InventoryRequest[]> => {
    const response = await api.get<StandardResponse<InventoryRequest[]>>(`/request/requester/${userId}`);
    return response.data.data;
  },

  // Lab TO
  submit: async (data: any): Promise<InventoryRequest> => {
    const response = await api.post<StandardResponse<InventoryRequest>>('/request/submit', data);
    return response.data.data;
  },

  // Lab In-Charge
  review: async (id: number, data: { status: string; remarks: string }): Promise<InventoryRequest> => {
    const response = await api.put<StandardResponse<InventoryRequest>>(`/request/review/${id}`, data);
    return response.data.data;
  },

  // HOD – backend expects ?approve=true|false
  hodDecision: async (id: number, approve: boolean): Promise<InventoryRequest> => {
    const response = await api.put<StandardResponse<InventoryRequest>>(`/request/hod-decision/${id}`, null, {
      params: { approve }
    });
    return response.data.data;
  },

  // IMO – backend expects ?approve=true|false
  imoDecision: async (id: number, approve: boolean): Promise<InventoryRequest> => {
    const response = await api.put<StandardResponse<InventoryRequest>>(`/request/imo-decision/${id}`, null, {
      params: { approve }
    });
    return response.data.data;
  },

  // MA
  purchase: async (id: number, details: { purchaseDetails: string }): Promise<InventoryRequest> => {
    const response = await api.put<StandardResponse<InventoryRequest>>(`/request/purchase/${id}`, details);
    return response.data.data;
  }
};
