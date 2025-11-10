import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root' // ✅ only here, not in any component’s providers
})
export class VideoService {
  private api = 'http://localhost:5193/api/video';
  constructor(private http: HttpClient) {}

  getVideos() {
    return this.http.get<any[]>(this.api);
  }

  getVideo(id: number) {
    return this.http.get(`${this.api}/${id}`, { responseType: 'blob' });
  }

  upload(form: FormData) {
    return this.http.post(this.api + '/upload', form);
  }
}
