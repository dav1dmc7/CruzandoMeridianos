/**
 * GENERATED FILE — do not edit by hand.
 * Updated by scripts/monitor-travel-intelligence.mjs.
 */

import type { TravelAlert } from "../guides/types";

export interface LiveGuideUpdate {
  checkedAt: string;
  sourceFingerprints: Record<string, string>;
  sourceAlerts: Record<string, TravelAlert[]>;
  alerts: TravelAlert[];
  sourceFailures?: string[];
}

export const liveGuideUpdates: Record<string, LiveGuideUpdate> = {
  "costa-rica": {
    "checkedAt": "2026-12-23T12:21:14.018Z",
    "sourceFingerprints": {
      "es-maec": "49607e08a0789fbe087a795efc9f76d16201182d9bca0fcf2f65d6744cfa355d",
      "uk-fcdo": "ddbc902294091caf0586d6ef5d3d52890cd4678980489a17f6051ba996b79430",
      "mopt": "cfe18b3de5831fedb0216490af30f8c099bb92773506fc8c2fda9ddf99cbe339",
      "imn": "ee3e454f78c58e67afb3e3e153e689732ee6d5ec5ef71f9855a5a11ea1cbf0c7"
    },
    "sourceAlerts": {
      "es-maec": [
        {
          "id": "live-0f617f2aad7c2995",
          "date": "2026-12-23",
          "type": "carretera",
          "severity": "high",
          "title": "Carretera — información detectada",
          "description": "Producir inundaciones o deslizamientos de tierra.",
          "source": "https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Detalle-recomendaciones-de-viaje.aspx?trc=Costa+Rica",
          "sourceLabel": "España — Recomendaciones de viaje (ES)",
          "sourceType": "official",
          "active": true,
          "checkedAt": "2026-12-23T12:21:14.018Z",
          "affectedAreas": [],
          "travelerAction": "Consulta la fuente oficial y comprueba cómo afecta a tu ruta antes de desplazarte."
        }
      ],
      "uk-fcdo": [],
      "imn": []
    },
    "alerts": [
      {
        "id": "live-0f617f2aad7c2995",
        "date": "2026-12-23",
        "type": "carretera",
        "severity": "high",
        "title": "Carretera — información detectada",
        "description": "Producir inundaciones o deslizamientos de tierra.",
        "source": "https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Detalle-recomendaciones-de-viaje.aspx?trc=Costa+Rica",
        "sourceLabel": "España — Recomendaciones de viaje (ES)",
        "sourceType": "official",
        "active": true,
        "checkedAt": "2026-12-23T12:21:14.018Z",
        "affectedAreas": [],
        "travelerAction": "Consulta la fuente oficial y comprueba cómo afecta a tu ruta antes de desplazarte."
      }
    ],
    "sourceFailures": [
      "us-state: HTTP 403",
      "cne: HTTP 403"
    ]
  },
  "sudafrica": {
    "checkedAt": "2026-12-23T12:21:14.018Z",
    "sourceFingerprints": {
      "es-maec": "e9917d102cac4e60c95b233c622d9f0889b08c8cc3fe06280b34ef54b795f48d",
      "uk-fcdo": "e1da0e844fadd2b42ef717e42f0c29c1eeba0400a8c280c79b3a63af7dcf4fcf",
      "gov-sa": "0494864f9f8f6468de1b443adbf3ee749a5d8adcc56ceb28f7a0325384159eba"
    },
    "sourceAlerts": {
      "es-maec": [],
      "uk-fcdo": [],
      "gov-sa": []
    },
    "alerts": [],
    "sourceFailures": [
      "us-state: HTTP 403"
    ]
  },
  "jordania": {
    "checkedAt": "2026-12-23T12:21:14.018Z",
    "sourceFingerprints": {
      "es-maec": "da8be15463719afa1aa133d942a30b106c7677943f3b62d4c07871cf111edc52",
      "uk-fcdo": "ca72e476a49a3da397383551580e7bed8a2fa08a4c86601cddbe051ece71f7b6"
    },
    "sourceAlerts": {
      "es-maec": [
        {
          "id": "live-97e01335100e4c22",
          "date": "2026-12-23",
          "type": "transporte",
          "severity": "high",
          "title": "Transporte — información detectada",
          "description": "​ En razón de posibles avisos oficiales de las autoridades jordanas, pueden decretarse cierres temporales (que suelen durar algunas horas) del espacio aéreo jordano.&#160;Debe tenerse en cuenta que los posibles cierres temporales pueden suponer para el viajero cancelaciones de vuelos o reajustes de planes de salida de aviones de hasta una semana hasta poder conseguir nuevos vuelos, así como el posible gasto económico suplementario, que no suele ser menor.",
          "source": "https://exteriores.gob.es/Embajadas/amman/en/ViajarA/Paginas/Recomendaciones-de-viaje.aspx",
          "sourceLabel": "España — Recomendaciones de viaje (ES)",
          "sourceType": "official",
          "active": true,
          "checkedAt": "2026-12-23T12:21:14.018Z",
          "affectedAreas": [],
          "travelerAction": "Consulta la fuente oficial y comprueba cómo afecta a tu ruta antes de desplazarte."
        }
      ],
      "uk-fcdo": []
    },
    "alerts": [
      {
        "id": "live-97e01335100e4c22",
        "date": "2026-12-23",
        "type": "transporte",
        "severity": "high",
        "title": "Transporte — información detectada",
        "description": "​ En razón de posibles avisos oficiales de las autoridades jordanas, pueden decretarse cierres temporales (que suelen durar algunas horas) del espacio aéreo jordano.&#160;Debe tenerse en cuenta que los posibles cierres temporales pueden suponer para el viajero cancelaciones de vuelos o reajustes de planes de salida de aviones de hasta una semana hasta poder conseguir nuevos vuelos, así como el posible gasto económico suplementario, que no suele ser menor.",
        "source": "https://exteriores.gob.es/Embajadas/amman/en/ViajarA/Paginas/Recomendaciones-de-viaje.aspx",
        "sourceLabel": "España — Recomendaciones de viaje (ES)",
        "sourceType": "official",
        "active": true,
        "checkedAt": "2026-12-23T12:21:14.018Z",
        "affectedAreas": [],
        "travelerAction": "Consulta la fuente oficial y comprueba cómo afecta a tu ruta antes de desplazarte."
      }
    ],
    "sourceFailures": [
      "us-state: HTTP 403"
    ]
  },
  "grecia": {
    "checkedAt": "2026-12-23T12:21:14.018Z",
    "sourceFingerprints": {
      "es-maec": "8a0aa7d64e24530d4db9b462638418f49fe9a85ca2d28b0864956eb1b423cb59",
      "uk-fcdo": "3fbbbef2db42000180dce6eea5a76c100d52a5863a23f3e94aad40df5dbd67d8"
    },
    "sourceAlerts": {
      "es-maec": [
        {
          "id": "live-f50f63f4aea5f407",
          "date": "2026-12-23",
          "type": "carretera",
          "severity": "high",
          "title": "Carretera — información detectada",
          "description": "D urante el verano en Grecia aumenta considerablemente el riesgo y número de incendios forestales, la situación sobre el terreno puede cambiar rápid amente y a veces provocan el cierre de carreteras.",
          "source": "https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Detalle-recomendaciones-de-viaje.aspx?trc=Grecia",
          "sourceLabel": "España — Recomendaciones de viaje (ES)",
          "sourceType": "official",
          "active": true,
          "checkedAt": "2026-12-23T12:21:14.018Z",
          "affectedAreas": [],
          "travelerAction": "Consulta la fuente oficial y comprueba cómo afecta a tu ruta antes de desplazarte."
        },
        {
          "id": "live-97b180b4ede9a642",
          "date": "2026-12-23",
          "type": "transporte",
          "severity": "high",
          "title": "Transporte — información detectada",
          "description": "Las condiciones meteorológicas extremas pueden afectar a zonas de Grecia durante todo el año, incluido el largo periodo estival, lo que puede ocasionar cancelaciones de vuelos y/o ferris.",
          "source": "https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Detalle-recomendaciones-de-viaje.aspx?trc=Grecia",
          "sourceLabel": "España — Recomendaciones de viaje (ES)",
          "sourceType": "official",
          "active": true,
          "checkedAt": "2026-12-23T12:21:14.018Z",
          "affectedAreas": [],
          "travelerAction": "Consulta la fuente oficial y comprueba cómo afecta a tu ruta antes de desplazarte."
        }
      ],
      "uk-fcdo": []
    },
    "alerts": [
      {
        "id": "live-f50f63f4aea5f407",
        "date": "2026-12-23",
        "type": "carretera",
        "severity": "high",
        "title": "Carretera — información detectada",
        "description": "D urante el verano en Grecia aumenta considerablemente el riesgo y número de incendios forestales, la situación sobre el terreno puede cambiar rápid amente y a veces provocan el cierre de carreteras.",
        "source": "https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Detalle-recomendaciones-de-viaje.aspx?trc=Grecia",
        "sourceLabel": "España — Recomendaciones de viaje (ES)",
        "sourceType": "official",
        "active": true,
        "checkedAt": "2026-12-23T12:21:14.018Z",
        "affectedAreas": [],
        "travelerAction": "Consulta la fuente oficial y comprueba cómo afecta a tu ruta antes de desplazarte."
      },
      {
        "id": "live-97b180b4ede9a642",
        "date": "2026-12-23",
        "type": "transporte",
        "severity": "high",
        "title": "Transporte — información detectada",
        "description": "Las condiciones meteorológicas extremas pueden afectar a zonas de Grecia durante todo el año, incluido el largo periodo estival, lo que puede ocasionar cancelaciones de vuelos y/o ferris.",
        "source": "https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Detalle-recomendaciones-de-viaje.aspx?trc=Grecia",
        "sourceLabel": "España — Recomendaciones de viaje (ES)",
        "sourceType": "official",
        "active": true,
        "checkedAt": "2026-12-23T12:21:14.018Z",
        "affectedAreas": [],
        "travelerAction": "Consulta la fuente oficial y comprueba cómo afecta a tu ruta antes de desplazarte."
      }
    ],
    "sourceFailures": [
      "us-state: HTTP 403"
    ]
  }
};
