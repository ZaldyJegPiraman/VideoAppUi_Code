import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-video',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './video.html',
  styleUrls: ['./video.css']
})
export class Video implements OnInit {
  video: any;
  isLoading = true;
  errorMessage = '';

 constructor(private route: ActivatedRoute,
            private http: HttpClient,
            private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    // ✅ Watch for route changes instead of one-time snapshot
    this.route.paramMap.subscribe(params => {
      const id = Number(params.get('id'));
      if (id) this.loadVideoById(id);
    });
  }



loadVideoById(id: number) {
  this.isLoading = true;
  this.http.get<any>(`http://localhost:5193/api/video/${id}`).subscribe({
    next: (res) => {
      console.log('Video loaded:', res);
      this.video = res;
      this.isLoading = false;

      // ✅ manually trigger change detection
      this.cdr.detectChanges();
    },
    error: (err) => {
      console.error('Error fetching video:', err);
      this.errorMessage = 'Unable to load video.';
      this.isLoading = false;
      this.cdr.detectChanges();
    }
  });
}

}
