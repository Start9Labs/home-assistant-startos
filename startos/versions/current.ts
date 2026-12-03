import { VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '2026.12.0:0',
  releaseNotes: {
    en_US: `Updated Home Assistant to 2026.12.0.

- Home Assistant Cloud is renamed Home Assistant Link; existing subscriptions keep working unchanged.
- New cover dialog, a unified camera player, multi-press and hold triggers for buttons, voice timers as entities, and battery charge and discharge tracking in the Energy dashboard.
- Breaking: the Fitbit and Crownstone integrations are removed, Z-Wave requires zwave-js-server 3.12.0 or later, and several integrations rename states or attributes. Check the backward-incompatible changes before updating.

Full release notes: https://www.home-assistant.io/blog/2026/12/02/release-202612/`,
    es_ES: `Actualiza Home Assistant a 2026.12.0.

- Home Assistant Cloud pasa a llamarse Home Assistant Link; las suscripciones existentes siguen funcionando sin cambios.
- Nuevo diálogo para persianas y cubiertas, un reproductor de cámara unificado, disparadores de pulsación múltiple y mantenida para botones, temporizadores de voz como entidades y seguimiento de carga y descarga de baterías en el panel de Energía.
- Cambios incompatibles: se eliminan las integraciones Fitbit y Crownstone, Z-Wave requiere zwave-js-server 3.12.0 o posterior y varias integraciones cambian el nombre de estados o atributos. Revisa los cambios incompatibles antes de actualizar.

Notas completas: https://www.home-assistant.io/blog/2026/12/02/release-202612/`,
    de_DE: `Aktualisiert Home Assistant auf 2026.12.0.

- Home Assistant Cloud heißt jetzt Home Assistant Link; bestehende Abonnements funktionieren unverändert weiter.
- Neuer Dialog für Rollläden und Abdeckungen, ein einheitlicher Kamera-Player, Mehrfachdruck- und Halte-Auslöser für Taster, Sprach-Timer als Entitäten sowie getrennte Erfassung von Laden und Entladen der Batterie im Energie-Dashboard.
- Inkompatible Änderungen: Die Integrationen Fitbit und Crownstone entfallen, Z-Wave erfordert zwave-js-server 3.12.0 oder neuer, und mehrere Integrationen benennen Zustände oder Attribute um. Prüfe die inkompatiblen Änderungen vor dem Update.

Vollständige Versionshinweise: https://www.home-assistant.io/blog/2026/12/02/release-202612/`,
    pl_PL: `Aktualizuje Home Assistant do 2026.12.0.

- Home Assistant Cloud zmienia nazwę na Home Assistant Link; istniejące subskrypcje działają bez zmian.
- Nowe okno sterowania roletami i osłonami, ujednolicony odtwarzacz kamer, wyzwalacze wielokrotnego naciśnięcia i przytrzymania przycisków, timery głosowe jako encje oraz osobne śledzenie ładowania i rozładowania baterii w panelu Energia.
- Zmiany niezgodne wstecz: usunięto integracje Fitbit i Crownstone, Z-Wave wymaga zwave-js-server 3.12.0 lub nowszego, a kilka integracji zmienia nazwy stanów lub atrybutów. Przed aktualizacją sprawdź listę zmian niezgodnych wstecz.

Pełne informacje o wydaniu: https://www.home-assistant.io/blog/2026/12/02/release-202612/`,
    fr_FR: `Met à jour Home Assistant vers 2026.12.0.

- Home Assistant Cloud devient Home Assistant Link ; les abonnements existants continuent de fonctionner sans changement.
- Nouvelle boîte de dialogue pour les volets et ouvrants, un lecteur de caméra unifié, des déclencheurs d’appui multiple et d’appui long pour les boutons, des minuteurs vocaux sous forme d’entités et le suivi séparé de la charge et de la décharge des batteries dans le tableau de bord Énergie.
- Changements incompatibles : les intégrations Fitbit et Crownstone sont supprimées, Z-Wave exige zwave-js-server 3.12.0 ou plus récent, et plusieurs intégrations renomment des états ou des attributs. Consultez les changements incompatibles avant la mise à jour.

Notes complètes : https://www.home-assistant.io/blog/2026/12/02/release-202612/`,
  },
  migrations: {},
})
