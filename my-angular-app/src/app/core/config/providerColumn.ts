import { signal } from '@angular/core';
import { ProviderColumn } from '../models/provider.model';

export const PROVIDER_MAIN_COL = signal<ProviderColumn[]>([
  { field: 'alert', header: '', width: '3%' },
  { field: 'icon', header: '', width: '4%' },
  { field: 'providerName', header: 'Provider / Org Name', width: '20%' },
  { field: 'providerId', header: 'Provider ID', width: '10%' },
  { field: 'actions', header: 'Actions', width: '7%' },
  { field: 'providerType', header: 'Type', width: '14%' },
  { field: 'status', header: 'Status', width: '8%' },
  { field: 'licenseNumber', header: 'License #', width: '10%' },
  { field: 'address', header: 'Address', width: '14%' },
  { field: 'phone', header: 'Phone', width: '10%' },
]).asReadonly();
