export interface UnitReadModel {
  id: string;
  name: string;
  timezone: string;
  createdAt: string;
  updatedAt: string;
}

export interface OrganizationReadModel {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  units: UnitReadModel[];
}

export interface ListUnitsQuery {
  organizationId: string;
  page: number;
  pageSize: number;
}

export interface PaginatedResult<T> {
  items: T[];
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}