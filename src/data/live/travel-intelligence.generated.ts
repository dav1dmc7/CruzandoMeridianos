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
    "checkedAt": "2027-01-02T12:16:42.359Z",
    "sourceFingerprints": {
      "es-maec": "a1a30d4a1ae84fd76e04c14c70da7224db07924c2572f172662f89143a172527",
      "uk-fcdo": "b45c20bc402a9ed97d8b0adc4f924bcca28ec0855c6ad35a079ca9c4165896f4",
      "mopt": "cfe18b3de5831fedb0216490af30f8c099bb92773506fc8c2fda9ddf99cbe339",
      "imn": "bd56cfe2f9dbf9d135025134bd384a9c18e10bf3605ca85761fdbe18bcb5f61f"
    },
    "sourceAlerts": {
      "es-maec": [
        {
          "id": "live-0f617f2aad7c2995",
          "date": "2027-01-02",
          "type": "carretera",
          "severity": "high",
          "title": "Carretera — información detectada",
          "description": "Producir inundaciones o deslizamientos de tierra.",
          "source": "https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Detalle-recomendaciones-de-viaje.aspx?trc=Costa+Rica",
          "sourceLabel": "España — Recomendaciones de viaje (ES)",
          "sourceType": "official",
          "active": true,
          "checkedAt": "2027-01-02T12:16:42.359Z",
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
        "date": "2027-01-02",
        "type": "carretera",
        "severity": "high",
        "title": "Carretera — información detectada",
        "description": "Producir inundaciones o deslizamientos de tierra.",
        "source": "https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Detalle-recomendaciones-de-viaje.aspx?trc=Costa+Rica",
        "sourceLabel": "España — Recomendaciones de viaje (ES)",
        "sourceType": "official",
        "active": true,
        "checkedAt": "2027-01-02T12:16:42.359Z",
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
    "checkedAt": "2027-01-02T12:16:42.359Z",
    "sourceFingerprints": {
      "es-maec": "f8995048bc2e1f8760473341e354f22517fdd3968b8e516e3708150f9ec2f35e",
      "uk-fcdo": "b13971a5181a199315b92768dc2099ba4c3f06b4af06ceb8de3d22b1d3fb0d1e",
      "gov-sa": "9868a6b1d7a5ea447b29cd506067f41fc777e6e7c98c84ec9c08ef41699c5180"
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
    "checkedAt": "2027-01-02T12:16:42.359Z",
    "sourceFingerprints": {
      "es-maec": "d440ccb6286b91f63cbc7c90273807a9f29a93d28be33aa347295f7016c95ca5",
      "uk-fcdo": "a9bcce479fd030fd057c0b7ca9b020219c32320864636d8b9c4a0b36badadce4"
    },
    "sourceAlerts": {
      "es-maec": [
        {
          "id": "live-97e01335100e4c22",
          "date": "2027-01-01",
          "type": "transporte",
          "severity": "high",
          "title": "Transporte — información detectada",
          "description": "​ En razón de posibles avisos oficiales de las autoridades jordanas, pueden decretarse cierres temporales (que suelen durar algunas horas) del espacio aéreo jordano.&#160;Debe tenerse en cuenta que los posibles cierres temporales pueden suponer para el viajero cancelaciones de vuelos o reajustes de planes de salida de aviones de hasta una semana hasta poder conseguir nuevos vuelos, así como el posible gasto económico suplementario, que no suele ser menor.",
          "source": "https://exteriores.gob.es/Embajadas/amman/en/ViajarA/Paginas/Recomendaciones-de-viaje.aspx",
          "sourceLabel": "España — Recomendaciones de viaje (ES)",
          "sourceType": "official",
          "active": true,
          "checkedAt": "2027-01-01T13:41:58.678Z",
          "affectedAreas": [],
          "travelerAction": "Consulta la fuente oficial y comprueba cómo afecta a tu ruta antes de desplazarte."
        }
      ],
      "uk-fcdo": []
    },
    "alerts": [
      {
        "id": "live-97e01335100e4c22",
        "date": "2027-01-01",
        "type": "transporte",
        "severity": "high",
        "title": "Transporte — información detectada",
        "description": "​ En razón de posibles avisos oficiales de las autoridades jordanas, pueden decretarse cierres temporales (que suelen durar algunas horas) del espacio aéreo jordano.&#160;Debe tenerse en cuenta que los posibles cierres temporales pueden suponer para el viajero cancelaciones de vuelos o reajustes de planes de salida de aviones de hasta una semana hasta poder conseguir nuevos vuelos, así como el posible gasto económico suplementario, que no suele ser menor.",
        "source": "https://exteriores.gob.es/Embajadas/amman/en/ViajarA/Paginas/Recomendaciones-de-viaje.aspx",
        "sourceLabel": "España — Recomendaciones de viaje (ES)",
        "sourceType": "official",
        "active": true,
        "checkedAt": "2027-01-01T13:41:58.678Z",
        "affectedAreas": [],
        "travelerAction": "Consulta la fuente oficial y comprueba cómo afecta a tu ruta antes de desplazarte."
      }
    ],
    "sourceFailures": [
      "es-maec: HTTP 504",
      "us-state: HTTP 403"
    ]
  },
  "grecia": {
    "checkedAt": "2027-01-02T12:16:42.359Z",
    "sourceFingerprints": {
      "es-maec": "0db4a50130419fea137406d5071c5d5282be6e37da57bcedc04d1aec28918091",
      "uk-fcdo": "c6ca5ea875e7a94551ce4fbfeeca58f2245a5e4cd2212f7351128712ff4fd845"
    },
    "sourceAlerts": {
      "es-maec": [
        {
          "id": "live-f50f63f4aea5f407",
          "date": "2027-01-02",
          "type": "carretera",
          "severity": "high",
          "title": "Carretera — información detectada",
          "description": "D urante el verano en Grecia aumenta considerablemente el riesgo y número de incendios forestales, la situación sobre el terreno puede cambiar rápid amente y a veces provocan el cierre de carreteras.",
          "source": "https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Detalle-recomendaciones-de-viaje.aspx?trc=Grecia",
          "sourceLabel": "España — Recomendaciones de viaje (ES)",
          "sourceType": "official",
          "active": true,
          "checkedAt": "2027-01-02T12:16:42.359Z",
          "affectedAreas": [],
          "travelerAction": "Consulta la fuente oficial y comprueba cómo afecta a tu ruta antes de desplazarte."
        },
        {
          "id": "live-97b180b4ede9a642",
          "date": "2027-01-02",
          "type": "transporte",
          "severity": "high",
          "title": "Transporte — información detectada",
          "description": "Las condiciones meteorológicas extremas pueden afectar a zonas de Grecia durante todo el año, incluido el largo periodo estival, lo que puede ocasionar cancelaciones de vuelos y/o ferris.",
          "source": "https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Detalle-recomendaciones-de-viaje.aspx?trc=Grecia",
          "sourceLabel": "España — Recomendaciones de viaje (ES)",
          "sourceType": "official",
          "active": true,
          "checkedAt": "2027-01-02T12:16:42.359Z",
          "affectedAreas": [],
          "travelerAction": "Consulta la fuente oficial y comprueba cómo afecta a tu ruta antes de desplazarte."
        }
      ],
      "uk-fcdo": []
    },
    "alerts": [
      {
        "id": "live-f50f63f4aea5f407",
        "date": "2027-01-02",
        "type": "carretera",
        "severity": "high",
        "title": "Carretera — información detectada",
        "description": "D urante el verano en Grecia aumenta considerablemente el riesgo y número de incendios forestales, la situación sobre el terreno puede cambiar rápid amente y a veces provocan el cierre de carreteras.",
        "source": "https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Detalle-recomendaciones-de-viaje.aspx?trc=Grecia",
        "sourceLabel": "España — Recomendaciones de viaje (ES)",
        "sourceType": "official",
        "active": true,
        "checkedAt": "2027-01-02T12:16:42.359Z",
        "affectedAreas": [],
        "travelerAction": "Consulta la fuente oficial y comprueba cómo afecta a tu ruta antes de desplazarte."
      },
      {
        "id": "live-97b180b4ede9a642",
        "date": "2027-01-02",
        "type": "transporte",
        "severity": "high",
        "title": "Transporte — información detectada",
        "description": "Las condiciones meteorológicas extremas pueden afectar a zonas de Grecia durante todo el año, incluido el largo periodo estival, lo que puede ocasionar cancelaciones de vuelos y/o ferris.",
        "source": "https://www.exteriores.gob.es/es/ServiciosAlCiudadano/Paginas/Detalle-recomendaciones-de-viaje.aspx?trc=Grecia",
        "sourceLabel": "España — Recomendaciones de viaje (ES)",
        "sourceType": "official",
        "active": true,
        "checkedAt": "2027-01-02T12:16:42.359Z",
        "affectedAreas": [],
        "travelerAction": "Consulta la fuente oficial y comprueba cómo afecta a tu ruta antes de desplazarte."
      }
    ],
    "sourceFailures": [
      "us-state: HTTP 403"
    ]
  }
};
