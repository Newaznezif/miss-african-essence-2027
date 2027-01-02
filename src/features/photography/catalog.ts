export const categories = ["Portraits", "Fashion", "Heritage", "Landscapes"] as const;
export type PhotoCategory = (typeof categories)[number];
export type EditorialPhoto = {
  id: string;
  src: string;
  alt: string;
  title: string;
  photographer: string;
  sourceUrl: string;
  category: PhotoCategory;
  position?: string;
};
const photo = (
  id: string,
  filename: string,
  details: Omit<EditorialPhoto, "id" | "src" | "sourceUrl">,
  slug: string,
): EditorialPhoto => ({
  id,
  src: "/photos/" + filename + ".jpg",
  sourceUrl: "https://www.pexels.com/photo/" + slug + "-" + id + "/",
  ...details,
});
export const photos: EditorialPhoto[] = [
  photo(
    "30124992",
    "headwrap-profile",
    {
      title: "Headwrap study",
      alt: "Side profile of a woman in a colorful headwrap and statement earrings",
      photographer: "Alamin Teslim Ayomide",
      category: "Portraits",
      position: "50% 35%",
    },
    "vibrant-african-headwrap-fashion-portrait",
  ),
  photo(
    "34470393",
    "headwrap",
    {
      title: "Studio colors",
      alt: "Woman in a pink and orange patterned outfit seated in a studio",
      photographer: "Taiye Salawu",
      category: "Portraits",
      position: "50% 38%",
    },
    "vibrant-african-fashion-portrait-with-orange-headwrap",
  ),
  photo(
    "29824666",
    "studio-dress",
    {
      title: "Color in the studio",
      alt: "Woman posing in colorful African attire against a studio backdrop",
      photographer: "Ali Drabo",
      category: "Fashion",
      position: "50% 35%",
    },
    "elegant-woman-in-colorful-african-dress",
  ),
  photo(
    "28649427",
    "kenyan-fashion",
    {
      title: "Print and silhouette",
      alt: "Woman in a vibrant African-print dress posing in a studio",
      photographer: "Sylo Mkaleh",
      category: "Fashion",
      position: "50% 35%",
    },
    "stylish-african-fashion-portrait-in-studio",
  ),
  photo(
    "35129160",
    "urban-fashion",
    {
      title: "Fashion in the city",
      alt: "Woman in colorful African dress posing outdoors in an urban setting",
      photographer: "Umar Faruq",
      category: "Fashion",
      position: "50% 35%",
    },
    "vibrant-african-fashion-in-an-urban-setting",
  ),
  photo(
    "13811611",
    "marrakesh-courtyard",
    {
      title: "Marrakesh courtyard",
      alt: "Ornate Ben Youssef Madrasa courtyard and reflecting pool in Marrakesh",
      photographer: "Faruk Tokluoğlu",
      category: "Heritage",
    },
    "courtyard-of-the-ben-youssef-madrasa-and-a-pool-marrakesh-morocco",
  ),
  photo(
    "28818713",
    "namib-dunes",
    {
      title: "Sossusvlei dunes",
      alt: "Orange sand dunes under a blue sky in Sossusvlei, Namibia",
      photographer: "MINEIA MARTINS",
      category: "Landscapes",
    },
    "majestic-sand-dunes-in-sossusvlei-namibia",
  ),
];
export const featuredPhotos = [photos[0], photos[1], photos[2]];
export function filterPhotos(category: PhotoCategory | "All") {
  return category === "All" ? photos : photos.filter((item) => item.category === category);
}
