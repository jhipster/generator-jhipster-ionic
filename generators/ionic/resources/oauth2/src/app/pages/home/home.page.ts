import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import {
  NavController,
  Platform,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
  IonButton,
  IonIcon,
} from '@ionic/angular/standalone';
import { TranslateModule } from '@ngx-translate/core';
import { Account } from 'src/model/account.model';
import { AccountService } from '#app/services/auth/account.service';
import { LoginService } from '#app/services/login/login.service';
import { environment } from '../../../environments/environment';

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonButton, IonIcon, TranslateModule],
})
export class HomePage implements OnInit {
  account: Account;

  constructor(
    public navController: NavController,
    private accountService: AccountService,
    private loginService: LoginService,
    private platform: Platform,
  ) {}

  ngOnInit() {
    this.accountService.identity().then(account => {
      if (account === null) {
        this.goBackToHomePage();
      } else {
        this.account = account;
      }
    });
  }

  isAuthenticated() {
    return this.accountService.isAuthenticated();
  }

  async logout() {
    await this.loginService.logout();
    this.goBackToHomePage();
    // special handling for Auth0 and Okta; it breaks logout for Keycloak
    if (this.platform.is('capacitor') && !environment.oidcConfig.server_host.includes('jhipster')) {
      window.location.reload(); // enabling fails with Keycloak and iOS
    }
  }

  private goBackToHomePage(): void {
    this.navController.navigateRoot('');
  }
}
