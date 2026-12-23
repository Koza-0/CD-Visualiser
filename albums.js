/*
 * Mata album catalogue for CD Visualiser.
 * Add new albums by adding another object to MATA_ALBUMS.
 * Durations are seconds. Keep cover paths relative to this file.
 */
window.MATA_ALBUMS = [
  {
    id: "mata-100-dni-do-matury", name: "100 dni do matury", artist: "Mata",
    cover: "covers/100-dni-do-matury.jpg",
    colour: "#d4b52c",
    theme: { bgMode: "image", bgImage: "", bgColour: "#243b55", titleFont: "Oswald", titleColour: "#f4d34e", outlineColour: "#243b55", outlineWidth: 0, waveColour: "#f4d34e", waveStyle: "flow", progressColour: "#f4d34e" },
    tracks: []
  },
  {
    id: "mata-2038-warszawa", name: "2038: WARSZAWA", artist: "Mata",
    cover: "covers/2038-warszawa.jpg", colour: "#ffffff",
    theme: { bgMode: "solid", bgColour: "#ffffff", titleFont: "Oswald", titleColour: "#111111", outlineColour: "#ffffff", outlineWidth: 0, waveColour: "#111111", waveStyle: "flow", progressColour: "#111111" },
    tracks: []
  },
  {
    id: "mata-2039-zlote-piaski", name: "2039: ZŁOTE PIASKI", artist: "Mata",
    cover: "covers/2039-zlote-piaski.jpg", colour: "#e96b27",
    theme: { bgMode: "gradient", bgColour: "#e84b24", bgColour2: "#f4c52e", titleFont: "Patrick Hand", titleColour: "#ffffff", outlineColour: "#e96b27", outlineWidth: 0, waveColour: "#ffffff", waveStyle: "flow", progressColour: "#ffffff" },
    tracks: []
  },
  {
    id: "mata-2040", name: "#MATA2040", artist: "Mata",
    cover: "covers/mata2040.jpg", colour: "#c9272c",
    theme: { bgMode: "gradient", bgColour: "#ffffff", bgColour2: "#c9272c", titleFont: "Oswald", titleColour: "#ffffff", outlineColour: "#111111", outlineWidth: 2, waveColour: "#111111", waveStyle: "flow", progressColour: "#ffffff" },
    tracks: []
  }
];

/* Build a ready-to-save album record after its cover and tracklist are supplied. */
window.makeMataAlbumRecord = function(id, coverDataUrl, tracks, extraTheme) {
  const preset = window.MATA_ALBUMS.find(album => album.id === id);
  if (!preset) throw new Error("Unknown Mata album id: " + id);
  if (!Array.isArray(tracks) || !tracks.length) throw new Error("Add the album tracklist first.");
  return { ...preset, cover: coverDataUrl || preset.cover, tracks: tracks.map(track => ({ name: track.name, duration: Number(track.duration) || 0 })), theme: { ...preset.theme, ...(extraTheme || {}) }, updated: Date.now() };
};
