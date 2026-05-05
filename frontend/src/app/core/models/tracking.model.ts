export interface TrackingResponse {
  trackingNumber: string;
  currentStatus: string;
  currentWarehouse: CurrentWarehouse;
  history: TrackingHistory[];
}

export interface CurrentWarehouse {
  id: number;
  name: string;
  address: string;
}

export interface TrackingHistory {
  status: string;
  description: string;
  warehouse: string;
  eventDate: string;
}