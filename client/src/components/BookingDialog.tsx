import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Check } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface BookingDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const services = [
  { id: 1, name: 'Abhyanga Massage', duration: '90 min', price: '$180' },
  { id: 2, name: 'Yoga & Meditation', duration: '60 min', price: '$120' },
  { id: 3, name: 'Ayurvedic Consultation', duration: '45 min', price: '$150' },
  { id: 4, name: 'Herbal Steam Therapy', duration: '30 min', price: '$85' },
];

const timeSlots = [
  '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
  '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM',
  '5:00 PM', '6:00 PM', '7:00 PM',
];

export default function BookingDialog({ open, onOpenChange }: BookingDialogProps) {
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState<number | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const handleConfirm = () => {
    toast({
      title: 'Booking Confirmed!',
      description: 'We look forward to welcoming you.',
    });
    onOpenChange(false);
    setStep(1);
    setSelectedService(null);
    setSelectedDate(undefined);
    setSelectedTime(null);
  };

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
              {services.map((service) => (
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
                      <span className="text-lg font-medium text-primary">{service.price}</span>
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
              <h3 className="font-medium mb-4">Confirm Booking</h3>
              <Card className="p-6 space-y-4">
                <div>
                  <div className="text-sm text-muted-foreground mb-1">Service</div>
                  <div className="font-medium">
                    {services.find(s => s.id === selectedService)?.name}
                  </div>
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
                    {services.find(s => s.id === selectedService)?.price}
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
              className="flex-1 rounded-full"
              data-testid="button-booking-confirm"
            >
              Confirm Booking
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
