import { useState } from 'react';
import BookingDialog from '../BookingDialog';
import { Button } from '@/components/ui/button';

export default function BookingDialogExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-8">
      <Button onClick={() => setOpen(true)}>Open Booking Dialog</Button>
      <BookingDialog open={open} onOpenChange={setOpen} />
    </div>
  );
}
