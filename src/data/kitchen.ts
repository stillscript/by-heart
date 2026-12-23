/** The kitchen. Nothing here counts as owned until it is confirmed in the app. */
interface Tool { name: string; spot: string; confirmed?: true; workaround?: string }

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
  trivet: { name: 'Trivets', spot: 'Heatproof pads that keep hot metal off the counter, which it can scorch or crack. You need two for a big batch.', workaround: 'Use a cool stove burner that is off, or a wooden board you are not cutting on.' },
  container: { name: 'Shallow lidded containers', spot: 'No deeper than about 2 inches of food.' },
  plate: { name: 'Wide dinner plate', spot: 'Plain and light if you have one.' },
} satisfies Record<string, Tool>;

export type ToolId = keyof typeof tools;
