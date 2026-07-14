// src/config/defaultSettings.ts
var defaultSettings = {
  keywords: [".NET", "ASP.NET Core", "Azure", "Microservices", "React", "Angular", "Blazor"],
  locations: ["Noida", "Hyderabad", "Bangalore", "Remote"],
  minimumExperience: 15,
  maxJobAgeDays: 7
};

// src/storage/StorageService.ts
var StorageService = class {
  static async getSettings() {
    const data = await chrome.storage.sync.get(defaultSettings);
    return { ...defaultSettings, ...data };
  }
  static async saveSettings(settings) {
    await chrome.storage.sync.set(settings);
  }
};

// src/options/options.ts
var kw = document.getElementById("keywords");
var loc = document.getElementById("locations");
(async () => {
  const s = await StorageService.getSettings();
  kw.value = s.keywords.join(", ");
  loc.value = s.locations.join(", ");
})();
document.getElementById("save").addEventListener("click", async () => {
  await StorageService.saveSettings({
    keywords: kw.value.split(",").map((x) => x.trim()).filter(Boolean),
    locations: loc.value.split(",").map((x) => x.trim()).filter(Boolean)
  });
  alert("Settings saved");
});
//# sourceMappingURL=options.js.map
