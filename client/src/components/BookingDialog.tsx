import { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Calendar } from '@/components/ui/calendar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card } from '@/components/ui/card';
import { Check } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { apiRequest, queryClient } from '@/lib/queryClient';
import type { Service } from '@shared/schema';

interface BookingDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  preselectedServiceId?: string | null;
}

const timeSlots = [
  '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
  '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM',
  '5:00 PM', '6:00 PM', '7:00 PM',
];

export default function BookingDialog({ open, onOpenChange, preselectedServiceId }: BookingDialogProps) {
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState<string | null>(preselectedServiceId || null);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientPhone, setClientPhone] = useState('');

  const { data: services } = useQuery<Service[]>({
    queryKey: ['/api/services'],
  });

  const createBookingMutation = useMutation({
    mutationFn: async (bookingData: any) => {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        body: JSON.stringify(bookingData),
        headers: { 'Content-Type': 'application/json' },
      });
      if (!response.ok) throw new Error('Booking failed');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/bookings'] });
      toast({
        title: 'Booking Request Submitted!',
        description: 'You will receive an SMS confirmation shortly. We look forward to welcoming you.',
      });
      onOpenChange(false);
      resetForm();
    },
    onError: () => {
      toast({
        title: 'Booking Failed',
        description: 'Please try again or contact us directly.',
        variant: 'destructive',
      });
    },
  });

  const resetForm = () => {
    setStep(1);
    setSelectedService(preselectedServiceId || null);
    setSelectedDate(undefined);
    setSelectedTime(null);
    setClientName('');
    setClientEmail('');
    setClientPhone('');
  };

  const handleConfirm = () => {
    if (!selectedService || !selectedDate || !selectedTime) return;

    createBookingMutation.mutate({
      serviceId: selectedService,
      clientName,
      clientEmail,
      clientPhone,
      date: selectedDate.toISOString().split('T')[0],
      time: selectedTime,
      status: 'pending',
    });
  };

  const selectedServiceData = services?.find(s => s.id === selectedService);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-serif">Book Your Session</DialogTitle>
        </DialogHeader>

        <div className="flex gap-2 mb-6">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`flex-1 h-2 rounded-full ${
                step >= s ? 'bg-primary' : 'bg-muted'
              }`}
            />
          ))}
        </div>

        <ScrollArea className="max-h-[60vh]">
          {step === 1 && (
            <div className="space-y-4">
              <h3 className="font-medium mb-4">Select a Service</h3>
              {services?.map((service) => (
                <Card
                  key={service.id}
                  className={`p-4 cursor-pointer hover-elevate transition-all ${
                    selectedService === service.id ? 'ring-2 ring-primary' : ''
                  }`}
                  onClick={() => setSelectedService(service.id)}
                  data-testid={`card-booking-service-${service.id}`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">{service.name}</h4>
                      <p className="text-sm text-muted-foreground">{service.duration}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-lg font-medium text-primary">${service.price}</span>
                      {selectedService === service.id && (
                        <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                          <Check className="w-4 h-4 text-primary-foreground" />
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h3 className="font-medium mb-4">Select Date</h3>
                <div className="flex justify-center">
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    disabled={(date) => date < new Date()}
                    className="rounded-md border"
                  />
                </div>
              </div>

              {selectedDate && (
                <div>
                  <h3 className="font-medium mb-4">Select Time</h3>
                  <div className="grid grid-cols-3 gap-2">
                    {timeSlots.map((time) => (
                      <Button
                        key={time}
                        variant={selectedTime === time ? 'default' : 'outline'}
                        className="rounded-full"
                        onClick={() => setSelectedTime(time)}
                        data-testid={`button-time-${time.replace(/[:\s]/g, '-')}`}
                      >
                        {time}
                      </Button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <h3 className="font-medium mb-4">Your Information</h3>
              <div className="space-y-4">
                <Input
                  placeholder="Full Name"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  required
                  data-testid="input-client-name"
                />
                <Input
                  type="email"
                  placeholder="Email Address"
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  required
                  data-testid="input-client-email"
                />
                <Input
                  type="tel"
                  placeholder="Phone Number"
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                  data-testid="input-client-phone"
                />
              </div>

              <Card className="p-6 space-y-4 mt-6">
                <h3 className="font-medium">Booking Summary</h3>
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Service</div>
                  <div className="font-medium">{selectedServiceData?.name}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Date & Time</div>
                  <div className="font-medium">
                    {selectedDate?.toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })} at {selectedTime}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Total</div>
                  <div className="text-2xl font-medium text-primary">
                    ${selectedServiceData?.price}
                  </div>
                </div>
              </Card>
            </div>
          )}
        </ScrollArea>

        <div className="flex gap-3 mt-6">
          {step > 1 && (
            <Button
              variant="outline"
              onClick={() => setStep(step - 1)}
              className="flex-1 rounded-full"
              data-testid="button-booking-back"
            >
              Back
            </Button>
          )}
          {step < 3 ? (
            <Button
              onClick={() => setStep(step + 1)}
              disabled={
                (step === 1 && !selectedService) ||
                (step === 2 && (!selectedDate || !selectedTime))
              }
              className="flex-1 rounded-full"
              data-testid="button-booking-next"
            >
              Next
            </Button>
          ) : (
            <Button
              onClick={handleConfirm}
              disabled={!clientName || !clientEmail || createBookingMutation.isPending}
              className="flex-1 rounded-full"
              data-testid="button-booking-confirm"
            >
              {createBookingMutation.isPending ? 'Booking...' : 'Confirm Booking'}
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
