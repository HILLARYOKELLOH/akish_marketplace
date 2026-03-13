import { Injectable } from '@angular/core';
import { environment } from 'src/enviroments/environment';

@Injectable({ providedIn: 'root' })
export class CloudinaryService {
  private cloudName = environment.cloudinaryCloud;
  private base = `https://res.cloudinary.com/${this.cloudName}/image/upload`;
  private uploadPreset = 'products_unsigned';

  // Build optimized URL
  getUrl(publicId: string, options: {
    width?: number;
    height?: number;
    crop?: string;
    quality?: string;
  } = {}): string {
    const { width, height, crop = 'fill', quality = 'auto' } = options;
    const transforms = [
      width ? `w_${width}` : '',
      height ? `h_${height}` : '',
      `c_${crop}`,
      `q_${quality}`,
      'f_auto'
    ].filter(Boolean).join(',');

    return `${this.base}/${transforms}/${publicId}`;
  }

  // Upload image from browser
  async uploadImage(file: File, folder = 'products'): Promise<string> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', this.uploadPreset);
    formData.append('folder', folder);

    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${this.cloudName}/image/upload`,
      { method: 'POST', body: formData }
    );

    if (!res.ok) throw new Error('Cloudinary upload failed');

    const data = await res.json();
    return data.public_id; // store this in Supabase
  }
}