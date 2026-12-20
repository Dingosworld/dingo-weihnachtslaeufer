"""Hauptschalter: Läufer an oder aus."""

from __future__ import annotations

from typing import Any

from homeassistant.components.switch import SwitchEntity
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .const import CONF_AKTIV
from .entity import LaeuferEntity


async def async_setup_entry(
    hass: HomeAssistant, entry: ConfigEntry, async_add_entities: AddEntitiesCallback
) -> None:
    async_add_entities([AktivSwitch(entry, CONF_AKTIV)])


class AktivSwitch(LaeuferEntity, SwitchEntity):
    @property
    def is_on(self) -> bool:
        return bool(self._wert)

    async def async_turn_on(self, **kwargs: Any) -> None:
        self._setzen(True)

    async def async_turn_off(self, **kwargs: Any) -> None:
        self._setzen(False)
