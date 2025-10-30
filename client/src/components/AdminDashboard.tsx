import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar, Package, Users, DollarSign, MoreVertical } from 'lucide-react';

const mockBookings = [
  { id: 1, client: 'Sarah Johnson', service: 'Abhyanga Massage', date: '2025-11-01', time: '10:00 AM', status: 'confirmed' },
  { id: 2, client: 'Michael Chen', service: 'Yoga & Meditation', date: '2025-11-01', time: '2:00 PM', status: 'pending' },
  { id: 3, client: 'Emma Williams', service: 'Ayurvedic Consultation', date: '2025-11-02', time: '11:00 AM', status: 'confirmed' },
];

const mockProducts = [
  { id: 1, name: 'Radiance Face Serum', stock: 24, price: '$68', sales: 142 },
  { id: 2, name: 'Ayurvedic Body Oil', stock: 18, price: '$54', sales: 98 },
  { id: 3, name: 'Herbal Face Cream', stock: 31, price: '$72', sales: 167 },
];

const stats = [
  { label: 'Total Bookings', value: '248', icon: Calendar, color: 'text-blue-600' },
  { label: 'Active Products', value: '24', icon: Package, color: 'text-green-600' },
  { label: 'Total Clients', value: '892', icon: Users, color: 'text-purple-600' },
  { label: 'Revenue', value: '$48.2k', icon: DollarSign, color: 'text-orange-600' },
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('bookings');

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-serif font-light text-foreground mb-2">Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage your wellness center</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="p-6">
              <div className="flex items-center justify-between mb-2">
                <stat.icon className={`w-8 h-8 ${stat.color}`} />
              </div>
              <div className="text-3xl font-bold text-foreground mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </Card>
          ))}
        </div>

        <Card className="p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="mb-6">
              <TabsTrigger value="bookings" data-testid="tab-bookings">Bookings</TabsTrigger>
              <TabsTrigger value="products" data-testid="tab-products">Products</TabsTrigger>
              <TabsTrigger value="services" data-testid="tab-services">Services</TabsTrigger>
            </TabsList>

            <TabsContent value="bookings">
              <div className="space-y-4">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-medium">Recent Bookings</h2>
                  <Button size="sm" data-testid="button-add-booking">Add Booking</Button>
                </div>
                <div className="space-y-3">
                  {mockBookings.map((booking) => (
                    <Card key={booking.id} className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="font-medium text-foreground">{booking.client}</div>
                          <div className="text-sm text-muted-foreground">{booking.service}</div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-sm text-muted-foreground">
                            {booking.date} at {booking.time}
                          </div>
                          <Badge variant={booking.status === 'confirmed' ? 'default' : 'secondary'}>
                            {booking.status}
                          </Badge>
                          <Button size="icon" variant="ghost" data-testid={`button-booking-menu-${booking.id}`}>
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="products">
              <div className="space-y-4">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-medium">Product Inventory</h2>
                  <Button size="sm" data-testid="button-add-product">Add Product</Button>
                </div>
                <div className="space-y-3">
                  {mockProducts.map((product) => (
                    <Card key={product.id} className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="font-medium text-foreground">{product.name}</div>
                          <div className="text-sm text-muted-foreground">Stock: {product.stock} units</div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <div className="font-medium text-foreground">{product.price}</div>
                            <div className="text-sm text-muted-foreground">{product.sales} sold</div>
                          </div>
                          <Button size="icon" variant="ghost" data-testid={`button-product-menu-${product.id}`}>
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="services">
              <div className="text-center py-12 text-muted-foreground">
                Services management coming soon...
              </div>
            </TabsContent>
          </Tabs>
        </Card>
      </div>
    </div>
  );
}
