import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { queryClient, apiRequest } from '@/lib/queryClient';
import type { Testimonial } from '@shared/schema';
import { z } from 'zod';

const formSchema = z.object({
  clientName: z.string().min(1, 'Client name is required'),
  testimonial: z.string().min(1, 'Testimonial is required'),
  rating: z.string().min(1, 'Rating is required'),
  clientImage: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

interface TestimonialManagementDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  testimonial?: Testimonial;
}

export default function TestimonialManagementDialog({ open, onOpenChange, testimonial }: TestimonialManagementDialogProps) {
  const { toast } = useToast();
  const isEditing = !!testimonial;

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      clientName: '',
      testimonial: '',
      rating: '5',
      clientImage: '',
    },
  });

  useEffect(() => {
    if (testimonial) {
      form.reset({
        clientName: testimonial.clientName,
        testimonial: testimonial.testimonial,
        rating: testimonial.rating.toString(),
        clientImage: testimonial.clientImage ?? '',
      });
    } else {
      form.reset({
        clientName: '',
        testimonial: '',
        rating: '5',
        clientImage: '',
      });
    }
  }, [testimonial, form]);

  const mutation = useMutation({
    mutationFn: async (data: FormData) => {
      const url = isEditing ? `/api/testimonials/${testimonial.id}` : '/api/testimonials';
      const method = isEditing ? 'PATCH' : 'POST';
      const payload = {
        ...data,
        rating: parseInt(data.rating),
        clientImage: data.clientImage || null,
      };
      return apiRequest(method, url, payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/testimonials'] });
      toast({
        title: isEditing ? 'Testimonial updated successfully' : 'Testimonial created successfully',
      });
      onOpenChange(false);
      form.reset();
    },
    onError: (error: Error) => {
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive',
      });
    },
  });

  const onSubmit = (data: FormData) => {
    mutation.mutate(data);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-serif font-light">
            {isEditing ? 'Edit Testimonial' : 'Add New Testimonial'}
          </DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="clientName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Client Name</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="e.g., Sarah Johnson" data-testid="input-testimonial-name" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="testimonial"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Testimonial</FormLabel>
                  <FormControl>
                    <Textarea {...field} rows={4} placeholder="Share your experience..." data-testid="input-testimonial-text" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="rating"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Rating</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger data-testid="select-testimonial-rating">
                        <SelectValue placeholder="Select rating" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="5">5 Stars</SelectItem>
                      <SelectItem value="4">4 Stars</SelectItem>
                      <SelectItem value="3">3 Stars</SelectItem>
                      <SelectItem value="2">2 Stars</SelectItem>
                      <SelectItem value="1">1 Star</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="clientImage"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Client Image URL (Optional)</FormLabel>
                  <FormControl>
                    <Input {...field} value={field.value ?? ''} placeholder="https://example.com/avatar.jpg" data-testid="input-testimonial-image" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex gap-3 justify-end">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                data-testid="button-cancel-testimonial"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={mutation.isPending}
                data-testid="button-save-testimonial"
              >
                {mutation.isPending ? 'Saving...' : isEditing ? 'Update Testimonial' : 'Create Testimonial'}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
