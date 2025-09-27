import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { SidebarComponent } from './shared/sidebar/sidebar.component';
import { UserDetailsComponent } from './features/user-details/user-details.component';
import { UserInfoComponent } from './features/user-info/user-info.component';
import { MembershipComponent } from './features/membership/membership.component';
import { TransactionHistoryComponent } from './features/transaction-history/transaction-history.component';

@NgModule({
  declarations: [
    AppComponent,
    SidebarComponent,
    UserDetailsComponent,
    UserInfoComponent,
    MembershipComponent,
    TransactionHistoryComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}
