import { ChangeDetectionStrategy, Component, OnDestroy, OnInit } from '@angular/core';
import { NavController, IonHeader, IonToolbar, IonTitle, IonContent, IonButton } from '@ionic/angular/standalone';
import { TranslateModule } from '@ngx-translate/core';
import { AuthActions, AuthService, IAuthAction } from 'ionic-appauth';
import { Subscription } from 'rxjs';
import { environment } from '../../../environments/environment';

const { audience } = environment;

@Component({
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-welcome',
  templateUrl: 'welcome.page.html',
  styleUrls: ['welcome.page.scss'],
  standalone: true,
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButton, TranslateModule],
})
export class WelcomePage implements OnInit, OnDestroy {
  action: IAuthAction;
  sub: Subscription;

  constructor(
    private authService: AuthService,
    private navController: NavController,
  ) {}

  ngOnInit() {
    this.sub = this.authService.events$.subscribe(action => this.onAction(action));
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
  }

  signIn() {
    this.authService.signIn({ audience }).catch(error => console.error(`Sign in error: ${error}`));
  }

  private onAction(action: IAuthAction) {
    if (action.action === AuthActions.LoadTokenFromStorageSuccess || action.action === AuthActions.SignInSuccess) {
      this.navController.navigateRoot('/tabs');
    }
  }
}
