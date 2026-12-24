// Data for the First-night planner (home and setup hub). Minutes are planning estimates for your own time.
export const plannerDevices = [
  { id: 'firestick', label: 'Fire TV Stick', guide: '/setup/iptv-firestick/', install: 'Add Downloader, allow it to install apps, then add an IPTV player', login: 'Xtream Codes in the player', min: [8, 5] },
  { id: 'android-tv', label: 'Android TV or Google TV', guide: '/setup/iptv-android-tv/', install: 'Install an IPTV player from Google Play', login: 'Xtream Codes or M3U in the player', min: [4, 5] },
  { id: 'samsung-tv', label: 'Samsung TV', guide: '/setup/iptv-samsung-tv/', install: 'Find a player in the Apps panel of the TV', login: 'M3U link or Xtream, whichever the player asks for', min: [5, 8] },
  { id: 'lg-tv', label: 'LG TV', guide: '/setup/iptv-lg-tv/', install: 'Find a player in the LG Content Store', login: 'M3U link or the player\'s upload page', min: [5, 8] },
  { id: 'apple-tv', label: 'Apple TV', guide: '/setup/iptv-apple-tv/', install: 'Get a player from the App Store', login: 'Xtream Codes, typed with your iPhone', min: [4, 5] },
  { id: 'mag-box', label: 'MAG box', guide: '/setup/iptv-mag-box/', install: 'Read the MAC address from the label and send it to us', login: 'Portal URL in the Servers menu', min: [3, 5] },
  { id: 'iphone', label: 'iPhone or iPad', guide: '/setup/iptv-iphone/', install: 'Get a player from the App Store', login: 'Xtream Codes or an M3U link', min: [3, 4] },
  { id: 'android-phone', label: 'Android phone or tablet', guide: '/setup/iptv-android-phone/', install: 'Install a player from Google Play', login: 'Xtream Codes or an M3U link', min: [3, 4] },
  { id: 'windows-pc', label: 'Windows PC', guide: '/setup/iptv-windows-pc/', install: 'Install VLC from videolan.org', login: 'M3U link as a network stream', min: [3, 2] },
  { id: 'mac', label: 'Mac', guide: '/setup/iptv-mac/', install: 'Install VLC from videolan.org', login: 'M3U link as a network stream', min: [3, 2] },
];
