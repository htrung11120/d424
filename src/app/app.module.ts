import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavBarComponent } from './components/nav-bar/nav-bar.component';
import { HomeComponent } from './pages/home/home.component';
import { HomeBannerComponent } from './components/home-banner/home-banner.component';
import { PolicyComponent } from './components/policy/policy.component';
import { TopSellersComponent } from './components/top-sellers/top-sellers.component';
import { FooterComponent } from './components/footer/footer.component';
import { LoginComponent } from './pages/login/login.component';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { RegisterComponent } from './pages/register/register.component';
import { UserProfileComponent } from './components/user-profile/user-profile.component';
import { LeftPannelComponent } from './components/left-pannel/left-pannel.component';
import { SettingsComponent } from './components/settings/settings.component';
import { UserInforComponent } from './components/user-infor/user-infor.component';

import { OrderTrackingComponent } from './components/order-tracking/order-tracking.component';
import { CreateOrderComponent } from './components/create-order/create-order.component';
import { ProductsComponent } from './components/products/products.component';
import { AboutComponent } from './pages/about/about.component';
import { ContactUsComponent } from './pages/contact-us/contact-us.component';

@NgModule({
  declarations: [
    AppComponent,
    NavBarComponent,
    HomeComponent,
    HomeBannerComponent,
    PolicyComponent,
    TopSellersComponent,
    FooterComponent,
    LoginComponent,
    RegisterComponent,
    UserProfileComponent,
    LeftPannelComponent,
    SettingsComponent,
    UserInforComponent,
    OrderTrackingComponent,
    CreateOrderComponent,
  ProductsComponent,
  AboutComponent,
  ContactUsComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    RouterModule,
    FormsModule,
    HttpClientModule,
  ],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
