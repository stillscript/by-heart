/** The kitchen. Nothing here counts as owned until it is confirmed in the app. */
interface Tool { name: string; spot: string; confirmed?: true; cookware?: true; workaround?: string }

export const tools = {
  fryer: { name: 'Two-drawer air fryer', spot: 'About 4 quarts a drawer.', confirmed: true },
  scale: { name: 'Kitchen scale', spot: 'Flat platform with a zero or tare button.', confirmed: true },
  thermometer: { name: 'Instant-read thermometer', spot: 'Thin metal probe with a digital readout. Take it out after each check. Never leave it in the oven or a drawer.', confirmed: true },
  bowl: { name: 'Large mixing bowl', spot: 'Wide enough to toss food without spilling.' },
  board: { name: 'Cutting board', spot: 'Wood or plastic. Use a separate one for raw chicken if you can.' },
  chefKnife: { name: "Chef's knife", spot: 'The long, wide blade, about 8 inches.' },
  tongs: { name: 'Tongs', spot: 'Two long arms that spring open, with metal or heatproof tips.' },
  spoons: { name: 'Measuring spoons', spot: 'A ring of small spoons marked tsp and tbsp.' },
  smallBowl: { name: 'Small bowl', spot: 'A cereal bowl is fine.' },
  zester: { name: 'Fine grater', spot: 'A long strip of tiny sharp teeth.', workaround: 'Peel off thin strips of yellow skin and chop them very finely.' },
  sheet: { name: 'Rimmed baking sheet', spot: 'A flat metal pan with a low edge all the way round.', workaround: 'Use the air fryer version instead.' },
  mitts: { name: 'Oven mitts', spot: 'Thick, dry gloves or folded towels. Never damp.' },
  trivet: { name: 'Trivets', spot: 'Heatproof pads that keep hot metal off the counter, which it can scorch or crack. You need two, one for each air fryer drawer.', workaround: 'Use a cool stove burner that is off, or a wooden board you are not cutting on.' },
  container: { name: 'Shallow lidded containers', spot: 'No deeper than about 2 inches of food.' },
  plate: { name: 'Wide dinner plate', spot: 'Plain and light if you have one.' },
  castIron: { name: 'Cast iron skillet', cookware: true, spot: 'Very heavy, black and slightly rough. Pan and handle are one solid piece. A magnet sticks.' },
  stainless: { name: 'Stainless steel skillet', cookware: true, spot: 'Shiny silver inside, with no dark coating. Often has a thick base.' },
  dutchOven: { name: 'Enameled Dutch oven', cookware: true, spot: 'A heavy lidded pot, colored outside, with a smooth glassy lining. Safe for wine and tomato.' },
  nonstick: { name: 'Nonstick skillet', cookware: true, spot: 'Smooth, dark coating and light to lift. Water beads on it. Never on high heat, and no metal tools.' },
  aluminumPot: { name: 'Bare aluminum pot', cookware: true, spot: 'Dull silver gray, light for its size, and a magnet falls off. Good for pasta water. Not for tomato, wine or lemon.' },
  saucepan: { name: 'Saucepan', cookware: true, spot: 'Small and deep, with straight sides and one long handle.' },
} satisfies Record<string, Tool>;

export type ToolId = keyof typeof tools;
