export interface Provider {

}


export interface ProviderSearchFilters {
  providerName: string;
  providerId: string;
  providerType: string;
  status: string;
  city: string;
  zipCode: string;
  sortBy: string;
}

export const INITIAL_PROVIDER_FILTERS: ProviderSearchFilters = {
  providerName: '',
  providerId: '',
  providerType: '',
  status: '',
  city: '',
  zipCode: '',
  sortBy: 'alpha',
};

export interface ProviderColumn {
  field: string;
  header: string;
  width: string;
}
