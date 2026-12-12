// Unified Ads Abstraction Layer for HabiPal
// Banner containers stay completely hidden (zero dimensions and zero borders)
// until an ad creative is actually loaded via setBannerLoaded(true).

export type AdPlacementKind = 'banner' | 'interstitial' | 'rewarded';

export interface ActiveAdSession {
  id: string;
  kind: 'interstitial' | 'rewarded';
  durationSec: number;
  personalized: boolean;
  label: string;
  onComplete: () => void;
  onCancel?: () => void;
}

export interface AdBannerState {
  visible: boolean;
  loaded: boolean;
  personalized: boolean;
  creativeText?: string;
}

export interface AdPolicyContext {
  installedAt: string;
  removeAdsPurchased: boolean;
  personalizedAds: boolean;
  consentDecided: boolean;
  currentScreen: 'onboarding' | 'consent' | 'home' | 'habits' | 'shop' | 'stats' | 'settings' | 'legal';
}

const THREE_DAYS_MS = 3 * 24 * 60 * 60 * 1000;
const INTERSTITIAL_COOLDOWN_MS = 5 * 60 * 1000;
const LAST_INTERSTITIAL_KEY = 'habipal_last_interstitial_ts';

type Listener = () => void;

class AdService {
  private activeAd: ActiveAdSession | null = null;
  private bannerState: AdBannerState = {
    visible: false,
    loaded: false,
    personalized: false,
  };
  private listeners = new Set<Listener>();
  private policyContext: AdPolicyContext = {
    installedAt: new Date().toISOString(),
    removeAdsPurchased: false,
    personalizedAds: false,
    consentDecided: false,
    currentScreen: 'home',
  };

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private emit(): void {
    this.listeners.forEach((l) => l());
  }

  updateContext(partial: Partial<AdPolicyContext>): void {
    this.policyContext = {...this.policyContext, ...partial};
    if (this.isBlockedScreen() || this.policyContext.removeAdsPurchased || !this.policyContext.consentDecided) {
      if (this.bannerState.visible) {
        this.bannerState = {
          ...this.bannerState,
          visible: false,
          personalized: this.policyContext.personalizedAds,
        };
        this.emit();
      }
    }
  }

  private isBlockedScreen(): boolean {
    return (
      this.policyContext.currentScreen === 'onboarding' ||
      this.policyContext.currentScreen === 'consent' ||
      this.policyContext.currentScreen === 'settings'
    );
  }

  private getLastInterstitialTs(): number {
    try {
      const raw = localStorage.getItem(LAST_INTERSTITIAL_KEY);
      return raw ? Number(raw) || 0 : 0;
    } catch {
      return 0;
    }
  }

  private setLastInterstitialTs(ts: number): void {
    try {
      localStorage.setItem(LAST_INTERSTITIAL_KEY, String(ts));
    } catch {
      // Ignore storage failures
    }
  }

  canShowInterstitial(): boolean {
    if (this.policyContext.removeAdsPurchased) return false;
    if (!this.policyContext.consentDecided) return false;
    if (this.isBlockedScreen()) return false;
    if (this.activeAd) return false;

    const installedMs = Date.parse(this.policyContext.installedAt);
    if (!Number.isNaN(installedMs) && Date.now() - installedMs < THREE_DAYS_MS) {
      return false;
    }

    const lastTs = this.getLastInterstitialTs();
    if (Date.now() - lastTs < INTERSTITIAL_COOLDOWN_MS) {
      return false;
    }

    return true;
  }

  showBanner(): void {
    if (this.policyContext.removeAdsPurchased || !this.policyContext.consentDecided || this.isBlockedScreen()) {
      this.bannerState = {
        ...this.bannerState,
        visible: false,
        personalized: this.policyContext.personalizedAds,
      };
      this.emit();
      return;
    }
    this.bannerState = {
      ...this.bannerState,
      visible: true,
      personalized: this.policyContext.personalizedAds,
    };
    this.emit();
  }

  setBannerLoaded(loaded: boolean, creativeText?: string): void {
    this.bannerState = {
      ...this.bannerState,
      loaded,
      creativeText,
    };
    this.emit();
  }

  hideBanner(): void {
    if (!this.bannerState.visible && !this.bannerState.loaded) return;
    this.bannerState = {
      ...this.bannerState,
      visible: false,
      loaded: false,
      personalized: this.policyContext.personalizedAds,
    };
    this.emit();
  }

  showInterstitial(onClosed?: () => void): boolean {
    if (!this.canShowInterstitial()) {
      onClosed?.();
      return false;
    }
    this.setLastInterstitialTs(Date.now());
    this.activeAd = {
      id: `interstitial_${Date.now()}`,
      kind: 'interstitial',
      durationSec: 3,
      personalized: this.policyContext.personalizedAds,
      label: 'Ad placeholder',
      onComplete: () => {
        this.activeAd = null;
        this.emit();
        onClosed?.();
      },
    };
    this.emit();
    return true;
  }

  showRewardedAd(onReward: () => void, onCancel?: () => void): void {
    if (this.activeAd) return;
    if (this.policyContext.removeAdsPurchased) {
      onReward();
      return;
    }
    this.activeAd = {
      id: `rewarded_${Date.now()}`,
      kind: 'rewarded',
      durationSec: 3,
      personalized: this.policyContext.personalizedAds,
      label: 'Ad placeholder',
      onComplete: () => {
        this.activeAd = null;
        this.emit();
        onReward();
      },
      onCancel: () => {
        this.activeAd = null;
        this.emit();
        onCancel?.();
      },
    };
    this.emit();
  }

  getActiveAd(): ActiveAdSession | null {
    return this.activeAd;
  }

  getBannerState(): AdBannerState {
    return this.bannerState;
  }
}

export const adService = new AdService();

export function showBanner(): void {
  adService.showBanner();
}

export function showInterstitial(onClosed?: () => void): boolean {
  return adService.showInterstitial(onClosed);
}

export function showRewardedAd(onReward: () => void, onCancel?: () => void): void {
  adService.showRewardedAd(onReward, onCancel);
}
