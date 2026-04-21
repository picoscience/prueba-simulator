export interface IOnboardingAPIRequest extends IOnboardingFormData {
  productId: string;
}

export interface IOnboardingFormData {
  name: string;
  email: string;
  documentId: string;
}
