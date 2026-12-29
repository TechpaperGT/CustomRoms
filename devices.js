// TECHPAPER DEVICE LIST - this is the only file you need to edit.
//
// New device: copy one whole block from "{" to "}," and change the text.
// New ROM: copy one line inside "roms". New recovery: copy one line inside "twrp".
//   tag    = small label on the card
//   type   = "ok" (blue), "test" (yellow) or "old" (grey)
//   link   = full address starting with https://
//   button = text of the link
//   video  = optional TikTok link, delete it if there is no video
//   download / recovery = button combinations shown above ROMs and TWRP
//   note   = extra message for the device, leave "" for none
// Keep the quotes "" and the commas.

window.DEVICES = [
  {
    name: "Galaxy Note 10.1 (2014)",
    models: "SM-P600 (Wi-Fi), SM-P601 (3G), SM-P605 (LTE)",
    download: "Power off, hold Volume Down + Home + Power, then press Volume Up on the warning screen.",
    recovery: "Power off, then hold Volume Up + Home + Power until the logo appears.",
    note: "",
    roms: [
      { tag: "Not tested · P600 only", type: "test", name: "LineageOS 24 (Android 17)", note: "Android 17, not tested by me. Unofficial port by tillknuesting. No Google apps. Not for P601 or P605.", link: "https://www.getdroidtips.com/lineage-os-24-galaxy-note-10-1-2014/", button: "Info & download" },
      { tag: "P600", type: "ok", name: "LineageOS 17.1 (Android 10)", note: "Unofficial build from XDA.", link: "https://forum.xda-developers.com/t/rom-unofficial-10-lineageos-17-1-for-samsung-galaxy-tab-s-sm-t700-sm-t705-sm-t800-sm-t800-sm-p600.4270947/", button: "XDA thread" },
      { tag: "P600 and P601", type: "ok", name: "/e/OS R (Android 11)", note: "Unofficial build without Google services.", link: "https://community.e.foundation/t/unofficial-build-samsung-galaxy-note-10-1-edition-2014-n1awifi-sm-p600-for-e-os-r/53416", button: "/e/ community thread" },
      { tag: "Older · P605 only", type: "old", name: "LineageOS 14.1 (Android 7.1)", note: "Unofficial build by davidmueller13. Even installing the recovery permanently trips Knox to 0x1.", link: "https://forum.xda-developers.com/t/rom-sm-p605-7-1-2-unofficial-lineageos-cyanogenmod-14-1-for-lt03lte-20-03-2021.3490761/", button: "XDA thread" },
    ],
    twrp: [
      { tag: "P600", type: "ok", name: "TWRP for Wi-Fi (Exynos)", note: "Official TWRP page.", link: "https://twrp.me/samsung/samsunggalaxynote1012014exynos.html", button: "Open twrp.me" },
      { tag: "P605", type: "ok", name: "TWRP for LTE (Snapdragon)", note: "Download folder lt03ltexx.", link: "https://dl.twrp.me/lt03ltexx/", button: "Download" },
    ],
  },

  {
    name: "Galaxy Note 10.1 (2012)",
    models: "GT-N8000, GT-N8010, GT-N8013, GT-N8020",
    download: "Power off, hold Power + Volume Down until the warning screen appears, then press Volume Up.",
    recovery: "Power off, then hold Power + Volume Up until the logo appears, then let go.",
    note: "I haven't tested everything for this device yet.",
    roms: [
      { tag: "Older, discontinued", type: "old", name: "LineageOS 16 (Android 9)", note: "Final version, development has ended.", link: "https://xdaforums.com/t/lineageos-16-0-android-9-for-gt-n8000-gt-n8010-gt-n8013-gt-n8020-final-version-eol.4182187/", button: "XDA thread" },
      { tag: "Alpha / beta", type: "test", name: "LineageOS 20 (Android 13)", note: "By html6405. Has known bugs, needs TWRP.", link: "https://forum.xda-developers.com/t/lineageos-20-0-android-13-for-gt-n8000-gt-n8005-gt-n8010-gt-n8013-gt-n8020-alpha.4513717/", button: "XDA thread" },
      { tag: "Unofficial", type: "test", name: "/e/OS T 4.1 (Android 13)", note: "Builds by ronnz98 without Google services.", link: "https://community.e.foundation/t/unofficial-build-samsung-galaxy-note-10-1-gt-n8000-gt-n8005-gt-n8010-gt-n8013-gt-n8020-n8000-n8010-n8020-for-e-os-t-4-x/84058", button: "/e/ community thread" },
    ],
    twrp: [
      { tag: "N8000, N8010, N8013, N8020", type: "ok", name: "TWRP (p4noterf)", note: "Official TWRP page. Pick the file for your model.", link: "https://twrp.me/samsung/samsunggalaxynote101.html", button: "Open twrp.me" },
    ],
  },

  {
    name: "Galaxy Tab A6 10.1 (2016)",
    models: "SM-T580 (Wi-Fi), SM-T585 (LTE), SM-P580 and SM-P585 (S Pen)",
    download: "Power off, hold Volume Down + Home + Power, then press Volume Up on the warning screen.",
    recovery: "Power off, then hold Volume Up + Home + Power until the logo appears.",
    note: "",
    roms: [
      { tag: "T580, T585, P580, P585", type: "ok", name: "LineageOS 19.1 (Android 12)", note: "Unofficial builds. Pick the file made for your exact model.", link: "https://forum.xda-developers.com/t/lineageos-19-1-for-sm-t580-gtaxlwifi-sm-t585-gtaxllte-sm-p580-gtanotexlwifi-and-sm-p585-gtanotexllte.4432957/", button: "XDA thread" },
      { tag: "Unofficial", type: "test", name: "/e/OS (Android 14)", note: "Version 4.1 without Google services for all four models.", link: "https://community.e.foundation/t/unofficial-build-galaxy-tab-a-sm-t580-gtaxlwifi-sm-t585-gtaxllte-sm-p580-gtanotexlwifi-and-sm-p585-gtanotexllte-for-e-os-a14-4-1/83840", button: "/e/ community thread" },
      { tag: "Older · T580, T585", type: "old", name: "LineageOS 16 (Android 9)", note: "Last builds from May 2022.", link: "https://forum.xda-developers.com/t/rom-sm-t580-sm-t585-unofficial-lineageos-16-for-galaxy-tab-a-2016.4083157/", button: "XDA thread" },
      { tag: "More ROMs", type: "ok", name: "SM-T585 Custom ROMs", note: "Another website by ZORO2045 with more ROMs for this tablet.", link: "https://zoro2045.github.io/SM-T585-Custom-ROMs/", button: "Open website" },
    ],
    twrp: [
      { tag: "T580", type: "ok", name: "TWRP Wi-Fi", note: "Download folder gtaxlwifi.", link: "https://dl.twrp.me/gtaxlwifi/", button: "Download" },
      { tag: "T585", type: "ok", name: "TWRP LTE", note: "Download folder gtaxllte.", link: "https://dl.twrp.me/gtaxllte/", button: "Download" },
      { tag: "P580", type: "ok", name: "TWRP Wi-Fi S Pen", note: "Download folder gtanotexlwifi.", link: "https://dl.twrp.me/gtanotexlwifi", button: "Download" },
      { tag: "P585", type: "ok", name: "TWRP LTE S Pen", note: "Download folder gtanotexllte.", link: "https://dl.twrp.me/gtanotexllte/", button: "Download" },
    ],
  },

  {
    name: "Galaxy A20e",
    models: "SM-A202F",
    download: "Power off, hold Volume Up + Volume Down and plug in the USB cable to a PC, then press Volume Up on the warning screen.",
    recovery: "Power off, plug in the USB cable to a PC, then hold Volume Up + Power until the logo appears.",
    note: "",
    roms: [
      { tag: "Video", type: "ok", name: "PixelOS (Android 14)", note: "Pixel-style system, build from February 2024 by EurekaROMs.", link: "https://sourceforge.net/projects/eurekaroms/files/Samsung/A20e/U/PixelOS_a20e-14.0-20240224-0616.zip/download", button: "Download", video: "https://www.tiktok.com/@techpapertt/video/7601186233045257494" },
      { tag: "Video", type: "ok", name: "One UI 7.0", note: "Unofficial port for the A20e.", link: "https://drive.google.com/drive/folders/1mg7Q0s8nluOuDcnZMl250pNoY5Vh2Se2", button: "Google Drive", video: "https://www.tiktok.com/@techpapertt/video/7603028051361877270" },
      { tag: "Video", type: "ok", name: "crDroid 9 (Android 13)", note: "Release from August 2024 for Exynos 7884 devices. Pick the file for the A20e.", link: "https://github.com/Lost-Entrepreneur439/exynos7884-a13/releases/tag/08-22-2024", button: "GitHub release", video: "https://www.tiktok.com/@techpapertt/video/7604406579378523415" },
      { tag: "Video", type: "ok", name: "One UI 4", note: "Unofficial port for the A20e.", link: "https://drive.google.com/file/d/1-9jsEssS5mYifk-H4dYU2MjjrlgSoiog/view", button: "Google Drive", video: "https://www.tiktok.com/@techpapertt/video/7607397557303577878" },
      { tag: "Stock", type: "ok", name: "Stock firmware", note: "Original Samsung system, for going back. Flash with Odin.", link: "https://www.sammobile.com/samsung/galaxy-a20e/firmware/", button: "SamMobile" },
      { tag: "Advanced", type: "test", name: "GSI systems", note: "This is an A/B device, so only try A/B GSIs. Risk of bootloop.", link: "https://www.github.com/phhusson/treble_experimentations/wiki/Samsung-Galaxy-A20e", button: "Treble notes" },
      { tag: "Older", type: "old", name: "RwizzROM v3", note: "Debloated One UI 3.1 by physwizz.", link: "https://t.me/s/physwizz2/289", button: "Telegram post" },
    ],
    twrp: [
      { tag: "Recovery", type: "ok", name: "TWRP", note: "Unofficial recovery, flashed with Odin or Heimdall.", link: "https://forum.xda-developers.com/t/recovery-unofficial-twrp-3-4-0-0-for-galaxy-a20e-a202f.4141767/", button: "XDA thread" },
    ],
  },

];
