// Kinds of entries, how many of each are in the atlas, and the fields each can be grouped by
const EDU_TYPES = {
  dino: { n: "Dinosaurs", count: 1680, min: 8, person: 0, f: ["Lived from", "Until", "Group"] },
  ptero: { n: "Pterosaurs", count: 148, min: 5, person: 0, f: ["Lived from", "Until", "Group"] },
  marine: { n: "Prehistoric sea reptiles", count: 219, min: 5, person: 0, f: ["Lived from", "Until", "Group"] },
  prehistoric: { n: "Other prehistoric life", count: 965, min: 14, person: 0, f: ["Lived from", "Until", "Group"] },
  site: { n: "Fossil sites", count: 96, min: 3, person: 0, f: ["Located in", "Age"] },
  paleo: { n: "Paleontologists", count: 543, min: 10, person: 1, f: ["Known for", "Field"] },
  museum: { n: "Natural history museums", count: 48, min: 12, person: 0, f: ["Located in"] },
  period: { n: "Geologic periods and eras", count: 40, min: 10, person: 0, f: ["Part of", "Follows"] }
};
