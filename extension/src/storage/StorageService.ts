import { defaultSettings } from "../config/defaultSettings";

export class StorageService {
  static async getSettings() {
    const data = await chrome.storage.sync.get(defaultSettings);
    return { ...defaultSettings, ...data };
  }

  static async saveSettings(settings: unknown) {
    await chrome.storage.sync.set(settings as Record<string, unknown>);
  }
}
