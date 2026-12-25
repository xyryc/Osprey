import { SectionIntro } from "./section-intro";

const groups = [
  {
    name: "Backgrounds",
    text: "Page canvas, cards and dark sections.",
    prefix: "bg",
    tokens: {
      canvas: "#F3F4F6",
      surface: "#FFFFFF",
      subtle: "#F7F8FA",
      muted: "#ECEEF1",
      inverse: "#131518",
      "inverse-raised": "#1C1F24",
    },
  },
  {
    name: "Text",
    text: "Ink for headings, body copy and muted labels.",
    prefix: "text",
    tokens: {
      primary: "#181A1F",
      secondary: "#777D88",
      tertiary: "#A4A9B2",
      inverse: "#FFFFFF",
      "inverse-muted": "#8F95A0",
    },
  },
  {
    name: "Borders",
    text: "Hairlines, dividers and strokes.",
    prefix: "border",
    tokens: { default: "#E5E7EB", strong: "#D5D8DE", inverse: "#2C3036" },
  },
  {
    name: "Accents",
    text: "Lime is the brand colour; the rest tag charts, signals and states.",
    prefix: "accent",
    tokens: {
      lime: "#D6F35C",
      "lime-soft": "#F2FBD1",
      "lime-ink": "#4E6410",
      violet: "#8B7BF6",
      "violet-soft": "#EEEBFE",
      coral: "#FF7A45",
      "coral-soft": "#FFEDE3",
      emerald: "#1F9D68",
      "emerald-soft": "#E2F4EA",
      amber: "#F5C443",
      "amber-soft": "#FDF3D6",
      blue: "#4B7BEF",
      "blue-soft": "#E7EEFD",
    },
  },
];

export function Colours() {
  return (
    <section data-section="Colours" className="px-5 pt-16 pb-24 tab:px-10">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-12">
        <SectionIntro
          eyebrow="01 — COLOUR"
          title="Colour tokens"
          text="27 tokens in four groups. Change one and it updates across the whole site."
        />
        {groups.map(({ name, text, prefix, tokens }) => (
          <div key={name} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <h3 className="type-heading-s">{name}</h3>
              <p className="type-body-s text-ink-soft">{text}</p>
            </div>
            <ul className="grid grid-cols-2 gap-2 tab:grid-cols-3 tab:gap-3 desk:grid-cols-4">
              {Object.entries(tokens).map(([token, hex]) => (
                <Swatch key={token} token={token} hex={hex} path={`${prefix}/${token}`} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function Swatch({ token, hex, path }: { token: string; hex: string; path: string }) {
  return (
    <li className="relative hairline rounded-2xl bg-surface p-1.5">
      <div
        className="relative hairline h-20 rounded-[11px] after:border-[rgba(24,26,31,0.06)] tab:h-[104px]"
        style={{ background: hex }}
      />
      <div className="flex flex-col gap-0.5 px-2 pt-3 pb-1.5">
        <p className="type-label-m">{token}</p>
        <p className="text-[16px]/[19.2px] whitespace-pre text-black tab:type-mono-s tab:text-ink-soft">
          {hex}
          <span className="hidden desk:inline">{`  ·  ${path}`}</span>
        </p>
      </div>
    </li>
  );
}
