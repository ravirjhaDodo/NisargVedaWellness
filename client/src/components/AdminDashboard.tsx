import { useState } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar, Package, Users, DollarSign, MoreVertical, Trash2, CheckCircle, XCircle, Plus, Edit2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { queryClient, apiRequest } from '@/lib/queryClient';
import ProductManagementDialog from '@/components/ProductManagementDialog';
import ServiceManagementDialog from '@/components/ServiceManagementDialog';
import TestimonialManagementDialog from '@/components/TestimonialManagementDialog';
import type { Booking, Product, Service, Testimonial } from '@shared/schema';

export default function AdminDashboard() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('bookings');
  const [productDialogOpen, setProductDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | undefined>(undefined);
  const [serviceDialogOpen, setServiceDialogOpen] = useState(false);
  const [editingService, setEditingService] = useState<Service | undefined>(undefined);
  const [testimonialDialogOpen, setTestimonialDialogOpen] = useState(false);
  const [editingTestimonial, setEditingTestimonial] = useState<Testimonial | undefined>(undefined);

  const { data: bookings, isLoading: loadingBookings } = useQuery<Booking[]>({
    queryKey: ['/api/bookings'],
  });

  const { data: products, isLoading: loadingProducts } = useQuery<Product[]>({
    queryKey: ['/api/products'],
  });

  const { data: services } = useQuery<Service[]>({
    queryKey: ['/api/services'],
  });

  const { data: testimonials, isLoading: loadingTestimonials } = useQuery<Testimonial[]>({
    queryKey: ['/api/testimonials'],
  });

  const deleteBookingMutation = useMutation({
    mutationFn: async (id: string) => {
      const response = await fetch(`/api/bookings/${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Delete failed');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/bookings'] });
      toast({ title: 'Booking deleted successfully' });
    },
  });

  const updateBookingStatusMutation = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      return apiRequest('PATCH', `/api/bookings/${id}`, { status });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/bookings'] });
      toast({ title: 'Booking status updated' });
    },
  });

  const deleteProductMutation = useMutation({
    mutationFn: async (id: string) => {
      return apiRequest('DELETE', `/api/products/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/products'] });
      toast({ title: 'Product deleted successfully' });
    },
    onError: (error: Error) => {
      toast({
        title: 'Error deleting product',
        description: error.message,
        variant: 'destructive',
      });
    },
  });

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setProductDialogOpen(true);
  };

  const handleAddProduct = () => {
    setEditingProduct(undefined);
    setProductDialogOpen(true);
  };

  const deleteServiceMutation = useMutation({
    mutationFn: async (id: string) => {
      return apiRequest('DELETE', `/api/services/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/services'] });
      toast({ title: 'Service deleted successfully' });
    },
    onError: (error: Error) => {
      toast({
        title: 'Error deleting service',
        description: error.message,
        variant: 'destructive',
      });
    },
  });

  const handleEditService = (service: Service) => {
    setEditingService(service);
    setServiceDialogOpen(true);
  };

  const handleAddService = () => {
    setEditingService(undefined);
    setServiceDialogOpen(true);
  };

  const deleteTestimonialMutation = useMutation({
    mutationFn: async (id: string) => {
      return apiRequest('DELETE', `/api/testimonials/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/testimonials'] });
      toast({ title: 'Testimonial deleted successfully' });
    },
    onError: (error: Error) => {
      toast({
        title: 'Error deleting testimonial',
        description: error.message,
        variant: 'destructive',
      });
    },
  });

  const handleEditTestimonial = (testimonial: Testimonial) => {
    setEditingTestimonial(testimonial);
    setTestimonialDialogOpen(true);
  };

  const handleAddTestimonial = () => {
    setEditingTestimonial(undefined);
    setTestimonialDialogOpen(true);
  };

  const totalBookings = bookings?.length || 0;
  const totalProducts = products?.length || 0;
  const totalRevenue = bookings?.reduce((sum, booking) => {
    const service = services?.find(s => s.id === booking.serviceId);
    return sum + (service ? parseFloat(service.price) : 0);
  }, 0) || 0;

  const stats = [
    { label: 'Total Bookings', value: totalBookings.toString(), icon: Calendar, color: 'text-blue-600' },
    { label: 'Active Products', value: totalProducts.toString(), icon: Package, color: 'text-green-600' },
    { label: 'Total Clients', value: bookings?.filter((b, i, arr) => arr.findIndex(x => x.clientEmail === b.clientEmail) === i).length.toString() || '0', icon: Users, color: 'text-purple-600' },
    { label: 'Revenue', value: `$${totalRevenue.toFixed(0)}`, icon: DollarSign, color: 'text-orange-600' },
  ];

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
              <TabsTrigger value="testimonials" data-testid="tab-testimonials">Testimonials</TabsTrigger>
            </TabsList>

            <TabsContent value="bookings">
              {loadingBookings ? (
                <div className="text-center py-12">Loading bookings...</div>
              ) : bookings && bookings.length > 0 ? (
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-medium">All Bookings ({bookings.length})</h2>
                  </div>
                  <div className="space-y-3">
                    {bookings.map((booking) => {
                      const service = services?.find(s => s.id === booking.serviceId);
                      return (
                        <Card key={booking.id} className="p-4">
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <div className="font-medium text-foreground">{booking.clientName}</div>
                              <div className="text-sm text-muted-foreground">{service?.name || 'Unknown Service'}</div>
                              <div className="text-xs text-muted-foreground mt-1">
                                {booking.clientEmail} • {booking.clientPhone || 'No phone'}
                              </div>
                            </div>
                            <div className="flex items-center gap-4">
                              <div className="text-sm text-muted-foreground text-right">
                                <div>{booking.date}</div>
                                <div>{booking.time}</div>
                              </div>
                              <div className="flex flex-col gap-2">
                                <Badge variant={booking.status === 'confirmed' ? 'default' : booking.status === 'pending' ? 'secondary' : 'outline'}>
                                  {booking.status}
                                </Badge>
                                {booking.status === 'pending' && (
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    className="h-7"
                                    onClick={() => updateBookingStatusMutation.mutate({ id: booking.id, status: 'confirmed' })}
                                  >
                                    <CheckCircle className="w-3 h-3 mr-1" />
                                    Confirm
                                  </Button>
                                )}
                              </div>
                              <div className="flex flex-col gap-2">
                                {booking.status !== 'cancelled' && (
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    className="h-7"
                                    onClick={() => updateBookingStatusMutation.mutate({ id: booking.id, status: 'cancelled' })}
                                  >
                                    <XCircle className="w-3 h-3 mr-1" />
                                    Cancel
                                  </Button>
                                )}
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="h-7"
                                  onClick={() => deleteBookingMutation.mutate(booking.id)}
                                  data-testid={`button-delete-booking-${booking.id}`}
                                >
                                  <Trash2 className="w-3 h-3 mr-1" />
                                  Delete
                                </Button>
                              </div>
                            </div>
                          </div>
                        </Card>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  No bookings yet
                </div>
              )}
            </TabsContent>

            <TabsContent value="products">
              {loadingProducts ? (
                <div className="text-center py-12">Loading products...</div>
              ) : products && products.length > 0 ? (
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-medium">Product Inventory ({products.length})</h2>
                    <Button onClick={handleAddProduct} data-testid="button-add-product">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Product
                    </Button>
                  </div>
                  <div className="space-y-3">
                    {products.map((product) => (
                      <Card key={product.id} className="p-4">
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <div className="font-medium text-foreground">{product.name}</div>
                              {product.bestseller === 1 && (
                                <Badge variant="default" className="text-xs">Bestseller</Badge>
                              )}
                            </div>
                            <div className="text-sm text-muted-foreground">{product.category} • Stock: {product.stock} units</div>
                            <div className="text-xs text-muted-foreground mt-1">{product.ingredients}</div>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="text-right">
                              <div className="font-medium text-foreground">${product.price}</div>
                              <div className="text-xs text-muted-foreground">In stock: {product.stock}</div>
                            </div>
                            <div className="flex gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                className="h-8"
                                onClick={() => handleEditProduct(product)}
                                data-testid={`button-edit-product-${product.id}`}
                              >
                                <Edit2 className="w-3 h-3 mr-1" />
                                Edit
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                className="h-8"
                                onClick={() => deleteProductMutation.mutate(product.id)}
                                data-testid={`button-delete-product-${product.id}`}
                              >
                                <Trash2 className="w-3 h-3 mr-1" />
                                Delete
                              </Button>
                            </div>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <p className="mb-4">No products available</p>
                  <Button onClick={handleAddProduct} data-testid="button-add-product">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Your First Product
                  </Button>
                </div>
              )}
            </TabsContent>

            <TabsContent value="services">
              {services && services.length > 0 ? (
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-medium">Available Services ({services.length})</h2>
                    <Button onClick={handleAddService} data-testid="button-add-service">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Service
                    </Button>
                  </div>
                  <div className="space-y-3">
                    {services.map((service) => (
                      <Card key={service.id} className="p-4">
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex-1">
                            <div className="font-medium text-foreground">{service.name}</div>
                            <div className="text-sm text-muted-foreground">{service.description}</div>
                            <div className="text-xs text-muted-foreground mt-1">{service.category}</div>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="text-right">
                              <div className="font-medium text-foreground">${service.price}</div>
                              <div className="text-sm text-muted-foreground">{service.duration}</div>
                            </div>
                            <div className="flex gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                className="h-8"
                                onClick={() => handleEditService(service)}
                                data-testid={`button-edit-service-${service.id}`}
                              >
                                <Edit2 className="w-3 h-3 mr-1" />
                                Edit
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                className="h-8"
                                onClick={() => deleteServiceMutation.mutate(service.id)}
                                data-testid={`button-delete-service-${service.id}`}
                              >
                                <Trash2 className="w-3 h-3 mr-1" />
                                Delete
                              </Button>
                            </div>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <p className="mb-4">No services available</p>
                  <Button onClick={handleAddService} data-testid="button-add-service">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Your First Service
                  </Button>
                </div>
              )}
            </TabsContent>

            <TabsContent value="testimonials">
              {loadingTestimonials ? (
                <div className="text-center py-12">Loading testimonials...</div>
              ) : testimonials && testimonials.length > 0 ? (
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-medium">Client Testimonials ({testimonials.length})</h2>
                    <Button onClick={handleAddTestimonial} data-testid="button-add-testimonial">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Testimonial
                    </Button>
                  </div>
                  <div className="space-y-3">
                    {testimonials.map((testimonial) => (
                      <Card key={testimonial.id} className="p-4">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <div className="font-medium text-foreground">{testimonial.clientName}</div>
                              <div className="flex">
                                {[...Array(5)].map((_, i) => (
                                  <span key={i} className={i < testimonial.rating ? 'text-yellow-500' : 'text-muted-foreground'}>
                                    ★
                                  </span>
                                ))}
                              </div>
                            </div>
                            <div className="text-sm text-muted-foreground italic">"{testimonial.testimonial}"</div>
                            {testimonial.clientImage && (
                              <div className="text-xs text-muted-foreground mt-1">Has image</div>
                            )}
                          </div>
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              className="h-8"
                              onClick={() => handleEditTestimonial(testimonial)}
                              data-testid={`button-edit-testimonial-${testimonial.id}`}
                            >
                              <Edit2 className="w-3 h-3 mr-1" />
                              Edit
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="h-8"
                              onClick={() => deleteTestimonialMutation.mutate(testimonial.id)}
                              data-testid={`button-delete-testimonial-${testimonial.id}`}
                            >
                              <Trash2 className="w-3 h-3 mr-1" />
                              Delete
                            </Button>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 text-muted-foreground">
                  <p className="mb-4">No testimonials yet</p>
                  <Button onClick={handleAddTestimonial} data-testid="button-add-testimonial">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Your First Testimonial
                  </Button>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </Card>
      </div>

      <ProductManagementDialog
        open={productDialogOpen}
        onOpenChange={setProductDialogOpen}
        product={editingProduct}
      />
      
      <ServiceManagementDialog
        open={serviceDialogOpen}
        onOpenChange={setServiceDialogOpen}
        service={editingService}
      />

      <TestimonialManagementDialog
        open={testimonialDialogOpen}
        onOpenChange={setTestimonialDialogOpen}
        testimonial={editingTestimonial}
      />
    </div>
  );
}
