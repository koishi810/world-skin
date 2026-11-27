// KOKO's label-free basemap. The existing canvas supplies the visual overlay.
window.kokoBasemapStyle = function () {
  const source = "openmaptiles";
  const fill = (id, layer, color, filter) => ({
    id, type: "fill", source, "source-layer": layer,
    paint: { "fill-color": color }, ...(filter ? { filter } : {})
  });
  const line = (id, layer, color, stops, filter) => ({
    id, type: "line", source, "source-layer": layer,
    layout: { "line-join": "round", "line-cap": "round" },
    paint: { "line-color": color, "line-width": ["interpolate", ["linear"], ["zoom"], ...stops] },
    ...(filter ? { filter } : {})
  });
  const main = ["match", ["get", "class"], ["motorway", "trunk", "primary", "secondary"], true, false];
  return {
    version: 8,
    sources: { [source]: { type: "vector", url: "https://tiles.openfreemap.org/backup_planet" } },
    layers: [
      { id: "aerial-base", type: "background", paint: { "background-color": "#e8e7e3" } },
      fill("green-areas", "landcover", "#d8ded2", ["match", ["get", "class"], ["wood", "grass"], true, false]),
      fill("parks", "park", "#d8dfd2"),
      fill("water", "water", "#c4d7df"),
      line("streams", "waterway", "#c4d7df", [11, .5, 17, 2]),
      { ...fill("buildings", "building", "#d6d3ce"), minzoom: 14 },
      line("local-streets", "transportation", "#faf9f7", [11, .25, 14, 1, 17, 3],
        ["match", ["get", "class"], ["tertiary", "minor", "service", "unclassified", "residential"], true, false]),
      line("main-road-edges", "transportation", "#cac8c2", [11, 1, 14, 2.7, 17, 7], main),
      line("main-roads", "transportation", "#f6f3ec", [11, .7, 14, 2, 17, 5.8], main),
      line("railways", "transportation", "#a9adb0", [11, .4, 14, 1, 17, 1.8],
        ["==", ["get", "class"], "rail"])
    ]
  };
};
