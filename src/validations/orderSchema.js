import { z } from 'zod';

export const checkoutSchema = z.object({
  fullName: z.string().min(2, 'Name is required'),
  email: z.string().min(1, 'Email is required').email('Enter a valid email'),
  address: z.string().min(5, 'Address is required'),
  city: z.string().min(2, 'City is required'),
  postalCode: z.string().min(4, 'Postal code is required'),
  paymentMethod: z.string().min(3, 'Please select a payment method')
});
