import { useState, useMemo } from 'react';
import { Navigate } from 'react-router-dom';
import { Header } from '@/components/Header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useStore } from '@/store/useStore';
import { toast } from 'sonner';
import { Plus, Pencil, Trash2, Package, Users, FileText, Download, Filter, BarChart3, ImageIcon, MessageSquare, Tag } from 'lucide-react';
import { Product, Brand, AdBanner } from '@/types';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Badge } from '@/components/ui/badge';

const Admin = () => {
  const { 
    user, products, addProduct, updateProduct, deleteProduct, 
    heroTitle, heroSubtitle, updateHeroContent, orders,
    brands, addBrand, updateBrand, deleteBrand,
    adBanners, addAdBanner, updateAdBanner, deleteAdBanner,
    supportTickets, updateTicket, addTicketMessage
  } = useStore();
  
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [editingBrand, setEditingBrand] = useState<Brand | null>(null);
  const [isAddingBrand, setIsAddingBrand] = useState(false);
  const [editingBanner, setEditingBanner] = useState<AdBanner | null>(null);
  const [isAddingBanner, setIsAddingBanner] = useState(false);
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  if (!user || user.role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  const handleSubmitProduct = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const productData: Product = {
      id: editingProduct?.id || `product-${Date.now()}`,
      name: formData.get('name') as string,
      price: Number(formData.get('price')),
      description: formData.get('description') as string,
      category: formData.get('category') as Product['category'],
      image: formData.get('image') as string,
      stock: Number(formData.get('stock')),
      featured: formData.get('featured') === 'true',
    };

    if (editingProduct) {
      updateProduct(editingProduct.id, productData);
      toast.success('Product updated!');
      setEditingProduct(null);
    } else {
      addProduct(productData);
      toast.success('Product added!');
      setIsAddingProduct(false);
    }

    e.currentTarget.reset();
  };

  const handleUpdateHero = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    updateHeroContent(
      formData.get('title') as string,
      formData.get('subtitle') as string
    );
    toast.success('Homepage updated!');
  };

  const handleSubmitBrand = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const brandData: Brand = {
      id: editingBrand?.id || `brand-${Date.now()}`,
      name: formData.get('name') as string,
      logo: formData.get('logo') as string,
      featured: formData.get('featured') === 'true',
    };

    if (editingBrand) {
      updateBrand(editingBrand.id, brandData);
      toast.success('Brand updated!');
      setEditingBrand(null);
    } else {
      addBrand(brandData);
      toast.success('Brand added!');
      setIsAddingBrand(false);
    }
    e.currentTarget.reset();
  };

  const handleSubmitBanner = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const bannerData: AdBanner = {
      id: editingBanner?.id || `banner-${Date.now()}`,
      title: formData.get('title') as string,
      description: formData.get('description') as string,
      image: formData.get('image') as string || undefined,
      link: formData.get('link') as string || undefined,
      position: formData.get('position') as AdBanner['position'],
    };

    if (editingBanner) {
      updateAdBanner(editingBanner.id, bannerData);
      toast.success('Banner updated!');
      setEditingBanner(null);
    } else {
      addAdBanner(bannerData);
      toast.success('Banner added!');
      setIsAddingBanner(false);
    }
    e.currentTarget.reset();
  };

  const exportToJSON = (data: any, filename: string) => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filename}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Exported to JSON!');
  };

  const exportToCSV = (data: any[], filename: string) => {
    if (data.length === 0) return;
    const headers = Object.keys(data[0]).join(',');
    const rows = data.map(item => Object.values(item).join(','));
    const csv = [headers, ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filename}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Exported to CSV!');
  };

  // Analytics data
  const categoryData = useMemo(() => {
    const counts: Record<string, number> = {};
    products.forEach(p => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [products]);

  const orderStatusData = useMemo(() => {
    const counts: Record<string, number> = {};
    orders.forEach(o => {
      counts[o.status] = (counts[o.status] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, [orders]);

  const revenueData = useMemo(() => {
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - (6 - i));
      return date.toISOString().split('T')[0];
    });

    return last7Days.map(date => {
      const dayOrders = orders.filter(o => o.createdAt.startsWith(date));
      const revenue = dayOrders.reduce((sum, o) => sum + o.total, 0);
      return { date: new Date(date).toLocaleDateString('en-US', { weekday: 'short' }), revenue };
    });
  }, [orders]);

  const users = useMemo(() => JSON.parse(localStorage.getItem('abcshop_users') || '[]'), []);

  const filteredProducts = useMemo(() => {
    return products.filter(p => filterCategory === 'all' || p.category === filterCategory);
  }, [products, filterCategory]);

  const filteredOrders = useMemo(() => {
    return orders.filter(o => filterStatus === 'all' || o.status === filterStatus);
  }, [orders, filterStatus]);

  const COLORS = ['hsl(var(--primary))', 'hsl(var(--secondary))', 'hsl(var(--accent))', 'hsl(var(--muted))'];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage your ABC Shop</p>
        </div>

        <Tabs defaultValue="analytics" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 lg:grid-cols-7">
            <TabsTrigger value="analytics" className="gap-2">
              <BarChart3 className="h-4 w-4" />
              Analytics
            </TabsTrigger>
            <TabsTrigger value="products" className="gap-2">
              <Package className="h-4 w-4" />
              Products
            </TabsTrigger>
            <TabsTrigger value="orders" className="gap-2">
              <FileText className="h-4 w-4" />
              Orders
            </TabsTrigger>
            <TabsTrigger value="brands" className="gap-2">
              <Tag className="h-4 w-4" />
              Brands
            </TabsTrigger>
            <TabsTrigger value="ads" className="gap-2">
              <ImageIcon className="h-4 w-4" />
              Ad Banners
            </TabsTrigger>
            <TabsTrigger value="tickets" className="gap-2">
              <MessageSquare className="h-4 w-4" />
              Tickets
            </TabsTrigger>
            <TabsTrigger value="users" className="gap-2">
              <Users className="h-4 w-4" />
              Users
            </TabsTrigger>
          </TabsList>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Total Products</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{products.length}</div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{orders.length}</div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">₦{orders.reduce((sum, o) => sum + o.total, 0).toLocaleString()}</div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Total Users</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{users.length}</div>
                </CardContent>
              </Card>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Revenue (Last 7 Days)</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={revenueData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="revenue" stroke="hsl(var(--primary))" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Products by Category</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie data={categoryData} cx="50%" cy="50%" labelLine={false} label={(entry) => entry.name} outerRadius={80} fill="hsl(var(--primary))" dataKey="value">
                        {categoryData.map((_, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Order Status</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={orderStatusData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="value" fill="hsl(var(--secondary))" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Support Tickets Overview</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Total Tickets</span>
                      <Badge>{supportTickets.length}</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Open</span>
                      <Badge variant="destructive">{supportTickets.filter(t => t.status === 'open').length}</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">In Progress</span>
                      <Badge variant="secondary">{supportTickets.filter(t => t.status === 'in-progress').length}</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Resolved</span>
                      <Badge variant="outline">{supportTickets.filter(t => t.status === 'resolved').length}</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="products" className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex items-center gap-4">
                <h2 className="text-2xl font-bold">Products ({filteredProducts.length})</h2>
                <Select value={filterCategory} onValueChange={setFilterCategory}>
                  <SelectTrigger className="w-[180px]">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="fashion">Fashion</SelectItem>
                    <SelectItem value="electronics">Electronics</SelectItem>
                    <SelectItem value="groceries">Groceries</SelectItem>
                    <SelectItem value="beauty">Beauty</SelectItem>
                    <SelectItem value="home">Home</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => exportToCSV(products, 'products')} className="gap-2">
                  <Download className="h-4 w-4" />
                  CSV
                </Button>
                <Button variant="outline" onClick={() => exportToJSON(products, 'products')} className="gap-2">
                  <Download className="h-4 w-4" />
                  JSON
                </Button>
                <Button onClick={() => setIsAddingProduct(true)} className="gap-2">
                  <Plus className="h-4 w-4" />
                  Add Product
                </Button>
              </div>
            </div>

            {(isAddingProduct || editingProduct) && (
              <Card>
                <CardHeader>
                  <CardTitle>{editingProduct ? 'Edit Product' : 'Add New Product'}</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmitProduct} className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="name">Product Name *</Label>
                        <Input id="name" name="name" defaultValue={editingProduct?.name} required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="price">Price (₦) *</Label>
                        <Input id="price" name="price" type="number" defaultValue={editingProduct?.price} required />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="description">Description *</Label>
                      <Textarea id="description" name="description" defaultValue={editingProduct?.description} required />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-3">
                      <div className="space-y-2">
                        <Label htmlFor="category">Category *</Label>
                        <Select name="category" defaultValue={editingProduct?.category} required>
                          <SelectTrigger>
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="fashion">Fashion</SelectItem>
                            <SelectItem value="electronics">Electronics</SelectItem>
                            <SelectItem value="groceries">Groceries</SelectItem>
                            <SelectItem value="beauty">Beauty</SelectItem>
                            <SelectItem value="home">Home</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="stock">Stock *</Label>
                        <Input id="stock" name="stock" type="number" defaultValue={editingProduct?.stock || 0} required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="featured">Featured</Label>
                        <Select name="featured" defaultValue={editingProduct?.featured ? 'true' : 'false'}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="true">Yes</SelectItem>
                            <SelectItem value="false">No</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="image">Image URL *</Label>
                      <Input id="image" name="image" type="url" defaultValue={editingProduct?.image} required />
                    </div>

                    <div className="flex gap-2">
                      <Button type="submit">{editingProduct ? 'Update' : 'Add'} Product</Button>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => {
                          setEditingProduct(null);
                          setIsAddingProduct(false);
                        }}
                      >
                        Cancel
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            )}

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <Card key={product.id}>
                  <CardContent className="p-4">
                    <img src={product.image} alt={product.name} className="mb-3 h-32 w-full rounded object-cover" />
                    <h3 className="font-semibold mb-1">{product.name}</h3>
                    <p className="text-lg font-bold text-primary mb-2">₦{product.price.toLocaleString()}</p>
                    <p className="text-sm text-muted-foreground mb-3">Stock: {product.stock}</p>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" onClick={() => setEditingProduct(product)}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => {
                          if (confirm('Delete this product?')) {
                            deleteProduct(product.id);
                            toast.success('Product deleted');
                          }
                        }}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="orders" className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex items-center gap-4">
                <h2 className="text-2xl font-bold">Orders ({filteredOrders.length})</h2>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-[180px]">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="processing">Processing</SelectItem>
                    <SelectItem value="delivered">Delivered</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => exportToCSV(orders, 'orders')} className="gap-2">
                  <Download className="h-4 w-4" />
                  CSV
                </Button>
                <Button variant="outline" onClick={() => exportToJSON(orders, 'orders')} className="gap-2">
                  <Download className="h-4 w-4" />
                  JSON
                </Button>
              </div>
            </div>
            
            <Card>
              <CardContent className="p-0">
                {filteredOrders.length === 0 ? (
                  <p className="text-center text-muted-foreground py-8">No orders found</p>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Order ID</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Total</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Shipping Address</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredOrders.map((order) => (
                        <TableRow key={order.id}>
                          <TableCell className="font-medium">#{order.id.slice(0, 8)}</TableCell>
                          <TableCell>{new Date(order.createdAt).toLocaleDateString()}</TableCell>
                          <TableCell className="font-bold text-primary">₦{order.total.toLocaleString()}</TableCell>
                          <TableCell>
                            <Badge variant={order.status === 'delivered' ? 'default' : order.status === 'processing' ? 'secondary' : 'outline'}>
                              {order.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="max-w-xs truncate">{order.shippingAddress}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="brands" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Brands ({brands.length})</h2>
              <Button onClick={() => setIsAddingBrand(true)} className="gap-2">
                <Plus className="h-4 w-4" />
                Add Brand
              </Button>
            </div>

            {(isAddingBrand || editingBrand) && (
              <Card>
                <CardHeader>
                  <CardTitle>{editingBrand ? 'Edit Brand' : 'Add New Brand'}</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmitBrand} className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="brand-name">Brand Name *</Label>
                        <Input id="brand-name" name="name" defaultValue={editingBrand?.name} required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="brand-featured">Featured</Label>
                        <Select name="featured" defaultValue={editingBrand?.featured ? 'true' : 'false'}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="true">Yes</SelectItem>
                            <SelectItem value="false">No</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="brand-logo">Logo URL *</Label>
                      <Input id="brand-logo" name="logo" type="url" defaultValue={editingBrand?.logo} required />
                    </div>
                    <div className="flex gap-2">
                      <Button type="submit">{editingBrand ? 'Update' : 'Add'} Brand</Button>
                      <Button type="button" variant="outline" onClick={() => { setEditingBrand(null); setIsAddingBrand(false); }}>
                        Cancel
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            )}

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {brands.map((brand) => (
                <Card key={brand.id}>
                  <CardContent className="p-4">
                    <img src={brand.logo} alt={brand.name} className="mb-3 h-20 w-full object-contain" />
                    <h3 className="font-semibold mb-2">{brand.name}</h3>
                    {brand.featured && <Badge className="mb-3">Featured</Badge>}
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" onClick={() => setEditingBrand(brand)}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="destructive" onClick={() => {
                        if (confirm('Delete this brand?')) {
                          deleteBrand(brand.id);
                          toast.success('Brand deleted');
                        }
                      }}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="ads" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Ad Banners ({adBanners.length})</h2>
              <Button onClick={() => setIsAddingBanner(true)} className="gap-2">
                <Plus className="h-4 w-4" />
                Add Banner
              </Button>
            </div>

            {(isAddingBanner || editingBanner) && (
              <Card>
                <CardHeader>
                  <CardTitle>{editingBanner ? 'Edit Banner' : 'Add New Banner'}</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmitBanner} className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="banner-title">Title *</Label>
                        <Input id="banner-title" name="title" defaultValue={editingBanner?.title} required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="banner-position">Position *</Label>
                        <Select name="position" defaultValue={editingBanner?.position} required>
                          <SelectTrigger>
                            <SelectValue placeholder="Select position" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="hero">Hero</SelectItem>
                            <SelectItem value="sidebar">Sidebar</SelectItem>
                            <SelectItem value="footer">Footer</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="banner-description">Description *</Label>
                      <Textarea id="banner-description" name="description" defaultValue={editingBanner?.description} required />
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="banner-image">Image URL</Label>
                        <Input id="banner-image" name="image" type="url" defaultValue={editingBanner?.image} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="banner-link">Link URL</Label>
                        <Input id="banner-link" name="link" type="url" defaultValue={editingBanner?.link} />
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button type="submit">{editingBanner ? 'Update' : 'Add'} Banner</Button>
                      <Button type="button" variant="outline" onClick={() => { setEditingBanner(null); setIsAddingBanner(false); }}>
                        Cancel
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            )}

            <div className="grid gap-4">
              {adBanners.map((banner) => (
                <Card key={banner.id}>
                  <CardContent className="p-4">
                    <div className="flex flex-col md:flex-row gap-4">
                      {banner.image && (
                        <img src={banner.image} alt={banner.title} className="h-32 w-full md:w-48 rounded object-cover" />
                      )}
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="font-semibold text-lg">{banner.title}</h3>
                            <Badge variant="outline" className="mt-1">{banner.position}</Badge>
                          </div>
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline" onClick={() => setEditingBanner(banner)}>
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="destructive" onClick={() => {
                              if (confirm('Delete this banner?')) {
                                deleteAdBanner(banner.id);
                                toast.success('Banner deleted');
                              }
                            }}>
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{banner.description}</p>
                        {banner.link && <p className="text-xs text-primary truncate">Link: {banner.link}</p>}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="tickets" className="space-y-6">
            <h2 className="text-2xl font-bold">Support Tickets ({supportTickets.length})</h2>
            
            <div className="grid gap-4">
              {supportTickets.length === 0 ? (
                <Card>
                  <CardContent className="p-8">
                    <p className="text-center text-muted-foreground">No support tickets yet</p>
                  </CardContent>
                </Card>
              ) : (
                supportTickets.map((ticket) => (
                  <Card key={ticket.id}>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle>{ticket.subject}</CardTitle>
                          <CardDescription>
                            Ticket #{ticket.id.slice(0, 8)} • {new Date(ticket.createdAt).toLocaleDateString()}
                          </CardDescription>
                        </div>
                        <div className="flex gap-2">
                          <Badge variant={ticket.status === 'open' ? 'destructive' : ticket.status === 'in-progress' ? 'secondary' : 'outline'}>
                            {ticket.status}
                          </Badge>
                          <Badge variant="outline">{ticket.priority}</Badge>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-3">
                        {ticket.messages.map((msg) => (
                          <div key={msg.id} className={`p-3 rounded-lg ${msg.isAdmin ? 'bg-primary/10 ml-8' : 'bg-muted mr-8'}`}>
                            <div className="flex justify-between items-start mb-1">
                              <span className="text-sm font-semibold">{msg.isAdmin ? 'Admin' : 'Customer'}</span>
                              <span className="text-xs text-muted-foreground">{new Date(msg.createdAt).toLocaleString()}</span>
                            </div>
                            <p className="text-sm">{msg.message}</p>
                          </div>
                        ))}
                      </div>
                      
                      {ticket.status !== 'closed' && ticket.status !== 'resolved' && (
                        <form onSubmit={(e) => {
                          e.preventDefault();
                          const formData = new FormData(e.currentTarget);
                          const message = formData.get('message') as string;
                          if (message.trim()) {
                            addTicketMessage(ticket.id, {
                              ticketId: ticket.id,
                              userId: user!.id,
                              message,
                              isAdmin: true,
                            });
                            e.currentTarget.reset();
                            toast.success('Reply sent!');
                          }
                        }} className="space-y-2">
                          <Textarea name="message" placeholder="Type your reply..." required />
                          <div className="flex gap-2">
                            <Button type="submit">Send Reply</Button>
                            <Button type="button" variant="outline" onClick={() => {
                              updateTicket(ticket.id, { ...ticket, status: 'in-progress' });
                              toast.success('Status updated to in-progress');
                            }}>
                              Mark In Progress
                            </Button>
                            <Button type="button" variant="secondary" onClick={() => {
                              updateTicket(ticket.id, { ...ticket, status: 'resolved' });
                              toast.success('Ticket resolved');
                            }}>
                              Resolve
                            </Button>
                          </div>
                        </form>
                      )}
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>

          <TabsContent value="homepage">
            <Card>
              <CardHeader>
                <CardTitle>Edit Homepage Hero</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleUpdateHero} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Hero Title</Label>
                    <Input id="title" name="title" defaultValue={heroTitle} required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="subtitle">Hero Subtitle</Label>
                    <Textarea id="subtitle" name="subtitle" defaultValue={heroSubtitle} required />
                  </div>
                  <Button type="submit">Update Homepage</Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="homepage">
            <Card>
              <CardHeader>
                <CardTitle>Edit Homepage Hero</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleUpdateHero} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Hero Title</Label>
                    <Input id="title" name="title" defaultValue={heroTitle} required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="subtitle">Hero Subtitle</Label>
                    <Textarea id="subtitle" name="subtitle" defaultValue={heroSubtitle} required />
                  </div>
                  <Button type="submit">Update Homepage</Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="users" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Registered Users ({users.length})</h2>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => exportToCSV(users, 'users')} className="gap-2">
                  <Download className="h-4 w-4" />
                  CSV
                </Button>
                <Button variant="outline" onClick={() => exportToJSON(users, 'users')} className="gap-2">
                  <Download className="h-4 w-4" />
                  JSON
                </Button>
              </div>
            </div>
            
            <Card>
              <CardContent className="p-0">
                {users.length === 0 ? (
                  <p className="text-center text-muted-foreground py-8">No users registered yet</p>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Phone</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Joined</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {users.map((u: any) => (
                        <TableRow key={u.id}>
                          <TableCell className="font-medium">{u.name || 'N/A'}</TableCell>
                          <TableCell>{u.email}</TableCell>
                          <TableCell>{u.phone || 'N/A'}</TableCell>
                          <TableCell>
                            <Badge variant={u.role === 'admin' ? 'default' : 'secondary'}>
                              {u.role}
                            </Badge>
                          </TableCell>
                          <TableCell>{new Date(u.createdAt).toLocaleDateString()}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Admin;
