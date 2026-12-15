// @ts-ignore
import script from "./scripts/postplate.inline"
import style from "./styles/postplate.scss"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { classNames } from "../util/lang"
import { joinSegments, pathToRoot } from "../util/path"

// each plate has two alpha masks in assets/plates/ink (greyscale in the alpha channel),
// made from the blue originals:
// <name>-light keeps the shadows (blue ink on a light page),
// <name>-dark keeps the highlights (pale ink on a dark page)
const plates = [
  { name: "apollo", ratio: "1220 / 1607", alt: "Engraving of the Apollo Belvedere" },
  { name: "hermes", ratio: "950 / 1024", alt: "Many-armed Hermes pulling bundles of light" },
  { name: "bust", ratio: "1080 / 1080", alt: "Bust of Hermes among floating windows" },
  { name: "knight", ratio: "964 / 796", alt: "Portrait of a knight in armour" },
  { name: "ascent", ratio: "1200 / 1525", alt: "Figure ascending a stair toward a sun" },
  { name: "memory", ratio: "1200 / 1500", alt: "Classical head with blank eyes" },
  { name: "connect", ratio: "1200 / 1058", alt: "Face connected to a sphere by beams" },
  { name: "flight", ratio: "1024 / 1024", alt: "Winged figure in clouds" },
]

const PostPlate: QuartzComponent = ({ displayClass, fileData }: QuartzComponentProps) => {
  const base = joinSegments(pathToRoot(fileData.slug!), "assets/plates/ink")
  const data = plates.map((p) => ({
    light: joinSegments(base, `${p.name}-light.webp`),
    dark: joinSegments(base, `${p.name}-dark.webp`),
    ratio: p.ratio,
    alt: p.alt,
  }))
  // the client script picks a random plate on every navigation
  return (
    <figure class={classNames(displayClass, "post-plate")} data-plates={JSON.stringify(data)}>
      <div class="plate-ink" role="img" aria-label={data[0].alt} />
    </figure>
  )
}

PostPlate.css = style
PostPlate.afterDOMLoaded = script

export default (() => PostPlate) satisfies QuartzComponentConstructor
