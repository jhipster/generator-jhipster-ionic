import { Platform } from '@ionic/angular';
import { Browser, DefaultBrowser } from 'ionic-appauth';
import { CapacitorBrowser } from 'ionic-appauth/lib/capacitor';

// On the web, sign in redirects in the same window, so there's no browser window for CapacitorBrowser to close.
export const browserFactory = (platform: Platform): Browser => (platform.is('hybrid') ? new CapacitorBrowser() : new DefaultBrowser());
