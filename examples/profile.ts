import {
  companionIntroText,
  createCompanion,
  renderFace,
  renderSprite,
} from "../src/index.js"

const companion = createCompanion("demo-user-seed", {
  name: "Mochi",
  personality: "Dry wit, observant, likes short comments.",
  hatchedAt: Date.UTC(2026, 3, 1),
})

console.log(
  JSON.stringify(
    {
      companion,
      face: renderFace(companion),
      sprite: renderSprite(companion, 0),
      intro: companionIntroText(companion.name, companion.species),
    },
    null,
    2,
  ),
)
