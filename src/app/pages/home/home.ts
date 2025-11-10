// home.component.ts
import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { VideoService } from '../../services/video-service';
import { Router } from '@angular/router';
import { ChangeDetectorRef } from '@angular/core';


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home implements OnInit {
  videos: any[] = [];
 groupedVideos: { [key: string]: any[] } = {};
  constructor(private videoService: VideoService,private router: Router,
  private cdr: ChangeDetectorRef) {
  
  }

  ngOnInit() {
     this.videoService.getVideos().subscribe({
       next: (res) => {
         console.log('Videos loaded:', res);
         this.videos = res;
         this.groupVideosByCategory();

  this.cdr.detectChanges(); // ✅ manually trigger detection after data update
       },
       error: (err) => console.error('Error fetching videos:', err)
     });
   }


  private groupVideosByCategory() {
    this.groupedVideos = this.videos.reduce((acc, video) => {
      const category = video.category || 'Uncategorized';
      if (!acc[category]) acc[category] = [];
      acc[category].push(video);
      return acc;
    }, {});
  }

}
