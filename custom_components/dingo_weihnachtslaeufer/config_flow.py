"""Einrichtung und Einstellungen für Dingo Weihnachtsläufer."""

from __future__ import annotations

from typing import Any

import voluptuous as vol

from homeassistant.config_entries import (
    ConfigEntry,
    ConfigFlow,
    ConfigFlowResult,
    OptionsFlow,
)
from homeassistant.core import callback
from homeassistant.helpers.selector import (
    BooleanSelector,
    DateSelector,
    NumberSelector,
    NumberSelectorConfig,
    NumberSelectorMode,
    SelectSelector,
    SelectSelectorConfig,
    SelectSelectorMode,
)

from .const import (
    CONF_AKTIV,
    CONF_ENDE,
    CONF_FIGUR,
    CONF_PAUSE_MAX,
    CONF_PAUSE_MIN,
    CONF_START,
    CONF_TEMPO,
    DOMAIN,
    FIGUREN,
    PAUSE_MAX_WERT,
    PAUSE_MIN_WERT,
    TEMPO_MAX,
    TEMPO_MIN,
    TEMPO_STEP,
    default_options,
)

SCHEMA = vol.Schema(
    {
        vol.Required(CONF_FIGUR): SelectSelector(
            SelectSelectorConfig(
                options=FIGUREN, translation_key=CONF_FIGUR, mode=SelectSelectorMode.LIST
            )
        ),
        vol.Required(CONF_TEMPO): NumberSelector(
            NumberSelectorConfig(
                min=TEMPO_MIN,
                max=TEMPO_MAX,
                step=TEMPO_STEP,
                unit_of_measurement="px/s",
                mode=NumberSelectorMode.SLIDER,
            )
        ),
        vol.Required(CONF_PAUSE_MIN): NumberSelector(
            NumberSelectorConfig(
                min=PAUSE_MIN_WERT,
                max=PAUSE_MAX_WERT,
                step=1,
                unit_of_measurement="min",
                mode=NumberSelectorMode.BOX,
            )
        ),
        vol.Required(CONF_PAUSE_MAX): NumberSelector(
            NumberSelectorConfig(
                min=PAUSE_MIN_WERT,
                max=PAUSE_MAX_WERT,
                step=1,
                unit_of_measurement="min",
                mode=NumberSelectorMode.BOX,
            )
        ),
        vol.Required(CONF_START): DateSelector(),
        vol.Required(CONF_ENDE): DateSelector(),
        vol.Required(CONF_AKTIV): BooleanSelector(),
    }
)


def _pruefen(user_input: dict[str, Any]) -> tuple[dict[str, Any], dict[str, str]]:
    """Werte in feste Typen bringen und auf Widersprüche prüfen."""
    daten = {
        CONF_FIGUR: user_input[CONF_FIGUR],
        CONF_TEMPO: int(user_input[CONF_TEMPO]),
        CONF_PAUSE_MIN: int(user_input[CONF_PAUSE_MIN]),
        CONF_PAUSE_MAX: int(user_input[CONF_PAUSE_MAX]),
        CONF_START: str(user_input[CONF_START]),
        CONF_ENDE: str(user_input[CONF_ENDE]),
        CONF_AKTIV: bool(user_input[CONF_AKTIV]),
    }
    fehler: dict[str, str] = {}
    if daten[CONF_PAUSE_MIN] > daten[CONF_PAUSE_MAX]:
        fehler[CONF_PAUSE_MAX] = "pause_reihenfolge"
    if daten[CONF_START] > daten[CONF_ENDE]:
        fehler[CONF_ENDE] = "datum_reihenfolge"
    return daten, fehler


class DingoWeihnachtslaeuferConfigFlow(ConfigFlow, domain=DOMAIN):
    """Erste Einrichtung."""

    VERSION = 1

    async def async_step_user(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        fehler: dict[str, str] = {}
        if user_input is not None:
            daten, fehler = _pruefen(user_input)
            if not fehler:
                return self.async_create_entry(
                    title="Dingo Weihnachtsläufer", data={}, options=daten
                )
        return self.async_show_form(
            step_id="user",
            data_schema=self.add_suggested_values_to_schema(
                SCHEMA, user_input or default_options()
            ),
            errors=fehler,
        )

    @staticmethod
    @callback
    def async_get_options_flow(config_entry: ConfigEntry) -> OptionsFlow:
        return DingoWeihnachtslaeuferOptionsFlow()


class DingoWeihnachtslaeuferOptionsFlow(OptionsFlow):
    """Einstellungen später ändern (Zahnrad bzw. 'Konfigurieren')."""

    async def async_step_init(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        fehler: dict[str, str] = {}
        if user_input is not None:
            daten, fehler = _pruefen(user_input)
            if not fehler:
                return self.async_create_entry(data=daten)
        werte = user_input or {**default_options(), **self.config_entry.options}
        return self.async_show_form(
            step_id="init",
            data_schema=self.add_suggested_values_to_schema(SCHEMA, werte),
            errors=fehler,
        )
