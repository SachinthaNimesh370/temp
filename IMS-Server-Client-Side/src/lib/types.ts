// User Roles
export type UserRole = 'ADMIN' | 'HOD' | 'LAB_IN_CHARGE' | 'MA' | 'LAB_TO' | 'IMO';

// Spring Boot Standard Response Wrapper
export interface StandardResponse<T> {
  code: number;
  message: string;
  data: T;
  role?: string;
}

// User Entity
export interface User {
  id: number;
  f_Name: string;
  l_Name: string;
  email: string;
  contactNo: string;
  gender: string;
  role: UserRole;
  state: boolean; // false = pending, true = approved
  departmentId?: number; // Maps to Department.id
}

// Department
export interface Department {
  id: number;
  name: string;
  code: string;
  status: boolean; // active/inactive
}

// Inventory Category
export interface InventoryCategory {
  id: number;
  categoryName: string;
  categoryDesc?: string;
}

// Inventory Item Types
export type ItemType = 'CAPITAL' | 'SIMPLE';
export type ItemStatus = 'ACTIVE' | 'DISUSED';

export interface InventoryItem {
  id: number;
  name: string;
  type: ItemType;
  categoryId: number;
  departmentId: number;
  specifications?: string;
  quantity: number;
  threshold?: number;
  location?: string;
  status: ItemStatus;
  createdAt: string; // ISO DateTime string
}

// Inventory Request
export type RequestStatus = 'SUBMITTED' | 'REVIEWED' | 'HOD_APPROVED' | 'IMO_APPROVED' | 'PURCHASED' | 'REJECTED';

export interface InventoryRequest {
  id: number;
  itemName: string;
  itemType: ItemType;
  categoryId: number;
  departmentId: number;
  quantity: number;
  purpose?: string;
  specifications?: string;
  status: RequestStatus;
  requestedById: number;
  technicalRemarks?: string;
  labInChargeId?: number;
  hodId?: number;
  imoId?: number;
  maId?: number;
  purchaseDetails?: string;
  requestDate: string;
  updatedAt: string;
}

// Maintenance Record
export type MaintenanceStatus = 'PENDING' | 'APPROVED' | 'IN_SERVICE' | 'COMPLETED' | 'REJECTED';

export interface MaintenanceRecord {
  id: number;
  inventoryItemId: number;
  description?: string;
  status: MaintenanceStatus;
  requestedById: number;
  approvedById?: number;
  serviceProvider?: string;
  completionNotes?: string;
  cost?: number;
  requestedDate: string;
  startDate?: string;
  endDate?: string;
}

// Audit Log
export interface AuditLog {
  id: number;
  userEmail: string;
  action: string;
  entityType?: string;
  entityId?: string;
  description?: string;
  timestamp: string;
}
