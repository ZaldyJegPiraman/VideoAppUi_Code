import { NgModule, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Navbar } from './components/navbar/navbar';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';
import { RouterModule, Routes } from '@angular/router';

import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { Upload } from './pages/upload/upload';
import { Video } from './pages/video/video' ;
import { provideHttpClient } from '@angular/common/http';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';  // ✅ add this
const routes: Routes = [
  { path: '', component: Home },
  { path: 'upload', component: Upload},
  { path: 'video/:id', component: Video },
   { path: '**', redirectTo: '' } // fallback
];

@NgModule({
   exports: [RouterModule],
  declarations: [
    App,
  ],
  imports: [
    BrowserModule,FormsModule,Upload,
    AppRoutingModule,
    RouterModule.forRoot(routes),
    Navbar,
    BrowserAnimationsModule,  // required for Angular Material
    Video,
    HttpClientModule // ✅ traditional module-based import
  ],
  providers: [
    //  provideBrowserGlobalErrorListeners(),
    //  provideZonelessChangeDetection(),
     provideHttpClient(), // ✅ this fixes NG0201,
      provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
