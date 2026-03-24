import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginComponent } from './login/login.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { NgChartsModule } from 'ng2-charts';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { MetricsService } from './metrics.service';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatCardModule} from '@angular/material/card';
 
 
 
 
@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    DashboardComponent,
   
 
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    NgChartsModule,
    FormsModule,
    HttpClientModule,
    BrowserAnimationsModule,
    MatCardModule
   
 
  ],
  providers: [MetricsService],
  bootstrap: [AppComponent]
})
export class AppModule { }
