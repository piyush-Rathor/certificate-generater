'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAppDispatch } from '@/hooks';
import { setCertificateData } from '@/store/slices/certificateSlice';
import { Input } from '@/components/ui/input';
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { Select, SelectItem, SelectTrigger, SelectValue, SelectContent } from '@/components/ui/select';
import { Upload } from 'lucide-react';

const certificateSchema = z.object({
  name: z.string().optional(),
  event: z.string().optional(),
  date: z.string().optional(),
  organization: z.string().optional(),
  template: z.enum(['default', 'modern', 'classic']),
  color: z.string().min(4, 'Primary color is required'),
  logo: z.string().optional(),
});

type CertificateFormValues = z.infer<typeof certificateSchema>;

const defaultValues: CertificateFormValues = {
  name: '',
  event: '',
  date: '',
  organization: '',
  template: 'default',
  color: '#2563eb',
  logo: '',
};

const templates = [
  { value: 'default', label: 'Default - Clean & Professional' },
  { value: 'modern', label: 'Modern - Contemporary Design' },
  { value: 'classic', label: 'Classic - Traditional Style' },
];

export function CertificateForm() {
  const dispatch = useAppDispatch();
  const form = useForm<CertificateFormValues>({
    resolver: zodResolver(certificateSchema),
    defaultValues,
    mode: 'onChange',
  });

  // Watch all form values and update certificate in real-time
  React.useEffect(() => {
    const subscription = form.watch((values) => {
      // Update certificate data on every change
      dispatch(setCertificateData(values as CertificateFormValues));
    });
    return () => subscription.unsubscribe();
  }, [form, dispatch]);

  return (
    <Form {...form}>
      <form className="space-y-3 sm:space-y-4 w-full">
        {/* Recipient Name */}
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-semibold text-xs sm:text-sm text-gray-700">Recipient Name</FormLabel>
              <FormControl>
              <Input 
                  placeholder="e.g. John Anderson" 
                  {...field}
                  className="w-full rounded-lg border-gray-300 focus:ring-2 focus:ring-blue-500 transition-all text-xs sm:text-sm px-2 sm:px-3 py-2 h-auto text-gray-900 font-medium placeholder:text-gray-700 placeholder:font-medium"
                />
              </FormControl>
              <FormMessage className="text-red-500 text-sm" />
            </FormItem>
          )}
        />

        {/* Achievement/Event */}
        <FormField
          control={form.control}
          name="event"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-semibold text-xs sm:text-sm text-gray-700">Achievement or Event</FormLabel>
              <FormControl>
                <Input 
                  placeholder="e.g. Hackathon Winner 2024" 
                  {...field}
                  className="w-full rounded-lg border-gray-300 focus:ring-2 focus:ring-blue-500 transition-all text-xs sm:text-sm px-2 sm:px-3 py-2 h-auto text-gray-900 font-medium placeholder:text-gray-700 placeholder:font-medium"
                />
              </FormControl>
              <FormMessage className="text-red-500 text-xs" />
            </FormItem>
          )}
        />

        {/* Date */}
        <FormField
          control={form.control}
          name="date"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-semibold text-xs sm:text-sm text-gray-700">Date Issued</FormLabel>
              <FormControl>
                <Input 
                  type="date" 
                  placeholder='dd/mm/yyyy'
                  {...field}
                  className="w-full rounded-lg border-gray-300 focus:ring-2 focus:ring-blue-500 transition-all text-xs sm:text-sm px-2 sm:px-3 py-2 h-auto text-gray-900 font-medium placeholder:text-gray-700 placeholder:font-medium"
                />
              </FormControl>
              <FormMessage className="text-red-500 text-xs" />
            </FormItem>
          )}
        />

        {/* Organization */}
        <FormField
          control={form.control}
          name="organization"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-semibold text-xs sm:text-sm text-gray-700">Organization or Institution</FormLabel>
              <FormControl>
                <Input 
                  placeholder="e.g. University of Excellence" 
                  {...field}
                  className="w-full rounded-lg border-gray-300 focus:ring-2 focus:ring-blue-500 transition-all text-xs sm:text-sm px-2 sm:px-3 py-2 h-auto text-gray-900 font-medium placeholder:text-gray-700 placeholder:font-medium"
                />
              </FormControl>
              <FormMessage className="text-red-500 text-xs" />
            </FormItem>
          )}
        />

        {/* Template Selection */}
        <FormField
          control={form.control}
          name="template"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-semibold text-xs sm:text-sm text-gray-700">Certificate Template</FormLabel>
              <FormControl>
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger className="w-full rounded-lg border-gray-300 focus:ring-2 focus:ring-blue-500 text-xs sm:text-sm h-auto py-2 text-gray-900 font-medium data-placeholder:text-gray-700 data-placeholder:font-medium">
                    <SelectValue placeholder="Choose a template" />
                  </SelectTrigger>
                  <SelectContent className="w-auto min-w-full">
                    {templates.map(t => (
                      <SelectItem key={t.value} value={t.value} className="text-xs sm:text-sm">{t.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </FormControl>
              <FormMessage className="text-red-500 text-xs" />
            </FormItem>
          )}
        />

        {/* Color Picker */}
        <FormField
          control={form.control}
          name="color"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-semibold text-xs sm:text-sm text-gray-700">Primary Certificate Color</FormLabel>
              <FormControl>
                <div className="flex flex-col xs:flex-row items-start xs:items-center gap-2 w-full">
                  <Input 
                    type="color" 
                    {...field} 
                    className="w-10 h-10 xs:w-12 xs:h-12 rounded-lg border-gray-300 cursor-pointer p-1 shrink-0"
                  />
                  <span className="text-xs text-gray-600 font-mono bg-gray-100 px-2 py-1 rounded break-all max-w-full">{field.value}</span>
                </div>
              </FormControl>
              <FormMessage className="text-red-500 text-xs" />
            </FormItem>
          )}
        />

        {/* Logo Upload */}
        <FormField
          control={form.control}
          name="logo"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-semibold text-xs sm:text-sm text-gray-700">Organization Logo (Optional)</FormLabel>
              <FormControl>
                <div className="relative">
                  <Input
                    type="file"
                    accept="image/*"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onload = () => field.onChange(reader.result as string);
                        reader.readAsDataURL(file);
                      }
                    }}
                    className="hidden"
                    id="logo-input"
                  />
                  <label 
                    htmlFor="logo-input"
                    className="flex items-center justify-center gap-2 w-full p-3 sm:p-4 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-all duration-200"
                  >
                    <Upload className="w-4 sm:w-5 h-4 sm:h-5 text-gray-400 shrink-0" />
                    <span className="text-xs sm:text-sm text-gray-600 font-medium">Click to upload logo</span>
                  </label>
                </div>
              </FormControl>
              <FormMessage className="text-red-500 text-xs" />
            </FormItem>
          )}
        />

        {/* Real-time Update Info */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-2 sm:p-3">
          <p className="text-xs text-green-800 font-medium">✨ Certificate updates automatically as you type!</p>
        </div>
      </form>
    </Form>
  );
}
