import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { checkoutSchema } from '../../../validations/orderSchema.js';
import toast from 'react-hot-toast';
import Button from '../../../components/ui/Button.jsx';
import Input from '../../../components/ui/Input.jsx';

export default function CheckoutPage() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(checkoutSchema) });

  async function onSubmit(values) {
    toast.success('Order received. Our team will contact you with confirmation shortly.');
  }

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm uppercase tracking-wider text-brand-700">Secure checkout</p>
        <h1 className="text-3xl font-semibold text-slate-900">Complete your order</h1>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="grid gap-6 rounded-[1.75rem] border border-slate-200 bg-white p-8 shadow-card">
        <div className="grid gap-5 sm:grid-cols-2">
          <Input label="Full name" type="text" {...register('fullName')} error={errors.fullName?.message} />
          <Input label="Email address" type="email" {...register('email')} error={errors.email?.message} />
          <Input label="Street address" type="text" {...register('address')} error={errors.address?.message} className="sm:col-span-2" />
          <Input label="City" type="text" {...register('city')} error={errors.city?.message} />
          <Input label="Postal code" type="text" {...register('postalCode')} error={errors.postalCode?.message} />
          <label className="block text-sm font-medium text-slate-800 sm:col-span-2">
            Payment method
            <select
              className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
              {...register('paymentMethod')}
            >
              <option value="Credit card">Credit card</option>
              <option value="PayPal">PayPal</option>
              <option value="Apple Pay">Apple Pay</option>
            </select>
            {errors.paymentMethod && <span className="mt-2 block text-xs text-rose-600">{errors.paymentMethod.message}</span>}
          </label>
        </div>
        <Button type="submit" disabled={isSubmitting}>{isSubmitting ? 'Placing order…' : 'Place order'}</Button>
      </form>
    </div>
  );
}
