import { ApplicationConfig, provideBrowserGlobalErrorListeners, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { LucideAngularModule } from 'lucide-angular';
import {
  Sun, Moon, Download, Code2, BriefcaseBusiness, ExternalLink,
  Mail, Phone, MapPin, Menu, X, CheckCircle, AlertCircle, Loader2,
  Database, Sparkles, Layers, Terminal,
} from 'lucide-angular';

const icons = {
  Sun, Moon, Download, Code2, BriefcaseBusiness, ExternalLink,
  Mail, Phone, MapPin, Menu, X, CheckCircle, AlertCircle, Loader2,
  Database, Sparkles, Layers, Terminal,
};

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    importProvidersFrom(LucideAngularModule.pick(icons)),
  ],
};
