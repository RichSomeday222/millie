import { insectAssets } from "./assets";
export type Category = "Moth" | "Beetle";
export interface Bug {
  id: string;
  name: string;
  scientific: string;
  category: Category;
  habitat: string;
  region: string;
  fact: string;
  source: string;
  note?: string;
}
export const bugs: Bug[] = [
  {
    id: "comet",
    name: "Comet Moth",
    scientific: "Argema mittrei",
    category: "Moth",
    habitat: "Forest",
    region: "Madagascar",
    fact: "Its extraordinary trailing hindwings inspired the name “comet moth.” This species is found only in Madagascar.",
    source:
      "https://www.nhm.ac.uk/discover/spotlight-madagascan-moon-moth.html",
  },
  {
    id: "luna",
    name: "Luna Moth",
    scientific: "Actias luna",
    category: "Moth",
    habitat: "Woodland",
    region: "North America",
    fact: "A moonlit marvel with pale green wings. Luna moths belong to the giant silk moth family, Saturniidae.",
    source: "https://mdc.mo.gov/magazines/xplor/2023-07/giants-night",
  },
  {
    id: "rosy",
    name: "Rosy Maple Moth",
    scientific: "Dryocampa rubicunda",
    category: "Moth",
    habitat: "Woodland",
    region: "North America",
    fact: "Those candy-colored wings are real. Its caterpillars feed on maple trees, including red, sugar, and silver maple.",
    source: "https://www.butterfliesandmoths.org/species/dryocampa-rubicunda",
  },
  {
    id: "leopard",
    name: "Giant Leopard Moth",
    scientific: "Hypercompe scribonia",
    category: "Moth",
    habitat: "Woodland",
    region: "North America",
    fact: "Its white wings carry striking dark spots and rings. Despite its name, this moth belongs to the tiger moth group.",
    source: "https://en.wikipedia.org/wiki/Giant_leopard_moth",
  },
  {
    id: "owl",
    name: "Purple Owl Moth",
    scientific: "Erebus albicinctus",
    category: "Moth",
    habitat: "Forest",
    region: "South & Southeast Asia",
    fact: "Also called the Oriental purple owl-moth, this member of the Erebidae family is recorded in countries including India, Thailand, and Indonesia.",
    source: "https://en.wikipedia.org/wiki/Erebus_albicinctus",
    note: "Working identification for the collection name; confirm against the original Chosen Bugs reference.",
  },
  {
    id: "sunset",
    name: "Madagascan Sunset Moth",
    scientific: "Chrysiridia rhipheus",
    category: "Moth",
    habitat: "Forest",
    region: "Madagascar",
    fact: "A moth that flies by day. Its spectacular iridescent wing colors are produced in part by microscopic structures in its scales.",
    source: "https://www.youtube.com/watch?v=wOsDZQan4T4",
  },
  {
    id: "pink",
    name: "Pink Leaf Beetle",
    scientific: "Chrysomelidae · identity pending",
    category: "Beetle",
    habitat: "To be confirmed",
    region: "To be confirmed",
    fact: "A family-level discovery: leaf beetles belong to Chrysomelidae. Many feed on plants, and their wing cases protect the delicate flight wings beneath.",
    source:
      "https://www.nhm.ac.uk/discover/uk-beetles-british-most-spectacular-and-beautiful.html",
    note: "This collection name does not establish a unique species. Habitat and species identification await the original reference; this fact describes the beetle group.",
  },
  {
    id: "hercules",
    name: "Eastern Hercules Beetle",
    scientific: "Dynastes tityus",
    category: "Beetle",
    habitat: "Woodland",
    region: "Eastern United States",
    fact: "A mighty little forest recycler. Its larvae feed on decaying wood, helping return nutrients to the soil. Males use their horns in contests with other males.",
    source:
      "https://mdc.mo.gov/discover-nature/field-guide/eastern-hercules-beetle",
  },
  {
    id: "imperial",
    name: "Imperial Tortoise Beetle",
    scientific: "Stolas imperialis",
    category: "Beetle",
    habitat: "Forest",
    region: "Brazil",
    fact: "This striking Brazilian beetle belongs to the leaf beetle family. Its broad, shield-like outline gives tortoise beetles their familiar name.",
    source: "https://www.inaturalist.org/taxa/708089-Stolas-imperialis",
  },
  {
    id: "yellow",
    name: "Yellow Flower Beetle",
    scientific: "Coleoptera · identity pending",
    category: "Beetle",
    habitat: "To be confirmed",
    region: "To be confirmed",
    fact: "A group-level discovery: many flower-visiting beetles eat pollen. As they move between blossoms, pollen can travel with them.",
    source: "https://www.nhm.ac.uk/discover/insect-pollination.html",
    note: "“Yellow flower beetle” can refer to different insects. Confirm the species and habitat against the original reference; this fact describes flower-visiting beetles.",
  },
  {
    id: "tansy",
    name: "Tansy Beetle",
    scientific: "Chrysolina graminis",
    category: "Beetle",
    habitat: "Wetland",
    region: "Europe & Asia",
    fact: "A tiny green jewel. Along the River Ouse in Yorkshire, these beetles feed on tansy plants growing beside the river.",
    source:
      "https://www.buglife.org.uk/resources/species-hub/tansy-hub/tansy-plants/",
  },
];
export const art = (id: string) => insectAssets[id];
export const price = 24;
