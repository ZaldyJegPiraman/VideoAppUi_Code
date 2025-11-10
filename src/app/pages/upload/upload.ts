import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient, HttpEventType } from '@angular/common/http';

@Component({
  selector: 'app-upload',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './upload.html',
  styleUrls: ['./upload.css']
})
export class Upload {
  title = '';
  description = '';
  category = '';
  file!: File;
  progress = 0;
  message = '';

  constructor(private http: HttpClient, private router: Router) {}

  onFileSelected(event: any) {
    const selectedFile = event.target.files[0];
    if (!selectedFile) return;

    const allowed = ['video/mp4', 'video/avi', 'video/quicktime'];
    if (!allowed.includes(selectedFile.type)) {
      this.message = '❌ Invalid file type. Only MP4, AVI, and MOV are allowed.';
      this.file = undefined!;
      return;
    }

    if (selectedFile.size > 100 * 1024 * 1024) {
      this.message = '❌ File too large. Max 100 MB allowed.';
      this.file = undefined!;
      return;
    }

    this.file = selectedFile;
    this.message = `✅ Ready to upload: ${selectedFile.name}`;
  }

  upload() {
    if (!this.file) {
      this.message = '⚠️ Please select a valid video file first.';
      return;
    }

    const formData = new FormData();
    formData.append('title', this.title);
    formData.append('description', this.description);
    formData.append('category', this.category);
    formData.append('file', this.file);

    this.progress = 0;
    this.message = 'Uploading...';

    this.http.post<any>('http://localhost:5193/api/video/upload', formData, {
      reportProgress: true,
      observe: 'events'
    })
    .subscribe({
      next: (event) => {
        if (event.type === HttpEventType.UploadProgress && event.total) {
          this.progress = Math.round(100 * event.loaded / event.total);
        } else if (event.type === HttpEventType.Response) {
          this.message = '✅ Upload complete!';
          console.log('Upload result:', event.body);
          this.router.navigate(['/video', event.body.id]); // redirect to video page
        }
      },
      error: (err) => {
        console.error('Upload error:', err);
        this.message = '❌ Upload failed. Please try again.';
      }
    });
  }
}
