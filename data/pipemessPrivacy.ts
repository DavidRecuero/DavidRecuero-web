import type { LegalDocument, LegalLang, LegalSection } from './legalDocument';
import { DELETE_ACCOUNT_URL, PIPEMESS_CONTACT_EMAIL } from './pipemessLinks';

// Kept for the existing imports (tests, other pages)
export type PrivacyLang = LegalLang;
export type PrivacySection = LegalSection;
export type PrivacyPolicy = LegalDocument;

export const PRIVACY_CONTACT_EMAIL = PIPEMESS_CONTACT_EMAIL;

export const privacyPolicies: PrivacyPolicy[] = [
  {
    lang: 'en',
    languageName: 'English',
    title: 'Pipe Mess – Privacy Policy',
    lastUpdated: 'Last updated: 5 December 2026',
    intro: [
      'This privacy policy explains what personal data the mobile game Pipe Mess (the "Game") processes, why, and what rights you have. The Game is developed by David Recuero, who is the data controller.',
      `If you have any question about this policy or your data, write to ${PRIVACY_CONTACT_EMAIL}.`,
    ],
    sections: [
      {
        heading: '1. Your game account and cloud save',
        paragraphs: [
          'To save your progress in the cloud, so you can continue on another device or after reinstalling, the Game creates a game account for you automatically the first time it connects to the internet. No registration, email or password is needed. If you play with Google Play Games, the account is linked to your Play Games player ID, so it is the same on every device where you sign in. If you play as a guest, the account is anonymous and belongs to that installation of the Game.',
          'The account stores: a player ID created for the Game, the link to your Play Games player ID (if you use Play Games), a copy of your game progress (current level, coins, boosters and the date of the last save) and your in-app purchases (whether you bought "Remove ads" and the order identifiers of your last purchases, see section 7). The player ID is shown at the bottom of the Settings screen, so you can give it to support.',
          'This service is provided by Unity Gaming Services (Authentication and Cloud Save), from Unity Technologies, which processes the data on behalf of the developer, as a data processor. Like any online service, Unity also processes the technical data needed to provide it, such as your IP address, device model and app version. More information in the Unity Privacy Policy (https://unity.com/legal/privacy-policy).',
          'The Game also uses Unity Remote Config, another Unity Gaming Services product, to adjust its settings (for example difficulty, prices, rewards and how often ads are shown) and to try different versions of them. To choose the settings that fit you, the Game sends it your progress: current level, coins, days played, days since you last played and failed attempts in a row. This data is used only for that, not for advertising.',
          'The Game works without an internet connection: your progress is then saved on your device and uploaded the next time it connects.',
        ],
      },
      {
        heading: '2. Data processed when you sign in with Google Play Games',
        paragraphs: [
          'Signing in with Google Play Games is optional: you can play the whole Game as a guest. If you sign in, the Game receives from Google your Play Games player ID, your Play Games display name and the URL of your profile picture, plus a one-time code that it hands to Unity to sign you in to your game account.',
          'Your Play Games name and picture are used only to show them in the Game. They are kept in memory while the Game is running and are not sent to any server of the developer or of Unity.',
          'Google provides the sign-in service and processes this data, together with technical diagnostics of its own software, under the Google Privacy Policy (https://policies.google.com/privacy). You can manage or delete your Play Games profile and its data at https://play.google.com/games/profile or in your Google Account.',
        ],
      },
      {
        heading: '3. Data stored on your device',
        paragraphs: [
          'The Game also keeps on your device your progress (the same data as in the cloud save), your settings (language, music and sound effects), your privacy choice (whether you allow analytics, with the date and the version of the question you answered, so the Game does not ask you again) and the session of your game account, so it can sign you in again without asking. The settings and the privacy choice are not sent anywhere. If ads are shown, Google’s consent tool also keeps your ad choices on your device (section 6). If you allow analytics, the events waiting to be sent are also kept for a short time in a local file. This data is deleted when you clear the app data or uninstall the Game.',
        ],
      },
      {
        heading: '4. Analytics and error reports (only if you allow them)',
        paragraphs: [
          'The first time you open the Game, it asks whether you allow analytics. Only if you tap Accept does the Game use GameAnalytics to understand how it is played (for example, which levels are too hard), to balance it and to find errors. If you tap Reject, the analytics tool is not started and nothing is sent. You can change your choice at any time in Settings, Privacy: from then on, nothing more is sent.',
          'GameAnalytics (GameAnalytics ApS, Denmark, and its affiliate GameAnalytics Limited, United Kingdom) processes this data on behalf of the developer, as a data processor, and only to provide the analytics service. The developer only sees statistics, not information that identifies you. More information in the GameAnalytics privacy notice (https://gameanalytics.com/privacy).',
        ],
      },
      {
        heading: '5. What the analytics collect',
        bullets: [
          'Identifiers of the device: a random identifier created by the analytics tool and, when Android provides them, the advertising ID and the app set ID (they are not your name, your email or your game account). If you opt out of personalised ads in the settings of your device, Android does not provide the advertising ID.',
          'Basic technical data of the device and the app, such as the device model, the Android version, the connection type, the app version and your approximate country, worked out from your IP address.',
          'When you open and close the Game and how long you play.',
          'What happens in the game: levels started, won, lost or abandoned; coins earned and spent; boosters used; lives bought; purchases in the shop (and, for real-money purchases, the price and the Google Play receipt, to count the Game’s revenue); and ads shown.',
          'Errors and crashes of the Game, with technical details of the failure.',
        ],
      },
      {
        heading: '6. Advertising',
        paragraphs: [
          'The Game can show ads: a banner at the bottom of the screen during levels and, sometimes, a full-screen ad between levels. The developer can turn them on or off, so you may not see them in every version. If you buy "Remove ads" (section 7), the Game does not show you ads any more.',
          'The ads are provided by Google AdMob (Google Ireland Limited in the European Economic Area, the United Kingdom and Switzerland, and Google LLC elsewhere). To choose, show and measure the ads and to prevent fraud, Google receives from your device the advertising ID, your IP address, technical data of the device and the app, and your interactions with the ads. Google processes this data as an independent controller, according to the Google Privacy Policy (https://policies.google.com/privacy) and to how Google uses information from apps that use its services (https://policies.google.com/technologies/partner-sites).',
          'In the European Economic Area, the United Kingdom and Switzerland, before requesting any ad the Game shows Google’s consent form, where you choose whether Google and its advertising partners can use your data for personalised ads or only for limited, non-personalised ads. In some US states you can opt out of the sale or sharing of your data for advertising. You can change your choice at any time in Settings, Privacy, Ad privacy options.',
          'You can also reset or delete your advertising ID, or opt out of personalised ads, in the settings of your Android device (Google, Ads, or Privacy, Ads, depending on the version).',
        ],
      },
      {
        heading: '7. In-app purchases',
        paragraphs: [
          'The Game can sell, with real money, coin packs and "Remove ads". Like the ads, the developer can turn them on or off. Payments are made through Google Play: Google processes your payment details and the purchase under the Google Play Terms of Service and the Google Privacy Policy, and the developer never sees your card or bank details.',
          'When you buy, the Game receives from Google Play the product, its price and currency, the order identifier and a signed receipt. It checks on your device that the receipt is genuine before giving you the coins or removing the ads, and keeps the order identifiers of your last purchases in your game account, so that a purchase is never delivered twice. If you allow analytics, the purchase is also counted in them (section 5).',
          '"Remove ads" is linked to your Google account: if you reinstall the Game or change device, Google Play gives it back automatically.',
        ],
      },
      {
        heading: '8. Deleting your account and data',
        paragraphs: [
          'You can delete your game account and its data at any time from the Game (Settings, Delete account): the account and the cloud save are deleted immediately, together with the progress on your device.',
          `If you no longer have the Game, you can ask for it by email. All the details are at ${DELETE_ACCOUNT_URL}`,
          `The analytics data is not linked to your game account. To stop sending it, turn analytics off in Settings, Privacy. If you also want the data already sent to be deleted, write to ${PRIVACY_CONTACT_EMAIL}.`,
          'Deleting your game account does not cancel or refund purchases: refunds are managed by Google Play. If you bought "Remove ads", Google Play gives it back the next time you open the Game with the same Google account.',
        ],
      },
      {
        heading: '9. What the Game does not do',
        bullets: [
          'It only uses the advertising ID for the ads described in section 6 and, if you allow analytics, for the analytics described in section 5.',
          'It does not use analytics without your permission. Apart from personalised ads, if you allow them in Google’s consent form, it does not track you across other apps or websites.',
          'It does not access your location, contacts, photos, camera, microphone or other apps.',
          'It does not sell your personal data. It only shares it with the service providers described in this policy and with Google for the ads, as described in section 6.',
        ],
        paragraphs: [
          'If any of this changes in a future version, this policy will be updated before that version is released.',
        ],
      },
      {
        heading: '10. Google Play',
        paragraphs: [
          'The Game is distributed through Google Play. Google may collect data related to the download and use of the app (for example, crash reports if you have enabled sharing them with developers) under its own privacy policy.',
        ],
      },
      {
        heading: '11. Legal basis and international transfers',
        paragraphs: [
          'The game account, the cloud save and the sign-in data are processed to provide the service you use: playing and keeping your progress (Article 6(1)(b) GDPR). Analytics and error reports are processed only with your consent (Article 6(1)(a) GDPR), which you can withdraw at any time in Settings, Privacy, without affecting the processing carried out before.',
          'Purchases are processed to carry out the purchase you make (Article 6(1)(b) GDPR). Remote Config is based on the legitimate interest of the developer in balancing and improving the Game (Article 6(1)(f) GDPR). Personalised ads are shown only with your consent (Article 6(1)(a) GDPR), which you can withdraw at any time in Settings, Privacy, Ad privacy options; limited, non-personalised ads and fraud prevention are based on the legitimate interest of the developer in funding a free Game (Article 6(1)(f) GDPR).',
          'Google, Unity and GameAnalytics may process data outside the European Economic Area (for example, GameAnalytics in the United Kingdom, which has an adequacy decision of the European Commission, and with its cloud providers), with the safeguards described in their privacy policies, such as the Standard Contractual Clauses.',
        ],
      },
      {
        heading: '12. Retention',
        paragraphs: [
          'The game account and the cloud save are kept while the account exists, and are deleted when you delete the account. Of your purchases, only the order identifiers of the most recent ones are kept. The analytics data is kept by GameAnalytics only for as long as needed to produce the statistics of the Game, according to its data retention policy, and is deleted when the developer asks for it or stops using the service. Data on your device remains there until you delete it. Data held by Google (sign-in, ads and purchases) is kept according to its own policies and your Google Account settings.',
        ],
      },
      {
        heading: '13. Children',
        paragraphs: [
          'The Game is not directed at children under 16, and the developer does not knowingly collect personal data from them.',
        ],
      },
      {
        heading: '14. California residents',
        paragraphs: [
          'If you live in California, the categories of personal information the Game processes, where they come from and why are described in sections 1 to 7. The developer does not sell your personal information. If ads are turned on, Google’s personalised ads may count as sharing for cross-context behavioural advertising: you can opt out in Settings, Privacy, Ad privacy options. The developer does not use sensitive personal information. You can exercise your rights to know, delete and correct your personal information as described in the next section, and you will not be treated differently for doing so.',
        ],
      },
      {
        heading: '15. Your rights',
        paragraphs: [
          `You have the right to access, rectify, erase, restrict and object to the processing of your personal data, and to data portability. You can also withdraw your consent to analytics at any time in Settings, Privacy, and change your ad choices in Settings, Privacy, Ad privacy options. To exercise your rights, write to ${PRIVACY_CONTACT_EMAIL}. You can also lodge a complaint with the Spanish Data Protection Agency (https://www.aepd.es).`,
        ],
      },
      {
        heading: '16. Changes to this policy',
        paragraphs: [
          'This policy may be updated when the Game changes. The date at the top shows the latest version.',
        ],
      },
    ],
  },
  {
    lang: 'es',
    languageName: 'Español',
    title: 'Pipe Mess – Política de privacidad',
    lastUpdated: 'Última actualización: 5 de diciembre de 2026',
    intro: [
      'Esta política de privacidad explica qué datos personales trata el juego para móviles Pipe Mess (el «Juego»), con qué finalidad y qué derechos tienes. El Juego lo desarrolla David Recuero, que es el responsable del tratamiento.',
      `Si tienes cualquier pregunta sobre esta política o sobre tus datos, escribe a ${PRIVACY_CONTACT_EMAIL}.`,
    ],
    sections: [
      {
        heading: '1. Tu cuenta de juego y el guardado en la nube',
        paragraphs: [
          'Para guardar tu progreso en la nube, y que puedas seguir en otro dispositivo o después de reinstalar, el Juego te crea una cuenta de juego automáticamente la primera vez que se conecta a internet. No hace falta registrarse ni dar un email o una contraseña. Si juegas con Google Play Juegos, la cuenta se vincula a tu ID de jugador de Play Juegos, así que es la misma en todos los dispositivos donde inicies sesión. Si juegas como invitado, la cuenta es anónima y pertenece a esa instalación del Juego.',
          'La cuenta guarda: un ID de jugador creado para el Juego, el vínculo con tu ID de jugador de Play Juegos (si usas Play Juegos) una copia de tu progreso (nivel actual, monedas, potenciadores y la fecha del último guardado) y tus compras dentro de la aplicación (si has comprado «Quitar anuncios» y los identificadores de pedido de tus últimas compras, ver la sección 7). El ID de jugador aparece al final de la pantalla de Ajustes, para que puedas dárselo a soporte.',
          'Este servicio lo presta Unity Gaming Services (Authentication y Cloud Save), de Unity Technologies, que trata los datos por cuenta del desarrollador, como encargado del tratamiento. Como cualquier servicio en línea, Unity trata también los datos técnicos necesarios para prestarlo, como tu dirección IP, el modelo de dispositivo y la versión de la app. Más información en la Política de privacidad de Unity (https://unity.com/legal/privacy-policy).',
          'El Juego también usa Unity Remote Config, otro producto de Unity Gaming Services, para ajustar su configuración (por ejemplo, la dificultad, los precios, las recompensas y cada cuánto se muestran anuncios) y probar distintas versiones de ella. Para elegir la configuración que te corresponde, el Juego le envía tu progreso: nivel actual, monedas, días jugados, días desde la última vez que jugaste e intentos fallidos seguidos. Estos datos solo se usan para eso, no para publicidad.',
          'El Juego funciona sin conexión a internet: en ese caso tu progreso se guarda en el dispositivo y se sube la próxima vez que se conecte.',
        ],
      },
      {
        heading: '2. Datos tratados si inicias sesión con Google Play Juegos',
        paragraphs: [
          'Iniciar sesión con Google Play Juegos es opcional: puedes jugar a todo el Juego como invitado. Si inicias sesión, el Juego recibe de Google tu ID de jugador de Play Juegos, tu nombre visible de Play Juegos y la URL de tu foto de perfil, además de un código de un solo uso que entrega a Unity para iniciar sesión en tu cuenta de juego.',
          'Tu nombre y tu foto de Play Juegos se usan solo para mostrarlos dentro del Juego. Se mantienen en memoria mientras el Juego está abierto y no se envían a ningún servidor del desarrollador ni de Unity.',
          'Google presta el servicio de inicio de sesión y trata estos datos, junto con diagnósticos técnicos de su propio software, según la Política de privacidad de Google (https://policies.google.com/privacy). Puedes gestionar o borrar tu perfil de Play Juegos y sus datos en https://play.google.com/games/profile o en tu cuenta de Google.',
        ],
      },
      {
        heading: '3. Datos guardados en tu dispositivo',
        paragraphs: [
          'El Juego también guarda en tu dispositivo tu progreso (los mismos datos que en la nube), tus ajustes (idioma, música y efectos de sonido), tu elección de privacidad (si permites las analíticas, con la fecha y la versión de la pregunta que respondiste, para no volver a preguntarte) y la sesión de tu cuenta de juego, para volver a iniciarla sin pedirte nada. Los ajustes y la elección de privacidad no se envían a ningún sitio. Si se muestran anuncios, la herramienta de consentimiento de Google también guarda en tu dispositivo tus elecciones sobre anuncios (sección 6). Si permites las analíticas, los eventos pendientes de envío también se guardan durante poco tiempo en un archivo local. Estos datos se borran al eliminar los datos de la app o desinstalar el Juego.',
        ],
      },
      {
        heading: '4. Analíticas e informes de errores (solo si los permites)',
        paragraphs: [
          'La primera vez que abres el Juego, te pregunta si permites las analíticas. Solo si pulsas Aceptar, el Juego usa GameAnalytics para entender cómo se juega (por ejemplo, qué niveles son demasiado difíciles), equilibrarlo y encontrar errores. Si pulsas Rechazar, la herramienta de analíticas no se inicia y no se envía nada. Puedes cambiar tu elección cuando quieras en Ajustes, Privacidad: a partir de ese momento no se envía nada más.',
          'GameAnalytics (GameAnalytics ApS, Dinamarca, y su filial GameAnalytics Limited, Reino Unido) trata estos datos por cuenta del desarrollador, como encargado del tratamiento, y solo para prestar el servicio de analíticas. El desarrollador solo ve estadísticas, no información que te identifique. Más información en el aviso de privacidad de GameAnalytics (https://gameanalytics.com/privacy).',
        ],
      },
      {
        heading: '5. Qué recogen las analíticas',
        bullets: [
          'Identificadores del dispositivo: un identificador aleatorio que crea la herramienta de analíticas y, cuando Android los proporciona, el ID de publicidad y el ID de conjunto de apps (no son tu nombre, tu email ni tu cuenta de juego). Si desactivas los anuncios personalizados en los ajustes de tu dispositivo, Android no proporciona el ID de publicidad.',
          'Datos técnicos básicos del dispositivo y de la app, como el modelo de dispositivo, la versión de Android, el tipo de conexión, la versión de la app y tu país aproximado, calculado a partir de tu dirección IP.',
          'Cuándo abres y cierras el Juego y cuánto tiempo juegas.',
          'Lo que pasa en la partida: niveles empezados, ganados, perdidos o abandonados; monedas ganadas y gastadas; potenciadores usados; vidas compradas; compras en la tienda (y, en las compras con dinero real, el precio y el recibo de Google Play, para contabilizar los ingresos del Juego); y anuncios mostrados.',
          'Errores y cierres inesperados del Juego, con detalles técnicos del fallo.',
        ],
      },
      {
        heading: '6. Publicidad',
        paragraphs: [
          'El Juego puede mostrar anuncios: un banner en la parte inferior de la pantalla durante los niveles y, a veces, un anuncio a pantalla completa entre niveles. El desarrollador puede activarlos o desactivarlos, así que puede que no los veas en todas las versiones. Si compras «Quitar anuncios» (sección 7), el Juego deja de mostrarte anuncios.',
          'Los anuncios los proporciona Google AdMob (Google Ireland Limited en el Espacio Económico Europeo, el Reino Unido y Suiza, y Google LLC en el resto del mundo). Para elegir, mostrar y medir los anuncios y prevenir el fraude, Google recibe de tu dispositivo el ID de publicidad, tu dirección IP, datos técnicos del dispositivo y de la app, y tus interacciones con los anuncios. Google trata estos datos como responsable independiente, según la Política de privacidad de Google (https://policies.google.com/privacy) y según cómo usa Google la información de las apps que utilizan sus servicios (https://policies.google.com/technologies/partner-sites).',
          'En el Espacio Económico Europeo, el Reino Unido y Suiza, antes de pedir ningún anuncio el Juego muestra el formulario de consentimiento de Google, donde eliges si Google y sus socios publicitarios pueden usar tus datos para anuncios personalizados o solo para anuncios limitados, no personalizados. En algunos estados de EE. UU. puedes oponerte a la venta o al intercambio de tus datos para publicidad. Puedes cambiar tu elección cuando quieras en Ajustes, Privacidad, Opciones de privacidad de anuncios.',
          'También puedes restablecer o eliminar tu ID de publicidad, o desactivar los anuncios personalizados, en los ajustes de tu dispositivo Android (Google, Anuncios, o Privacidad, Anuncios, según la versión).',
        ],
      },
      {
        heading: '7. Compras dentro de la aplicación',
        paragraphs: [
          'El Juego puede vender, con dinero real, packs de monedas y «Quitar anuncios». Como los anuncios, el desarrollador puede activarlas o desactivarlas. Los pagos se hacen a través de Google Play: Google trata tus datos de pago y la compra según las Condiciones de Servicio de Google Play y la Política de privacidad de Google, y el desarrollador nunca ve los datos de tu tarjeta ni de tu banco.',
          'Cuando compras, el Juego recibe de Google Play el producto, su precio y moneda, el identificador del pedido y un recibo firmado. Comprueba en tu dispositivo que el recibo es auténtico antes de darte las monedas o quitar los anuncios, y guarda en tu cuenta de juego los identificadores de pedido de tus últimas compras, para que una compra nunca se entregue dos veces. Si permites las analíticas, la compra también se contabiliza en ellas (sección 5).',
          '«Quitar anuncios» está vinculado a tu cuenta de Google: si reinstalas el Juego o cambias de dispositivo, Google Play lo restaura automáticamente.',
        ],
      },
      {
        heading: '8. Borrar tu cuenta y tus datos',
        paragraphs: [
          'Puedes borrar tu cuenta de juego y sus datos cuando quieras desde el Juego (Ajustes, Borrar cuenta): la cuenta y el guardado en la nube se borran al momento, junto con el progreso de tu dispositivo.',
          `Si ya no tienes el Juego, puedes pedirlo por email. Tienes todos los detalles en ${DELETE_ACCOUNT_URL}`,
          `Los datos de analíticas no están vinculados a tu cuenta de juego. Para dejar de enviarlos, desactiva las analíticas en Ajustes, Privacidad. Si además quieres que se borren los datos ya enviados, escribe a ${PRIVACY_CONTACT_EMAIL}.`,
          'Borrar tu cuenta de juego no cancela ni reembolsa las compras: los reembolsos los gestiona Google Play. Si compraste «Quitar anuncios», Google Play lo restaura la próxima vez que abras el Juego con la misma cuenta de Google.',
        ],
      },
      {
        heading: '9. Lo que el Juego no hace',
        bullets: [
          'Solo usa el ID de publicidad para los anuncios descritos en la sección 6 y, si permites las analíticas, para las analíticas descritas en la sección 5.',
          'No usa analíticas sin tu permiso. Aparte de los anuncios personalizados, si los permites en el formulario de consentimiento de Google, no te sigue a través de otras apps o webs.',
          'No accede a tu ubicación, contactos, fotos, cámara, micrófono ni a otras apps.',
          'No vende tus datos personales. Solo los comparte con los proveedores de servicios descritos en esta política y con Google para los anuncios, como se explica en la sección 6.',
        ],
        paragraphs: [
          'Si algo de esto cambia en una versión futura, esta política se actualizará antes de publicar esa versión.',
        ],
      },
      {
        heading: '10. Google Play',
        paragraphs: [
          'El Juego se distribuye a través de Google Play. Google puede recoger datos relacionados con la descarga y el uso de la app (por ejemplo, informes de errores si has activado compartirlos con los desarrolladores) según su propia política de privacidad.',
        ],
      },
      {
        heading: '11. Base legal y transferencias internacionales',
        paragraphs: [
          'La cuenta de juego, el guardado en la nube y los datos de inicio de sesión se tratan para prestarte el servicio que usas: jugar y conservar tu progreso (artículo 6.1.b del RGPD). Las analíticas y los informes de errores se tratan solo con tu consentimiento (artículo 6.1.a del RGPD), que puedes retirar cuando quieras en Ajustes, Privacidad, sin que afecte al tratamiento hecho antes.',
          'Las compras se tratan para ejecutar la compra que haces (artículo 6.1.b del RGPD). Remote Config se basa en el interés legítimo del desarrollador en equilibrar y mejorar el Juego (artículo 6.1.f del RGPD). Los anuncios personalizados solo se muestran con tu consentimiento (artículo 6.1.a del RGPD), que puedes retirar cuando quieras en Ajustes, Privacidad, Opciones de privacidad de anuncios; los anuncios limitados, no personalizados, y la prevención del fraude se basan en el interés legítimo del desarrollador en financiar un Juego gratuito (artículo 6.1.f del RGPD).',
          'Google, Unity y GameAnalytics pueden tratar datos fuera del Espacio Económico Europeo (por ejemplo, GameAnalytics en el Reino Unido, que cuenta con una decisión de adecuación de la Comisión Europea, y con sus proveedores en la nube), con las garantías que describen en sus políticas de privacidad, como las cláusulas contractuales tipo.',
        ],
      },
      {
        heading: '12. Conservación',
        paragraphs: [
          'La cuenta de juego y el guardado en la nube se conservan mientras exista la cuenta y se borran cuando la borras. De tus compras, solo se conservan los identificadores de pedido de las más recientes. Los datos de analíticas los conserva GameAnalytics solo el tiempo necesario para elaborar las estadísticas del Juego, según su política de conservación de datos, y se borran cuando el desarrollador lo pide o deja de usar el servicio. Los datos de tu dispositivo permanecen ahí hasta que los borres. Los datos que tiene Google (inicio de sesión, anuncios y compras) se conservan según sus propias políticas y la configuración de tu cuenta de Google.',
        ],
      },
      {
        heading: '13. Menores',
        paragraphs: [
          'El Juego no está dirigido a menores de 16 años y el desarrollador no recoge conscientemente datos personales de ellos.',
        ],
      },
      {
        heading: '14. Residentes en California',
        paragraphs: [
          'Si vives en California, las categorías de información personal que trata el Juego, de dónde proceden y para qué se usan se describen en las secciones 1 a 7. El desarrollador no vende tu información personal. Si los anuncios están activados, los anuncios personalizados de Google pueden considerarse un intercambio para publicidad comportamental entre contextos: puedes oponerte en Ajustes, Privacidad, Opciones de privacidad de anuncios. El desarrollador no usa información personal sensible. Puedes ejercer tus derechos a conocer, borrar y corregir tu información personal como se explica en la sección siguiente, y no recibirás un trato diferente por hacerlo.',
        ],
      },
      {
        heading: '15. Tus derechos',
        paragraphs: [
          `Tienes derecho a acceder, rectificar, suprimir, limitar y oponerte al tratamiento de tus datos personales, así como a su portabilidad. También puedes retirar tu consentimiento a las analíticas cuando quieras en Ajustes, Privacidad, y cambiar tus elecciones sobre anuncios en Ajustes, Privacidad, Opciones de privacidad de anuncios. Para ejercer tus derechos, escribe a ${PRIVACY_CONTACT_EMAIL}. También puedes presentar una reclamación ante la Agencia Española de Protección de Datos (https://www.aepd.es).`,
        ],
      },
      {
        heading: '16. Cambios en esta política',
        paragraphs: [
          'Esta política puede actualizarse cuando cambie el Juego. La fecha del principio indica la última versión.',
        ],
      },
    ],
  },
  {
    lang: 'ca',
    languageName: 'Català',
    title: 'Pipe Mess – Política de privacitat',
    lastUpdated: 'Darrera actualització: 5 de desembre de 2026',
    intro: [
      'Aquesta política de privacitat explica quines dades personals tracta el joc per a mòbils Pipe Mess (el «Joc»), amb quina finalitat i quins drets tens. El Joc el desenvolupa David Recuero, que és el responsable del tractament.',
      `Si tens qualsevol pregunta sobre aquesta política o sobre les teves dades, escriu a ${PRIVACY_CONTACT_EMAIL}.`,
    ],
    sections: [
      {
        heading: '1. El teu compte de joc i el desament al núvol',
        paragraphs: [
          'Per desar el teu progrés al núvol, i que puguis continuar en un altre dispositiu o després de reinstal·lar, el Joc et crea un compte de joc automàticament la primera vegada que es connecta a internet. No cal registrar-se ni donar un correu electrònic o una contrasenya. Si jugues amb Google Play Jocs, el compte es vincula al teu ID de jugador de Play Jocs, de manera que és el mateix a tots els dispositius on iniciïs la sessió. Si jugues com a convidat, el compte és anònim i pertany a aquella instal·lació del Joc.',
          'El compte desa: un ID de jugador creat per al Joc, el vincle amb el teu ID de jugador de Play Jocs (si fas servir Play Jocs) una còpia del teu progrés (nivell actual, monedes, potenciadors i la data del darrer desament) i les teves compres dins de l’aplicació (si has comprat «Treure anuncis» i els identificadors de comanda de les teves darreres compres, vegeu la secció 7). L’ID de jugador apareix al final de la pantalla de Configuració, perquè el puguis donar al suport.',
          'Aquest servei el presta Unity Gaming Services (Authentication i Cloud Save), d’Unity Technologies, que tracta les dades per compte del desenvolupador, com a encarregat del tractament. Com qualsevol servei en línia, Unity tracta també les dades tècniques necessàries per prestar-lo, com la teva adreça IP, el model de dispositiu i la versió de l’app. Més informació a la Política de privadesa d’Unity (https://unity.com/legal/privacy-policy).',
          'El Joc també fa servir Unity Remote Config, un altre producte d’Unity Gaming Services, per ajustar la seva configuració (per exemple, la dificultat, els preus, les recompenses i cada quant es mostren anuncis) i provar-ne diferents versions. Per triar la configuració que et correspon, el Joc li envia el teu progrés: nivell actual, monedes, dies jugats, dies des de la darrera vegada que vas jugar i intents fallits seguits. Aquestes dades només es fan servir per a això, no per a publicitat.',
          'El Joc funciona sense connexió a internet: en aquest cas el teu progrés es desa al dispositiu i es puja la propera vegada que es connecti.',
        ],
      },
      {
        heading: '2. Dades tractades si inicies la sessió amb Google Play Jocs',
        paragraphs: [
          'Iniciar la sessió amb Google Play Jocs és opcional: pots jugar a tot el Joc com a convidat. Si inicies la sessió, el Joc rep de Google el teu ID de jugador de Play Jocs, el teu nom visible de Play Jocs i l’URL de la teva foto de perfil, a més d’un codi d’un sol ús que lliura a Unity per iniciar la sessió al teu compte de joc.',
          'El teu nom i la teva foto de Play Jocs es fan servir només per mostrar-los dins del Joc. Es mantenen a la memòria mentre el Joc està obert i no s’envien a cap servidor del desenvolupador ni d’Unity.',
          'Google presta el servei d’inici de sessió i tracta aquestes dades, juntament amb diagnòstics tècnics del seu propi programari, d’acord amb la Política de privadesa de Google (https://policies.google.com/privacy). Pots gestionar o esborrar el teu perfil de Play Jocs i les seves dades a https://play.google.com/games/profile o al teu compte de Google.',
        ],
      },
      {
        heading: '3. Dades desades al teu dispositiu',
        paragraphs: [
          'El Joc també desa al teu dispositiu el teu progrés (les mateixes dades que al núvol), la teva configuració (idioma, música i efectes de so), la teva elecció de privacitat (si permets les analítiques, amb la data i la versió de la pregunta que vas respondre, per no tornar-te a preguntar) i la sessió del teu compte de joc, per tornar-la a iniciar sense demanar-te res. La configuració i l’elecció de privacitat no s’envien enlloc. Si es mostren anuncis, l’eina de consentiment de Google també desa al teu dispositiu les teves eleccions sobre anuncis (secció 6). Si permets les analítiques, els esdeveniments pendents d’enviar també es desen durant poc temps en un fitxer local. Aquestes dades s’esborren quan elimines les dades de l’app o desinstal·les el Joc.',
        ],
      },
      {
        heading: '4. Analítiques i informes d’errors (només si els permets)',
        paragraphs: [
          'La primera vegada que obres el Joc, et pregunta si permets les analítiques. Només si prems Acceptar, el Joc fa servir GameAnalytics per entendre com es juga (per exemple, quins nivells són massa difícils), equilibrar-lo i trobar errors. Si prems Rebutjar, l’eina d’analítiques no s’inicia i no s’envia res. Pots canviar la teva elecció quan vulguis a Configuració, Privacitat: a partir d’aquell moment no s’envia res més.',
          'GameAnalytics (GameAnalytics ApS, Dinamarca, i la seva filial GameAnalytics Limited, Regne Unit) tracta aquestes dades per compte del desenvolupador, com a encarregat del tractament, i només per prestar el servei d’analítiques. El desenvolupador només veu estadístiques, no informació que t’identifiqui. Més informació a l’avís de privadesa de GameAnalytics (https://gameanalytics.com/privacy).',
        ],
      },
      {
        heading: '5. Què recullen les analítiques',
        bullets: [
          'Identificadors del dispositiu: un identificador aleatori que crea l’eina d’analítiques i, quan Android els proporciona, l’ID de publicitat i l’ID de conjunt d’apps (no són el teu nom, el teu correu electrònic ni el teu compte de joc). Si desactives els anuncis personalitzats a la configuració del teu dispositiu, Android no proporciona l’ID de publicitat.',
          'Dades tècniques bàsiques del dispositiu i de l’app, com el model de dispositiu, la versió d’Android, el tipus de connexió, la versió de l’app i el teu país aproximat, calculat a partir de la teva adreça IP.',
          'Quan obres i tanques el Joc i quant de temps hi jugues.',
          'El que passa a la partida: nivells començats, guanyats, perduts o abandonats; monedes guanyades i gastades; potenciadors utilitzats; vides comprades; compres a la botiga (i, en les compres amb diners reals, el preu i el rebut de Google Play, per comptabilitzar els ingressos del Joc); i anuncis mostrats.',
          'Errors i tancaments inesperats del Joc, amb detalls tècnics de la fallada.',
        ],
      },
      {
        heading: '6. Publicitat',
        paragraphs: [
          'El Joc pot mostrar anuncis: un bàner a la part inferior de la pantalla durant els nivells i, de vegades, un anunci a pantalla completa entre nivells. El desenvolupador els pot activar o desactivar, així que és possible que no els vegis a totes les versions. Si compres «Treure anuncis» (secció 7), el Joc deixa de mostrar-te anuncis.',
          'Els anuncis els proporciona Google AdMob (Google Ireland Limited a l’Espai Econòmic Europeu, el Regne Unit i Suïssa, i Google LLC a la resta del món). Per triar, mostrar i mesurar els anuncis i prevenir el frau, Google rep del teu dispositiu l’ID de publicitat, la teva adreça IP, dades tècniques del dispositiu i de l’app, i les teves interaccions amb els anuncis. Google tracta aquestes dades com a responsable independent, d’acord amb la Política de privadesa de Google (https://policies.google.com/privacy) i amb com fa servir Google la informació de les apps que utilitzen els seus serveis (https://policies.google.com/technologies/partner-sites).',
          'A l’Espai Econòmic Europeu, el Regne Unit i Suïssa, abans de demanar cap anunci el Joc mostra el formulari de consentiment de Google, on tries si Google i els seus socis publicitaris poden fer servir les teves dades per a anuncis personalitzats o només per a anuncis limitats, no personalitzats. En alguns estats dels EUA et pots oposar a la venda o a l’intercanvi de les teves dades per a publicitat. Pots canviar la teva elecció quan vulguis a Configuració, Privacitat, Opcions de privadesa dels anuncis.',
          'També pots restablir o eliminar el teu ID de publicitat, o desactivar els anuncis personalitzats, a la configuració del teu dispositiu Android (Google, Anuncis, o Privadesa, Anuncis, segons la versió).',
        ],
      },
      {
        heading: '7. Compres dins de l’aplicació',
        paragraphs: [
          'El Joc pot vendre, amb diners reals, paquets de monedes i «Treure anuncis». Com els anuncis, el desenvolupador les pot activar o desactivar. Els pagaments es fan a través de Google Play: Google tracta les teves dades de pagament i la compra d’acord amb les Condicions del servei de Google Play i la Política de privadesa de Google, i el desenvolupador no veu mai les dades de la teva targeta ni del teu banc.',
          'Quan compres, el Joc rep de Google Play el producte, el seu preu i moneda, l’identificador de la comanda i un rebut signat. Comprova al teu dispositiu que el rebut és autèntic abans de donar-te les monedes o treure els anuncis, i desa al teu compte de joc els identificadors de comanda de les teves darreres compres, perquè una compra no es lliuri mai dues vegades. Si permets les analítiques, la compra també s’hi comptabilitza (secció 5).',
          '«Treure anuncis» està vinculat al teu compte de Google: si reinstal·les el Joc o canvies de dispositiu, Google Play el restaura automàticament.',
        ],
      },
      {
        heading: '8. Esborrar el teu compte i les teves dades',
        paragraphs: [
          'Pots esborrar el teu compte de joc i les seves dades quan vulguis des del Joc (Configuració, Esborrar el compte): el compte i el desament al núvol s’esborren al moment, juntament amb el progrés del teu dispositiu.',
          `Si ja no tens el Joc, ho pots demanar per correu electrònic. Tens tots els detalls a ${DELETE_ACCOUNT_URL}`,
          `Les dades d’analítiques no estan vinculades al teu compte de joc. Per deixar d’enviar-les, desactiva les analítiques a Configuració, Privacitat. Si a més vols que s’esborrin les dades ja enviades, escriu a ${PRIVACY_CONTACT_EMAIL}.`,
          'Esborrar el teu compte de joc no cancel·la ni reemborsa les compres: els reemborsaments els gestiona Google Play. Si vas comprar «Treure anuncis», Google Play el restaura la propera vegada que obris el Joc amb el mateix compte de Google.',
        ],
      },
      {
        heading: '9. El que el Joc no fa',
        bullets: [
          'Només fa servir l’ID de publicitat per als anuncis descrits a la secció 6 i, si permets les analítiques, per a les analítiques descrites a la secció 5.',
          'No fa servir analítiques sense el teu permís. A part dels anuncis personalitzats, si els permets al formulari de consentiment de Google, no et segueix a través d’altres apps o webs.',
          'No accedeix a la teva ubicació, contactes, fotos, càmera, micròfon ni a altres apps.',
          'No ven les teves dades personals. Només les comparteix amb els proveïdors de serveis descrits en aquesta política i amb Google per als anuncis, com s’explica a la secció 6.',
        ],
        paragraphs: [
          'Si alguna d’aquestes coses canvia en una versió futura, aquesta política s’actualitzarà abans de publicar aquesta versió.',
        ],
      },
      {
        heading: '10. Google Play',
        paragraphs: [
          'El Joc es distribueix a través de Google Play. Google pot recollir dades relacionades amb la descàrrega i l’ús de l’app (per exemple, informes d’errors si has activat compartir-los amb els desenvolupadors) d’acord amb la seva pròpia política de privadesa.',
        ],
      },
      {
        heading: '11. Base legal i transferències internacionals',
        paragraphs: [
          'El compte de joc, el desament al núvol i les dades d’inici de sessió es tracten per prestar-te el servei que fas servir: jugar i conservar el teu progrés (article 6.1.b del RGPD). Les analítiques i els informes d’errors es tracten només amb el teu consentiment (article 6.1.a del RGPD), que pots retirar quan vulguis a Configuració, Privacitat, sense que afecti el tractament fet abans.',
          'Les compres es tracten per executar la compra que fas (article 6.1.b del RGPD). Remote Config es basa en l’interès legítim del desenvolupador a equilibrar i millorar el Joc (article 6.1.f del RGPD). Els anuncis personalitzats només es mostren amb el teu consentiment (article 6.1.a del RGPD), que pots retirar quan vulguis a Configuració, Privacitat, Opcions de privadesa dels anuncis; els anuncis limitats, no personalitzats, i la prevenció del frau es basen en l’interès legítim del desenvolupador a finançar un Joc gratuït (article 6.1.f del RGPD).',
          'Google, Unity i GameAnalytics poden tractar dades fora de l’Espai Econòmic Europeu (per exemple, GameAnalytics al Regne Unit, que té una decisió d’adequació de la Comissió Europea, i amb els seus proveïdors al núvol), amb les garanties que descriuen a les seves polítiques de privadesa, com les clàusules contractuals tipus.',
        ],
      },
      {
        heading: '12. Conservació',
        paragraphs: [
          'El compte de joc i el desament al núvol es conserven mentre existeixi el compte i s’esborren quan l’esborres. De les teves compres, només es conserven els identificadors de comanda de les més recents. Les dades d’analítiques les conserva GameAnalytics només el temps necessari per elaborar les estadístiques del Joc, d’acord amb la seva política de conservació de dades, i s’esborren quan el desenvolupador ho demana o deixa de fer servir el servei. Les dades del teu dispositiu hi romanen fins que les esborris. Les dades que té Google (inici de sessió, anuncis i compres) es conserven d’acord amb les seves pròpies polítiques i la configuració del teu compte de Google.',
        ],
      },
      {
        heading: '13. Menors',
        paragraphs: [
          'El Joc no està adreçat a menors de 16 anys i el desenvolupador no recull conscientment dades personals seves.',
        ],
      },
      {
        heading: '14. Residents a Califòrnia',
        paragraphs: [
          'Si vius a Califòrnia, les categories d’informació personal que tracta el Joc, d’on provenen i per a què es fan servir es descriuen a les seccions 1 a 7. El desenvolupador no ven la teva informació personal. Si els anuncis estan activats, els anuncis personalitzats de Google es poden considerar un intercanvi per a publicitat comportamental entre contextos: t’hi pots oposar a Configuració, Privacitat, Opcions de privadesa dels anuncis. El desenvolupador no fa servir informació personal sensible. Pots exercir els teus drets a conèixer, esborrar i corregir la teva informació personal com s’explica a la secció següent, i no rebràs un tracte diferent per fer-ho.',
        ],
      },
      {
        heading: '15. Els teus drets',
        paragraphs: [
          `Tens dret a accedir, rectificar, suprimir, limitar i oposar-te al tractament de les teves dades personals, així com a la seva portabilitat. També pots retirar el teu consentiment a les analítiques quan vulguis a Configuració, Privacitat, i canviar les teves eleccions sobre anuncis a Configuració, Privacitat, Opcions de privadesa dels anuncis. Per exercir els teus drets, escriu a ${PRIVACY_CONTACT_EMAIL}. També pots presentar una reclamació davant l’Agència Espanyola de Protecció de Dades (https://www.aepd.es).`,
        ],
      },
      {
        heading: '16. Canvis en aquesta política',
        paragraphs: [
          'Aquesta política es pot actualitzar quan canviï el Joc. La data del principi indica la darrera versió.',
        ],
      },
    ],
  },
];
