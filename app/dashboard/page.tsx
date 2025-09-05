"use client"
import { useSession } from "next-auth/react"
import { redirect } from "next/navigation"
import { Heart, ShoppingBag, Star, TrendingUp, Package, Users, Store, Plus } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useState, useEffect } from "react"
import CreateStandForm from "@/components/create-stand-form"
import ProductManagement from "@/components/product-management"

interface StandData {
  hasStand: boolean
  stand: any
  productsCount: number
}

export default function DashboardPage() {
  const { data: session, status } = useSession({
    required: true,
    onUnauthenticated() {
        redirect('/');
    },
  })
  const [standData, setStandData] = useState<StandData | null>(null)
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [showProductManagement, setShowProductManagement] = useState(false)
  const [loading, setLoading] = useState(true)

  // Data statistik dummy - nanti bisa diambil dari database
  const stats = {
    totalProducts: 156,
    totalStands: 23,
    totalWishlist: 8,
    totalCategories: 12
  }

  useEffect(() => {
    if (session?.user?.email) {
      fetchStandData()
    }
  }, [session])

  const fetchStandData = async () => {
    try {
      const response = await fetch("/api/stand")
      const data = await response.json()
      setStandData(data)
    } catch (error) {
      console.error("Error fetching stand data:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleStandCreated = () => {
    setShowCreateForm(false)
    fetchStandData()
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-emerald-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Memuat dashboard...</p>
        </div>
      </div>
    )
  }

  if (showCreateForm) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="mx-auto max-w-6xl px-4 py-8">
          <div className="mb-6">
            <Button 
              variant="ghost" 
              onClick={() => setShowCreateForm(false)}
              className="mb-4"
            >
              ← Kembali ke Dashboard
            </Button>
          </div>
          <CreateStandForm onSuccess={handleStandCreated} />
        </div>
      </div>
    )
  }

  if (showProductManagement) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="mx-auto max-w-6xl px-4 py-8">
          <div className="mb-6">
            <Button 
              variant="ghost" 
              onClick={() => setShowProductManagement(false)}
              className="mb-4"
            >
              ← Kembali ke Dashboard
            </Button>
          </div>
          <ProductManagement standSlug={standData?.stand?.slug} />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-6xl px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Selamat datang, {session?.user?.name}! 👋
          </h1>
          <p className="text-gray-600 mt-2">
            Kelola aktivitas Anda di Mutu Bazar
          </p>
        </div>

        {/* Stand Status Section */}
        {standData && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Store className="h-5 w-5" />
                Status Stand Anda
              </CardTitle>
            </CardHeader>
            <CardContent>
              {standData.hasStand ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-600">
                        {standData.stand.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Kelas: {standData.stand.className} • {standData.productsCount} produk
                      </p>
                    </div>
                    <Link href={`/stands/${standData.stand.slug}`}>
                      <Button variant="outline">
                        <Store className="mr-2 h-4 w-4" />
                        Lihat Stand
                      </Button>
                    </Link>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">{standData.stand.description}</p>
                    {standData.stand.location && (
                      <p className="text-xs text-muted-foreground mt-2">
                        📍 {standData.stand.location}
                      </p>
                    )}
                  </div>
                </div>
              ) : (
                <div className="text-center space-y-4">
                  <div className="py-8">
                    <Store className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900">
                      Anda belum memiliki stand
                    </h3>
                    <p className="text-sm text-muted-foreground mt-2">
                      Buat stand untuk mulai berjualan di Mutu Bazar
                    </p>
                  </div>
                  <Button 
                    onClick={() => setShowCreateForm(true)}
                    className="bg-emerald-600 hover:bg-emerald-700"
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    Buat Stand Sekarang
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Produk</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalProducts}</div>
              <p className="text-xs text-muted-foreground">Produk tersedia</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Stand</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalStands}</div>
              <p className="text-xs text-muted-foreground">Stand aktif</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {standData?.hasStand ? "Produk Saya" : "Wishlist Saya"}
              </CardTitle>
              <Heart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {standData?.hasStand ? standData.productsCount : stats.totalWishlist}
              </div>
              <p className="text-xs text-muted-foreground">
                {standData?.hasStand ? "Produk di stand" : "Produk favorit"}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Kategori</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalCategories}</div>
              <p className="text-xs text-muted-foreground">Kategori tersedia</p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Aksi Cepat</CardTitle>
              <CardDescription>
                Navigasi cepat ke fitur-fitur utama
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {standData?.hasStand ? (
                <>
                  <Link href={`/stands/${standData.stand.slug}`}>
                    <Button className="w-full justify-start" variant="outline">
                      <Store className="mr-2 h-4 w-4" />
                      Kelola Stand Saya
                    </Button>
                  </Link>
                  <Button 
                    onClick={() => setShowProductManagement(true)}
                    className="w-full justify-start" 
                    variant="outline"
                  >
                    <Package className="mr-2 h-4 w-4" />
                    Kelola Produk Saya
                  </Button>
                </>
              ) : (
                <Button 
                  onClick={() => setShowCreateForm(true)}
                  className="w-full justify-start bg-emerald-600 hover:bg-emerald-700 text-white"
                >
                  <Store className="mr-2 h-4 w-4" />
                  Buat Stand Sekarang
                </Button>
              )}
              <Link href="/wishlist">
                <Button className="w-full justify-start" variant="outline">
                  <Heart className="mr-2 h-4 w-4" />
                  Lihat Wishlist Saya
                </Button>
              </Link>
              <Link href="/">
                <Button className="w-full justify-start" variant="outline">
                  <ShoppingBag className="mr-2 h-4 w-4" />
                  Jelajahi Produk
                </Button>
              </Link>
              <Link href="/stands">
                <Button className="w-full justify-start" variant="outline">
                  <Users className="mr-2 h-4 w-4" />
                  Lihat Semua Stand
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>
                {standData?.hasStand ? "Informasi Stand" : "Aktivitas Terbaru"}
              </CardTitle>
              <CardDescription>
                {standData?.hasStand 
                  ? "Detail tentang stand Anda" 
                  : "Riwayat aktivitas Anda di platform"
                }
              </CardDescription>
            </CardHeader>
            <CardContent>
              {standData?.hasStand ? (
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="font-medium">Nama Stand:</span>
                    <span>{standData.stand.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Kelas:</span>
                    <span>{standData.stand.className}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Jumlah Produk:</span>
                    <span>{standData.productsCount} produk</span>
                  </div>
                  {standData.stand.location && (
                    <div className="flex justify-between">
                      <span className="font-medium">Lokasi:</span>
                      <span>{standData.stand.location}</span>
                    </div>
                  )}
                  {standData.stand.contact && (
                    <div className="flex justify-between">
                      <span className="font-medium">Kontak:</span>
                      <span>{standData.stand.contact}</span>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <p className="text-sm">Login berhasil</p>
                    <span className="text-xs text-muted-foreground ml-auto">Baru saja</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <p className="text-sm">Mengunjungi halaman dashboard</p>
                    <span className="text-xs text-muted-foreground ml-auto">Baru saja</span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Profile Info */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Informasi Profil</CardTitle>
            <CardDescription>
              Detail akun Anda
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="font-medium">Nama:</span>
                <span>{session?.user?.name || "Tidak diketahui"}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Email:</span>
                <span>{session?.user?.email || "Tidak diketahui"}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Status:</span>
                <span className="text-green-600 font-medium">Aktif</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
