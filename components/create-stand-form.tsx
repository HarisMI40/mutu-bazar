"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useRouter } from "next/navigation";

interface CreateStandFormProps {
  onSuccess?: () => void;
}

export default function CreateStandForm({ onSuccess }: CreateStandFormProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [bannerImageFile, setBannerImageFile] = useState<File | null>(null);
  const [bannerPreview, setBannerPreview] = useState<string>("");
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    className: "",
    location: "",
    description: "",
    students: "",
    contact: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const formDataToSend = new FormData();
      formDataToSend.append("name", formData.name);
      formDataToSend.append("className", formData.className);
      formDataToSend.append("location", formData.location);
      formDataToSend.append("description", formData.description);
      formDataToSend.append("students", formData.students);
      formDataToSend.append("contact", formData.contact);

      if (bannerImageFile) {
        formDataToSend.append("bannerImage", bannerImageFile);
      }

      const response = await fetch("/api/stand", {
        method: "POST",
        body: formDataToSend,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to create stand");
      }

      // Success
      onSuccess?.();
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleBannerImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setBannerImageFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setBannerPreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Buat Stand Baru</CardTitle>
        <CardDescription>
          Isi informasi tentang stand yang ingin Anda buat
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nama Stand *</Label>
              <Input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Nama stand Anda"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="className">Nama Kelas *</Label>
              <Input
                id="className"
                name="className"
                value={formData.className}
                onChange={handleChange}
                placeholder="Contoh: XII RPL 1"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="location">Lokasi</Label>
            <Input
              id="location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Lokasi stand (opsional)"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Deskripsi *</Label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Deskripsikan stand Anda..."
              required
              className="w-full min-h-[100px] px-3 py-2 border border-input bg-background text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 rounded-md"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="bannerImage">Gambar Banner *</Label>
            <Input
              id="bannerImage"
              type="file"
              accept="image/*"
              onChange={handleBannerImageChange}
              className="cursor-pointer"
              required
            />
            {bannerPreview && (
              <div className="mt-2">
                <img
                  src={bannerPreview}
                  alt="Banner Preview"
                  className="w-full h-32 object-cover rounded-md border"
                />
              </div>
            )}
            <p className="text-sm text-gray-500">
              Upload gambar banner untuk stand Anda (maksimal 5MB)
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="students">Nama Siswa</Label>
              <Input
                id="students"
                name="students"
                value={formData.students}
                onChange={handleChange}
                placeholder="Nama-nama siswa (opsional)"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="contact">Kontak</Label>
              <Input
                id="contact"
                name="contact"
                value={formData.contact}
                onChange={handleChange}
                placeholder="WhatsApp/Email (opsional)"
              />
            </div>
          </div>

          <Button type="submit" disabled={loading} className="w-full">
            {loading ? "Membuat Stand..." : "Buat Stand"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
