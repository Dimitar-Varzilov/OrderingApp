import { environment } from '../../environments/environment';

export const API_BASE_URL = environment.apiUrl;

// Controller names used by the backend
export const CONTROLLERS = {
  CATALOG: 'catalog',
  ORDERS: 'orders',
} as const;

// Helper to build endpoint URLs
const buildEndpoint = (controller: string, path = '') => `${API_BASE_URL}/${controller}${path}`;

export const CATALOG_ENDPOINTS = {
  BASE: buildEndpoint(CONTROLLERS.CATALOG),
  COUNT: buildEndpoint(CONTROLLERS.CATALOG, '/count'),
  GET_BY_ID: (id: string | number) => buildEndpoint(CONTROLLERS.CATALOG, `/${id}`),
  CREATE: buildEndpoint(CONTROLLERS.CATALOG),
  UPDATE: (id: string | number) => buildEndpoint(CONTROLLERS.CATALOG, `/${id}`),
  DELETE: (id: string | number) => buildEndpoint(CONTROLLERS.CATALOG, `/${id}`),
} as const;

export const ORDERS_ENDPOINTS = {
  BASE: buildEndpoint(CONTROLLERS.ORDERS),
  COUNT: buildEndpoint(CONTROLLERS.ORDERS, '/count'),
  GET_BY_ID: (id: string | number) => buildEndpoint(CONTROLLERS.ORDERS, `/${id}`),
  CREATE: buildEndpoint(CONTROLLERS.ORDERS),
  ADD_ITEM: buildEndpoint(CONTROLLERS.ORDERS, '/add-item'),
} as const;

// Route paths for the SPA (used by components)
export const ROUTE_PATHS = {
  home: '',
  catalog: 'catalog',
  catalogCreate: 'catalog/create',
  catalogDetail: 'catalog/:id',
  order: 'order',
  orderCreate: 'order/create',
  orderDetail: 'order/:id',
} as const;
