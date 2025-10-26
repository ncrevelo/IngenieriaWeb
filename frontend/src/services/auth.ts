// src/services/auth.ts
import { request } from './http';
export const login = (email: string, password: string) =>
  request('/auth/login', { method: 'POST', body: { email, password } });


export const getProduct = (id: number) => request(`/products/${id}`);
export const createProduct = (dto: any) => request('/products', { method: 'POST', body: dto });


