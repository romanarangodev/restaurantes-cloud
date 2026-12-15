import { Injectable, OnDestroy } from '@angular/core';

import Echo from 'laravel-echo';
import Pusher from 'pusher-js';

import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class RealtimeService implements OnDestroy {
  private echo: Echo<'pusher'>;

  // Evento cuando el menú cambia
  private menuUpdatedSubject = new Subject<void>();
  menuUpdated$ = this.menuUpdatedSubject.asObservable();

  // Evento cuando expira la sesión del menú
  private sessionExpiredSubject = new Subject<void>();
  sessionExpired$ = this.sessionExpiredSubject.asObservable();

  // --------------------------------------------------
  // TIMER 1: pestaña oculta durante 5 minutos
  // --------------------------------------------------

  private inactivityTimer: ReturnType<typeof setTimeout> | null = null;

  private readonly INACTIVITY_TIME = 5 * 60 * 1000;

  private disconnectedByInactivity = false;

  // --------------------------------------------------
  // TIMER 2: sesión completa de 5 minutos
  // --------------------------------------------------

  private sessionTimer: ReturnType<typeof setTimeout> | null = null;

  private readonly SESSION_TIME = 15 * 60 * 1000;

  private sessionExpired = false;

  // Handler para visibilitychange
  private visibilityHandler = () => {
    this.onVisibilityChange();
  };

  constructor() {
    (window as any).Pusher = Pusher;

    this.echo = new Echo({
      broadcaster: 'pusher',
      key: 'YOUR_PUSHER_APP_KEY',
      cluster: 'us2',
      forceTLS: true,
    });

    this.escucharMenus();

    document.addEventListener('visibilitychange', this.visibilityHandler);

    // Iniciar sesión de 15 minutos
    this.iniciarSessionTimer();
  }

  // ==================================================
  // PUSHER
  // ==================================================

  private escucharMenus() {
    this.echo.channel('menus').listen('.menu.updated', () => {
      console.log('Pusher: menú actualizado');

      this.menuUpdatedSubject.next();
    });
  }

  private getPusher(): Pusher | null {
    return (this.echo.connector as any).pusher ?? null;
  }

  private desconectarPusher() {
    const pusher = this.getPusher();

    if (!pusher) {
      return;
    }

    if (pusher.connection.state !== 'disconnected') {
      pusher.disconnect();

      console.log('Pusher desconectado.');
    }
  }

  private conectarPusher() {
    const pusher = this.getPusher();

    if (!pusher) {
      return;
    }

    if (pusher.connection.state === 'disconnected') {
      pusher.connect();

      console.log('Pusher reconectando...');
    }
  }

  // ==================================================
  // TIMER DE SESIÓN
  // ==================================================

  private iniciarSessionTimer() {
    this.cancelarSessionTimer();

    this.sessionExpired = false;

    console.log('Sesión del menú iniciada. Duración: 5 minutos.');
    //this.conectarPusher();

    this.sessionTimer = setTimeout(() => {
      this.expirarSesion();
    }, this.SESSION_TIME);
  }

  private cancelarSessionTimer() {
    if (this.sessionTimer !== null) {
      clearTimeout(this.sessionTimer);

      this.sessionTimer = null;
    }
  }

  private expirarSesion() {
    if (this.sessionExpired) {
      return;
    }

    this.sessionExpired = true;

    console.log('Sesión del menú expirada.');

    // Cancelamos cualquier timer de pestaña
    this.cancelarTemporizadorInactividad();

    // Desconectamos Pusher
    this.desconectarPusher();

    // Avisamos al componente
    this.sessionExpiredSubject.next();
  }

  // ==================================================
  // TIMER DE PESTAÑA OCULTA
  // ==================================================

  private onVisibilityChange() {
    // Si la sesión ya terminó no hacemos nada
    if (this.sessionExpired) {
      return;
    }

    if (document.visibilityState === 'hidden') {
      console.log('Pestaña oculta. Iniciando temporizador de 5 minutos.');

      this.iniciarTemporizadorInactividad();
    } else {
      console.log('Pestaña visible.');

      this.cancelarTemporizadorInactividad();

      if (this.disconnectedByInactivity) {
        console.log('Reconectando Pusher...');

        this.conectarPusher();

        this.disconnectedByInactivity = false;

        // Como estuvimos desconectados,
        // volvemos a consultar el menú.
        this.menuUpdatedSubject.next();
      }
    }
  }

  private iniciarTemporizadorInactividad() {
    this.cancelarTemporizadorInactividad();

    this.inactivityTimer = setTimeout(() => {
      if (document.visibilityState === 'hidden' && !this.sessionExpired) {
        console.log('5 minutos con la pestaña oculta. Desconectando Pusher.');

        this.desconectarPusher();

        this.disconnectedByInactivity = true;
      }
    }, this.INACTIVITY_TIME);
  }

  private cancelarTemporizadorInactividad() {
    if (this.inactivityTimer !== null) {
      clearTimeout(this.inactivityTimer);

      this.inactivityTimer = null;
    }
  }

  // ==================================================
  // RECARGAR MENÚ / NUEVA SESIÓN
  // ==================================================

  public reiniciarSesion() {
    console.log('Reiniciando sesión del menú.');

    this.cancelarSessionTimer();

    this.cancelarTemporizadorInactividad();

    this.sessionExpired = false;

    this.disconnectedByInactivity = false;

    // Volver a conectar Pusher
    this.conectarPusher();

    // Iniciar nuevamente los 5 minutos
    this.iniciarSessionTimer();

    // Indicar que hay que volver a cargar los menús
    this.menuUpdatedSubject.next();
  }

  // ==================================================
  // CLEANUP
  // ==================================================

  ngOnDestroy() {
    this.cancelarSessionTimer();

    this.cancelarTemporizadorInactividad();

    document.removeEventListener('visibilitychange', this.visibilityHandler);

    this.desconectarPusher();
  }
}
