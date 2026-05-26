'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAppDispatch } from '@/hooks';
import { setCertificateData } from '@/store/slices/certificateSlice';
import { Input } from '@/components/ui/input';
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { Upload, RectangleHorizontal, RectangleVertical } from 'lucide-react';

const certificateSchema = z.object({
  name: z.string().optional(),
  event: z.string().optional(),
  date: z.string().optional(),
  organization: z.string().optional(),
  heading: z.string().optional(),
  description: z.string().optional(),
  template: z.enum(['horizontal', 'vertical']),
  color: z.string().min(4, 'Primary color is required'),
  logo: z.string().optional(),
});

type CertificateFormValues = z.infer<typeof certificateSchema>;

const defaultValues: CertificateFormValues = {
  name: '',
  event: '',
  date: '',
  organization: '',
  heading: 'This Certificate is Proudly Presented to',
  description: 'for outstanding achievement and demonstrated excellence in',
  template: 'horizontal',
  color: '#2563eb',
  logo: '',
};

const headingSuggestions = [
  'This Certificate is Proudly Presented to',
  'Certificate of Achievement Awarded to',
  'Certificate of Appreciation Presented to',
  'Certificate of Completion Awarded to',
  'Certificate of Excellence Presented to',
  'In Recognition of Outstanding Performance by',
];

const descriptionSuggestions = [
  'for outstanding achievement and demonstrated excellence in',
  'for exceptional performance and dedication in',
  'for successfully completing the program of',
  'in recognition of exemplary contribution to',
  'for remarkable skills and leadership in',
  'for dedicated service and commitment to',
];

const templates = [
  { value: 'horizontal', label: 'Landscape (Horizontal)', description: 'Wide format — best for printing & framing' },
  { value: 'vertical', label: 'Portrait (Vertical)', description: 'Tall format — best for digital sharing' },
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

        {/* Certificate Heading */}
        <FormField
          control={form.control}
          name="heading"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-semibold text-xs sm:text-sm text-gray-700">Certificate Heading</FormLabel>
              <FormControl>
                <Input 
                  placeholder="e.g. This Certificate is Proudly Presented to" 
                  {...field}
                  className="w-full rounded-lg border-gray-300 focus:ring-2 focus:ring-blue-500 transition-all text-xs sm:text-sm px-2 sm:px-3 py-2 h-auto text-gray-900 font-medium placeholder:text-gray-700 placeholder:font-medium"
                />
              </FormControl>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {headingSuggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => field.onChange(suggestion)}
                    className={`text-[10px] sm:text-xs px-2 py-1 rounded-full border transition-all duration-150 cursor-pointer ${
                      field.value === suggestion
                        ? 'bg-blue-100 border-blue-400 text-blue-700 font-semibold'
                        : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-blue-50 hover:border-blue-300'
                    }`}
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
              <FormMessage className="text-red-500 text-xs" />
            </FormItem>
          )}
        />

        {/* Description / Achievement Line */}
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-semibold text-xs sm:text-sm text-gray-700">Description Line</FormLabel>
              <FormControl>
                <Input 
                  placeholder="e.g. for outstanding achievement and demonstrated excellence in" 
                  {...field}
                  className="w-full rounded-lg border-gray-300 focus:ring-2 focus:ring-blue-500 transition-all text-xs sm:text-sm px-2 sm:px-3 py-2 h-auto text-gray-900 font-medium placeholder:text-gray-700 placeholder:font-medium"
                />
              </FormControl>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {descriptionSuggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => field.onChange(suggestion)}
                    className={`text-[10px] sm:text-xs px-2 py-1 rounded-full border transition-all duration-150 cursor-pointer ${
                      field.value === suggestion
                        ? 'bg-blue-100 border-blue-400 text-blue-700 font-semibold'
                        : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-blue-50 hover:border-blue-300'
                    }`}
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
              <FormMessage className="text-red-500 text-xs" />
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

        {/* Template Selection - Visual Cards */}
        <FormField
          control={form.control}
          name="template"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-semibold text-xs sm:text-sm text-gray-700">Certificate Orientation</FormLabel>
              <FormControl>
                <div className="grid grid-cols-2 gap-2 sm:gap-3">
                  {templates.map(t => {
                    const isSelected = field.value === t.value;
                    const Icon = t.value === 'horizontal' ? RectangleHorizontal : RectangleVertical;
                    return (
                      <button
                        key={t.value}
                        type="button"
                        onClick={() => field.onChange(t.value)}
                        className={`relative flex flex-col items-center gap-1 sm:gap-2 p-3 sm:p-4 rounded-xl border-2 transition-all duration-200 cursor-pointer ${
                          isSelected
                            ? 'border-blue-500 bg-blue-50 shadow-md ring-2 ring-blue-200'
                            : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50'
                        }`}
                      >
                        {isSelected && (
                          <div className="absolute top-1.5 right-1.5 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-blue-500 flex items-center justify-center">
                            <svg className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                        )}
                        <Icon className={`w-8 h-8 sm:w-10 sm:h-10 ${isSelected ? 'text-blue-600' : 'text-gray-400'}`} />
                        <span className={`text-xs sm:text-sm font-bold ${isSelected ? 'text-blue-700' : 'text-gray-700'}`}>{t.label}</span>
                        <span className={`text-[10px] sm:text-xs text-center leading-tight ${isSelected ? 'text-blue-600' : 'text-gray-500'}`}>{t.description}</span>
                      </button>
                    );
                  })}
                </div>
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
