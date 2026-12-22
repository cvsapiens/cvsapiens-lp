import type { CSSProperties, ReactNode } from "react";
import type { Locale } from "../../lib/i18n/config";
import {
  MAX_TRACKING_EM,
  getColorScheme,
  resolveResumePalettes,
  wavePaths,
  withAlpha,
  type ResumeHeadingStyle,
  type ResumePalette,
  type ResumeTemplateSpec,
} from "../../lib/templates";
import styles from "./templates.module.css";

const A4_WIDTH_PT = 595;
const DATE_COLUMN_PT = 88;
const LABEL_COLUMN_PT = 104;
const NODE_PT = 7;
const BLOCK_SHARE = 38;
const WAVE_EDGE_PT = 46;
const EDGE_STRIP_PT = 7;
const COLUMN_GUTTER_RATIO = 0.6;
const SIDE_PADDING_RATIO = 0.75;

const SIDE_HEADING: ResumeHeadingStyle = {
  variant: "plain",
  uppercase: true,
  scale: 0.92,
  weight: 700,
  tracking: 0.06,
  color: "accent",
};

const SERIF_FONTS = new Set([
  "Lora",
  "Libre Baskerville",
  "EB Garamond",
  "Merriweather",
  "Spectral",
  "Crimson Pro",
  "Playfair Display",
]);

function cssFont(fontName: string): string {
  return SERIF_FONTS.has(fontName)
    ? 'Georgia, "Times New Roman", serif'
    : 'var(--font-body), "Google Sans Flex", Arial, sans-serif';
}

function pt(value: number): string {
  return `${(value / 5.95).toFixed(3)}cqw`;
}

function ruleColor(color: string, alpha: number): string {
  return withAlpha(color, alpha * 0.55);
}

interface MiniatureSample {
  firstName: string;
  lastName: string;
  jobTitle: string;
  contact: readonly string[];
  sections: {
    summary: string;
    experience: string;
    education: string;
    skills: string;
    languages: string;
  };
  summaryText: string;
  jobs: ReadonlyArray<{
    title: string;
    company: string;
    dates: string;
    bullets: readonly string[];
  }>;
  edu: {
    degree: string;
    school: string;
    dates: string;
  };
  skills: readonly string[];
  languages: readonly string[];
}

const SAMPLES: Record<Locale, MiniatureSample> = {
  en: {
    firstName: "Rachel",
    lastName: "Morgan",
    jobTitle: "Customer Success Manager",
    contact: ["rachel.morgan@example.com", "Austin, TX", "linkedin.com/in/rachelmorgan"],
    sections: {
      summary: "Professional Summary",
      experience: "Employment History",
      education: "Education",
      skills: "Skills",
      languages: "Languages",
    },
    summaryText:
      "Customer success manager with six years in B2B software, leading onboarding, renewals, and retention across 120 small-business accounts.",
    jobs: [
      {
        title: "Customer Success Manager",
        company: "Bookwell Software",
        dates: "Mar 2021 - Present",
        bullets: [
          "Managed 120 B2B accounts in HubSpot with 94% gross retention and 112% net revenue retention.",
          "Ran onboarding for 40+ new accounts per quarter, cutting time-to-first-value by 30%.",
        ],
      },
      {
        title: "Account Specialist",
        company: "Fieldnote Scheduling",
        dates: "Sep 2018 - Feb 2021",
        bullets: [
          "Led quarterly business reviews and training webinars for 85 small-business customers.",
          "Identified upsell opportunities generating $210,000 in annual expansion revenue.",
        ],
      },
    ],
    edu: {
      degree: "B.A. Communication Studies",
      school: "University of Texas at Austin",
      dates: "2014 - 2018",
    },
    skills: [
      "Customer Onboarding",
      "Renewals & Upsells",
      "HubSpot CRM",
      "Churn Reporting",
      "Executive QBRs",
      "Account Strategy",
    ],
    languages: ["English · Native", "Spanish · Conversational"],
  },
  "pt-BR": {
    firstName: "Renata",
    lastName: "Barbosa",
    jobTitle: "Gerente de Sucesso do Cliente",
    contact: ["renata.barbosa@example.com", "São Paulo, SP", "linkedin.com/in/renatabarbosa"],
    sections: {
      summary: "Resumo Profissional",
      experience: "Experiência Profissional",
      education: "Formação Acadêmica",
      skills: "Habilidades",
      languages: "Idiomas",
    },
    summaryText:
      "Gerente de Sucesso do Cliente com seis anos em software B2B, conduzindo carteiras recorrentes do onboarding à renovação e expansão.",
    jobs: [
      {
        title: "Gerente de Sucesso do Cliente",
        company: "AgendaFácil Software",
        dates: "mar 2021 - Atual",
        bullets: [
          "Gerenciei 120 contas B2B no HubSpot mantendo 94% de retenção bruta e 112% líquida.",
          "Conduzi o onboarding de 40+ empresas por trimestre, reduzindo o tempo até o primeiro valor em 30%.",
        ],
      },
      {
        title: "Especialista de Contas",
        company: "Fluxo Trabalho SaaS",
        dates: "set 2018 - fev 2021",
        bullets: [
          "Liderou reuniões trimestrais de resultados (QBR) e treinamentos para 85 pequenas empresas.",
          "Identificou oportunidades de upsell que geraram R$ 620 mil em expansão anual.",
        ],
      },
    ],
    edu: {
      degree: "Bacharelado, Relações Públicas",
      school: "Universidade Estadual Paulista",
      dates: "2014 - 2018",
    },
    skills: [
      "Onboarding",
      "Renovações e Upsell",
      "HubSpot CRM",
      "Gestão de Churn",
      "Reuniões QBR",
      "Relacionamento B2B",
    ],
    languages: ["Português · Nativo", "Inglês · Fluente"],
  },
  es: {
    firstName: "Elena",
    lastName: "Vega",
    jobTitle: "Customer Success Manager",
    contact: ["elena.vega@example.com", "Madrid, España", "linkedin.com/in/elenavega"],
    sections: {
      summary: "Perfil Profesional",
      experience: "Experiencia Laboral",
      education: "Formación",
      skills: "Habilidades",
      languages: "Idiomas",
    },
    summaryText:
      "Customer Success Manager con seis años en software B2B gestionando carteras recurrentes desde el onboarding hasta la renovación y expansión.",
    jobs: [
      {
        title: "Customer Success Manager",
        company: "AgendaPro Software",
        dates: "mar 2021 - Actualidad",
        bullets: [
          "Gestioné 120 cuentas B2B en HubSpot con un 94 % de retención bruta y 112 % neta.",
          "Lideré el onboarding de más de 40 cuentas por trimestre reduciendo el tiempo de valor en un 30 %.",
        ],
      },
      {
        title: "Especialista de Cuentas",
        company: "CampoNota SaaS",
        dates: "sept 2018 - feb 2021",
        bullets: [
          "Dirigí revisiones trimestrales de negocio (QBR) y formación para 85 pequeñas empresas.",
          "Detecté oportunidades de ampliación que generaron 190.000 € adicionales al año.",
        ],
      },
    ],
    edu: {
      degree: "Grado, Comunicación Corporativa",
      school: "Universidad Autónoma de Madrid",
      dates: "2014 - 2018",
    },
    skills: [
      "Onboarding",
      "Renovaciones y Upsell",
      "HubSpot CRM",
      "Control de Churn",
      "Revisiones QBR",
      "Fidelización B2B",
    ],
    languages: ["Español · Nativo", "Inglés · Fluido"],
  },
};

export interface TemplatePreviewProps {
  template: ResumeTemplateSpec;
  locale: Locale;
  colorSchemeId?: string;
}

/**
 * Faithful A4 architectural miniature matching CV Sapiens's real PDF and editor preview renderer.
 */
export function TemplatePreview({
  template,
  locale,
  colorSchemeId,
}: TemplatePreviewProps) {
  const { style } = template;
  const scheme = getColorScheme(colorSchemeId ?? template.defaultColorSchemeId);
  const palettes = resolveResumePalettes(template, scheme);
  const sample = SAMPLES[locale];
  const fontFamily = cssFont(template.fonts[0]);
  const displayFont = style.display ? cssFont(style.display.family) : fontFamily;
  const body = 9.2;
  const lineHeight = 1.5;
  const sidebar = style.sidebar;
  const header = style.header;
  const gutter = style.margin * COLUMN_GUTTER_RATIO;
  const sidePadding = style.margin * SIDE_PADDING_RATIO;

  const fullName = `${sample.firstName} ${sample.lastName}`;
  const displayName = header.stacked
    ? `${sample.firstName}\n${sample.lastName}`
    : fullName;
  const initials = `${sample.firstName[0]}${sample.lastName[0]}`.toUpperCase();
  const contactInSide = Boolean(sidebar?.holdsContact);
  const summaryInHeader = header.placement === "block";
  const inSide = (key: "summary" | "experience" | "education" | "skills" | "languages") =>
    Boolean(sidebar) &&
    (key === "skills" ||
      key === "languages" ||
      (key === "summary" && Boolean(sidebar?.holdsSummary)));

  const sectionCount = { main: 0, side: 0 };

  const renderSection = (
    key: "summary" | "experience" | "education" | "skills" | "languages",
    sectionTitle: string,
    children: ReactNode,
    entryList = false,
  ) => {
    const side = inSide(key);
    const palette = side ? palettes.side : palettes.main;
    const heading =
      side && sidebar?.fill !== "none" && !sidebar?.matchHeadings
        ? SIDE_HEADING
        : style.heading;
    const index = ++sectionCount[side ? "side" : "main"];
    const headingNode = (
      <Heading
        title={sectionTitle}
        heading={heading}
        palette={palette}
        body={body}
        index={index}
        background={palettes.page}
        font={style.display?.headings ? displayFont : undefined}
        fill={palettes.bandBackground}
        ink={palettes.band.text}
        bleed={side ? 0 : style.margin}
      />
    );
    const gap = pt(body * style.sectionGap);

    if (key === "summary" && style.summary === "band" && !side) {
      return (
        <div
          key={key}
          style={{
            margin: `${pt(-style.margin)} ${pt(-style.margin)} ${gap}`,
            padding: `${pt(style.margin * 0.9)} ${pt(style.margin)} ${pt(style.margin * 0.7)}`,
            backgroundColor: palettes.sideBackground ?? palettes.tint,
          }}
        >
          {headingNode}
          {children}
        </div>
      );
    }

    if (heading.variant === "card" && !side) {
      const size = body * heading.scale;
      return (
        <div key={key} style={{ marginBottom: gap, marginTop: pt(size * 0.55) }}>
          <div
            style={{
              position: "relative",
              border: `${pt(0.75)} solid ${palette.hairline}`,
              borderRadius: pt(5),
              padding: `${pt(size * 1.05)} ${pt(body * 1.15)} ${pt(body * 0.85)}`,
            }}
          >
            <div
              style={{
                position: "absolute",
                top: pt(-size * 0.65),
                left: pt(body * 0.8),
                padding: `0 ${pt(body * 0.4)}`,
                backgroundColor: palettes.page,
              }}
            >
              {headingNode}
            </div>
            {children}
          </div>
        </div>
      );
    }

    const railed = style.entry.marker === "rail" && !side;
    const bodyNode = railed ? (
      <div
        style={{
          position: "relative",
          marginLeft: pt(NODE_PT / 2),
          paddingLeft: pt(body * 1.25),
          borderLeft: `${pt(1)} solid ${withAlpha(palette.accent, 0.55)}`,
        }}
      >
        {entryList ? null : (
          <Ring
            palette={palette}
            background={palettes.page}
            top={pt(body * 0.65 - NODE_PT / 2)}
            left={pt(-body * 1.25 - NODE_PT / 2 - 0.5)}
          />
        )}
        {children}
      </div>
    ) : (
      children
    );

    const spineNode =
      side && sidebar?.divider === "spine" ? (
        <div
          style={{
            position: "relative",
            marginRight: pt(-gutter),
            marginBottom: pt(body * 1.05),
            borderTop: `${pt(0.75)} solid ${palettes.main.text}`,
          }}
        >
          <span
            style={{
              position: "absolute",
              right: pt(-NODE_PT * 0.375),
              top: pt(-NODE_PT * 0.375 - 0.375),
              width: pt(NODE_PT * 0.75),
              height: pt(NODE_PT * 0.75),
              backgroundColor: palettes.main.text,
              transform: "rotate(45deg)",
            }}
          />
        </div>
      ) : null;

    return (
      <div key={key} style={{ marginBottom: gap }}>
        {spineNode}
        {heading.variant === "column" ? (
          <div style={{ display: "flex" }}>
            <div
              style={{
                width: pt(LABEL_COLUMN_PT),
                flexShrink: 0,
                paddingRight: pt(12),
              }}
            >
              {headingNode}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>{bodyNode}</div>
          </div>
        ) : (
          <>
            {headingNode}
            {bodyNode}
          </>
        )}
      </div>
    );
  };

  const contactText = (
    palette: ResumePalette,
    stacked: boolean,
    align: "left" | "center" | "right" = "left",
  ) => (
    <div
      style={{
        display: "flex",
        flexDirection: stacked ? "column" : "row",
        flexWrap: "wrap",
        alignItems: stacked
          ? align === "right"
            ? "flex-end"
            : "flex-start"
          : undefined,
        justifyContent: align === "center" ? "center" : "flex-start",
        columnGap: pt(body * 1.05),
        rowGap: pt(body * 0.3),
        color: stacked ? palette.text : palette.muted,
        fontSize: pt(body * 0.9),
      }}
    >
      {sample.contact.map((item) => (
        <span key={item}>{item}</span>
      ))}
    </div>
  );

  const titleNode = (
    palette: ResumePalette,
    align: "left" | "center" | "right",
    marginTop?: string,
  ) => (
    <p
      style={{
        margin: 0,
        marginTop,
        fontSize: pt(body * (header.titleScale ?? 1.2)),
        fontWeight: header.titleItalic ? 400 : 500,
        fontStyle: header.titleItalic ? "italic" : "normal",
        fontFamily: style.display?.title ? displayFont : undefined,
        textTransform: header.titleUppercase ? "uppercase" : "none",
        textAlign: align,
        color:
          header.titleColor === "accent"
            ? palette.accent
            : header.titleColor === "text"
              ? palette.text
              : palette.muted,
      }}
    >
      {sample.jobTitle}
    </p>
  );

  const nameBlock = (
    palette: ResumePalette,
    align: "left" | "center",
    withTitle = true,
  ) => (
    <div style={{ textAlign: align }}>
      <p
        style={{
          margin: 0,
          fontSize: pt(body * header.nameScale),
          fontWeight: header.nameWeight,
          fontFamily: style.display?.name ? displayFont : undefined,
          lineHeight: header.stacked ? 1 : 1.1,
          whiteSpace: header.stacked ? "pre-line" : undefined,
          letterSpacing: `${Math.min(header.nameTracking ?? 0, MAX_TRACKING_EM)}em`,
          textTransform: header.nameUppercase ? "uppercase" : "none",
          color: header.nameColor === "accent" ? palette.accent : palette.text,
        }}
      >
        {displayName}
      </p>
      {withTitle
        ? titleNode(
            palette,
            align,
            pt(body * header.nameScale * (header.stacked ? 0.28 : 0.16)),
          )
        : null}
    </div>
  );

  const withMonogram = (block: ReactNode, ink: string) =>
    header.monogram ? (
      <div style={{ display: "flex", alignItems: "center", gap: pt(body * 1.1) }}>
        <div style={{ flex: 1, minWidth: 0 }}>{block}</div>
        <div
          style={{
            width: pt(body * 5),
            height: pt(body * 5),
            flexShrink: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: ink,
            fontSize: pt(body * 1.8),
            fontWeight: 500,
            borderRadius: "50%",
            border: `${pt(1.2)} solid ${ink}`,
          }}
        >
          {initials}
        </div>
      </div>
    ) : (
      block
    );

  const headerRule =
    header.rule === "none" ? null : header.rule === "heavy" ? (
      <div
        style={{
          marginTop: pt(body * 1),
          borderTop: `${pt(2)} solid ${palettes.main.text}`,
        }}
      />
    ) : (
      <div
        style={{
          marginTop: pt(body * 0.85),
          borderTop: `${pt(header.rule === "double" ? 1 : 0.75)} solid ${
            header.rule === "double"
              ? ruleColor(palettes.main.accent, 0.7)
              : palettes.main.hairline
          }`,
          ...(header.rule === "double"
            ? {
                borderBottom: `${pt(0.5)} solid ${ruleColor(palettes.main.accent, 0.7)}`,
                height: pt(2.2),
              }
            : {}),
        }}
      />
    );

  const inlineContact = !contactInSide;
  let pageHeader: ReactNode = null;

  if (header.placement === "band") {
    const edge = header.bandEdge ?? "straight";
    const waves = wavePaths(A4_WIDTH_PT, WAVE_EDGE_PT, "top");
    pageHeader = (
      <div
        style={{
          margin: `${pt(-style.margin)} ${pt(-style.margin)} ${pt(body * 1.6)}`,
        }}
      >
        <div
          style={{
            padding: `${pt(style.margin * 0.9)} ${pt(style.margin)} ${pt(
              style.margin * (edge === "straight" ? 0.75 : 0.35),
            )}`,
            backgroundColor: palettes.bandBackground,
          }}
        >
          {withMonogram(
            <>
              {nameBlock(palettes.band, header.align)}
              {inlineContact ? (
                <div style={{ marginTop: pt(body * 0.8) }}>
                  {contactText(palettes.band, false, header.align)}
                </div>
              ) : null}
            </>,
            palettes.band.text,
          )}
        </div>
        {edge === "diagonal" ? (
          <div
            style={{
              height: pt(28),
              backgroundColor: palettes.bandBackground,
              clipPath: "polygon(0 0, 100% 0, 0 100%)",
            }}
          />
        ) : null}
        {edge === "wave" ? (
          <svg
            viewBox={`0 0 ${A4_WIDTH_PT} ${WAVE_EDGE_PT}`}
            preserveAspectRatio="none"
            style={{
              display: "block",
              width: "100%",
              height: pt(WAVE_EDGE_PT),
              marginTop: -1,
            }}
          >
            <path d={waves.back} fill={palettes.main.accent} opacity={0.3} />
            <path d={waves.front} fill={palettes.bandBackground} />
          </svg>
        ) : null}
      </div>
    );
  } else if (header.placement === "block") {
    const top = pt(style.margin * 1.05);
    const bottom = pt(style.margin * 0.8);
    pageHeader = (
      <div
        style={{
          display: "flex",
          margin: `${pt(-style.margin)} ${pt(-style.margin)} ${pt(body * 1.6)}`,
        }}
      >
        <div
          style={{
            width: `${BLOCK_SHARE}%`,
            flexShrink: 0,
            padding: `${top} ${pt(gutter * 1.3)} ${bottom} ${pt(style.margin)}`,
            backgroundColor: palettes.bandBackground,
            color: palettes.band.text,
          }}
        >
          {nameBlock(palettes.band, "left")}
          <div style={{ marginTop: pt(body * 1) }}>
            {contactText(palettes.band, true)}
          </div>
        </div>
        <div
          style={{
            flex: 1,
            minWidth: 0,
            padding: `${top} ${pt(style.margin)} ${bottom} ${pt(gutter * 1.3)}`,
            backgroundColor: palettes.tint,
          }}
        >
          <Heading
            title={sample.sections.summary}
            heading={style.heading}
            palette={palettes.main}
            body={body}
            index={++sectionCount.main}
            background={palettes.page}
          />
          <p style={{ margin: 0 }}>{sample.summaryText}</p>
        </div>
      </div>
    );
  } else if (header.placement === "ribbon") {
    const ribbonHeight = body * header.nameScale * 1.1 + body * 1.3;
    pageHeader = (
      <div style={{ marginBottom: pt(body * 1.5) }}>
        <div style={{ display: "flex", paddingRight: pt(body * 3) }}>
          <div
            style={{
              position: "relative",
              marginLeft: pt(-style.margin),
              padding: `${pt(body * 0.65)} ${pt(body * 0.8)} ${pt(body * 0.65)} ${pt(style.margin)}`,
              backgroundColor: palettes.bandBackground,
            }}
          >
            {nameBlock(palettes.band, "left", false)}
            <RibbonPoint
              color={palettes.bandBackground}
              width={ribbonHeight * 0.42}
            />
          </div>
        </div>
        {titleNode(palettes.main, "left", pt(body * 0.85))}
        <div style={{ marginTop: pt(body * 0.65) }}>
          {contactText(palettes.main, false)}
        </div>
      </div>
    );
  } else if (header.placement === "split") {
    pageHeader = (
      <div style={{ marginBottom: pt(body * 1.5) }}>
        <div style={{ display: "flex", alignItems: "flex-end", gap: pt(body) }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            {nameBlock(palettes.main, "left")}
          </div>
          <div style={{ maxWidth: "46%", textAlign: "right" }}>
            {contactText(palettes.main, true, "right")}
          </div>
        </div>
        {headerRule}
      </div>
    );
  } else if (header.placement === "page") {
    const nameRow = header.titleBeside ? (
      <div style={{ display: "flex", alignItems: "flex-end", gap: pt(body) }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          {nameBlock(palettes.main, "left", false)}
        </div>
        <div style={{ maxWidth: "45%" }}>
          {titleNode(palettes.main, "right")}
        </div>
      </div>
    ) : (
      nameBlock(palettes.main, header.align)
    );
    const block = (
      <>
        {nameRow}
        {inlineContact ? (
          <div style={{ marginTop: pt(body * 0.75) }}>
            {contactText(palettes.main, false, header.align)}
          </div>
        ) : null}
      </>
    );
    pageHeader = (
      <div style={{ marginBottom: pt(body * 1.5) }}>
        {header.boxed ? (
          <div
            style={{
              border: `${pt(0.75)} solid ${palettes.main.hairline}`,
              borderRadius: pt(5),
              padding: `${pt(body * 1.2)} ${pt(body * 1.3)}`,
            }}
          >
            {block}
          </div>
        ) : (
          block
        )}
        {headerRule}
      </div>
    );
  }

  const summaryNode = summaryInHeader
    ? null
    : renderSection(
        "summary",
        sample.sections.summary,
        style.summary === "quote" ? (
          <p
            style={{
              margin: 0,
              fontFamily: style.display?.summary ? displayFont : undefined,
              fontSize: pt(body * 1.25),
              lineHeight: 1.4,
            }}
          >
            {sample.summaryText}
          </p>
        ) : (
          <p style={{ margin: 0 }}>{sample.summaryText}</p>
        ),
      );

  const experienceNode = renderSection(
    "experience",
    sample.sections.experience,
    <>
      {sample.jobs.map((job) => (
        <EntryRow
          key={job.company}
          title={job.title}
          organization={job.company}
          dates={job.dates}
          bullets={job.bullets}
          template={template}
          palette={palettes.main}
          background={palettes.page}
          body={body}
        />
      ))}
    </>,
    true,
  );

  const educationNode = renderSection(
    "education",
    sample.sections.education,
    <EntryRow
      title={sample.edu.degree}
      organization={sample.edu.school}
      dates={sample.edu.dates}
      bullets={[]}
      template={template}
      palette={palettes.main}
      background={palettes.page}
      body={body}
    />,
    true,
  );

  const skillsNode = renderSection(
    "skills",
    sample.sections.skills,
    <NameList
      names={sample.skills}
      layout={inSide("skills") ? "list" : style.skills}
      palette={inSide("skills") ? palettes.side : palettes.main}
      body={body}
    />,
  );

  const languagesNode = renderSection(
    "languages",
    sample.sections.languages,
    <NameList
      names={sample.languages}
      layout={
        inSide("languages")
          ? "list"
          : style.skills === "inline"
            ? "inline"
            : "grid"
      }
      palette={inSide("languages") ? palettes.side : palettes.main}
      body={body}
    />,
  );

  const allSections: Array<{
    key: "summary" | "experience" | "education" | "skills" | "languages";
    node: ReactNode;
  }> = [
    { key: "summary", node: summaryNode },
    { key: "experience", node: experienceNode },
    { key: "education", node: educationNode },
    { key: "skills", node: skillsNode },
    { key: "languages", node: languagesNode },
  ];

  const sideNodes = sidebar
    ? allSections.filter((s) => inSide(s.key)).map((s) => s.node)
    : [];
  const mainNodes = allSections
    .filter((s) => !inSide(s.key))
    .map((s) => s.node);

  const headBlock =
    header.placement === "sidebar" && Boolean(sidebar?.headBlock);

  const sideHeader =
    header.placement === "sidebar" && headBlock ? (
      <div
        style={{
          margin: `${pt(-style.margin)} ${pt(-sidePadding)} ${pt(body * style.sectionGap)}`,
          padding: `${pt(style.margin * 1.05)} ${pt(sidePadding)} ${pt(style.margin * 0.8)}`,
          backgroundColor: palettes.bandBackground,
          color: palettes.band.text,
        }}
      >
        {nameBlock(palettes.band, "left")}
        <div style={{ marginTop: pt(body * 1.1) }}>
          {contactText(palettes.band, true)}
        </div>
      </div>
    ) : header.placement === "sidebar" ? (
      <div style={{ marginBottom: pt(body * style.sectionGap) }}>
        {nameBlock(palettes.side, "left")}
      </div>
    ) : null;

  const sideContact =
    contactInSide && !headBlock ? (
      <div style={{ marginBottom: pt(body * style.sectionGap) }}>
        {contactText(palettes.side, true)}
      </div>
    ) : null;

  const textStyle: CSSProperties = { fontSize: pt(body), lineHeight };
  let pageBody: ReactNode;

  if (!sidebar) {
    pageBody = (
      <div
        style={{
          ...textStyle,
          padding: pt(style.margin),
          position: "relative",
        }}
      >
        {pageHeader}
        {mainNodes}
      </div>
    );
  } else if (sidebar.fill === "none") {
    const onRight = template.layout === "right-sidebar";
    const line =
      sidebar.divider === "spine"
        ? `${pt(1)} solid ${withAlpha(palettes.main.text, 0.85)}`
        : `${pt(0.75)} solid ${palettes.main.hairline}`;
    pageBody = (
      <div
        style={{
          ...textStyle,
          padding: pt(style.margin),
          position: "relative",
        }}
      >
        {pageHeader}
        <div
          style={{
            display: "flex",
            flexDirection: onRight ? "row" : "row-reverse",
          }}
        >
          <div
            style={{
              width: `${100 - sidebar.width}%`,
              [onRight ? "paddingRight" : "paddingLeft"]: pt(gutter),
            }}
          >
            {mainNodes}
          </div>
          <div
            style={{
              width: `${sidebar.width}%`,
              [onRight ? "paddingLeft" : "paddingRight"]: pt(gutter),
              [onRight ? "borderLeft" : "borderRight"]: line,
            }}
          >
            {sideHeader}
            {sideContact}
            {sideNodes}
          </div>
        </div>
      </div>
    );
  } else {
    const bandAbove = header.placement === "band";
    const columns = (
      <div
        style={{
          display: "flex",
          flexDirection:
            template.layout === "right-sidebar" ? "row-reverse" : "row",
          flex: 1,
          height: "100%",
        }}
      >
        <div
          style={{
            width: `${sidebar.width}%`,
            flexShrink: 0,
            padding: bandAbove
              ? `0 ${pt(sidePadding)}`
              : `${pt(style.margin)} ${pt(sidePadding)}`,
            backgroundColor: bandAbove ? undefined : palettes.sideBackground,
            color: palettes.side.text,
          }}
        >
          {sideHeader}
          {sideContact}
          {sideNodes}
        </div>
        <div
          style={{
            flex: 1,
            minWidth: 0,
            padding: bandAbove ? `0 ${pt(style.margin)}` : pt(style.margin),
          }}
        >
          {bandAbove ? null : pageHeader}
          {mainNodes}
        </div>
      </div>
    );

    pageBody = bandAbove ? (
      <div style={{ ...textStyle, position: "relative", height: "100%" }}>
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            [template.layout === "right-sidebar" ? "right" : "left"]: 0,
            width: `${sidebar.width}%`,
            backgroundColor: palettes.sideBackground,
          }}
        />
        <div
          style={{
            position: "relative",
            padding: `${pt(style.margin)} ${pt(style.margin)} 0`,
          }}
        >
          {pageHeader}
        </div>
        <div style={{ position: "relative" }}>{columns}</div>
      </div>
    ) : (
      <div style={{ ...textStyle, display: "flex", height: "100%" }}>
        {columns}
      </div>
    );
  }

  return (
    <div
      className={styles.miniaturePage}
      style={{
        backgroundColor: palettes.page,
        color: palettes.main.text,
        fontFamily,
      }}
      aria-hidden="true"
    >
      <Decor
        template={template}
        accent={palettes.main.accent}
        wedge={palettes.bandBackground}
      />
      <div style={{ position: "relative", height: "100%" }}>{pageBody}</div>
    </div>
  );
}

function Heading({
  title,
  heading,
  palette,
  body,
  index,
  background,
  font,
  fill = palette.accent,
  ink = background,
  bleed = 0,
}: {
  title: string;
  heading: ResumeHeadingStyle;
  palette: ResumePalette;
  body: number;
  index: number;
  background: string;
  font?: string;
  fill?: string;
  ink?: string;
  bleed?: number;
}) {
  const tagged = heading.variant === "pill" || heading.variant === "ribbon";
  const color = tagged
    ? ink
    : heading.color === "accent"
      ? palette.accent
      : palette.text;
  const size = body * heading.scale;
  const ruleStyle = `${pt(heading.ruleWidth ?? 0.75)} solid`;

  const label = (
    <span
      style={{
        fontSize: pt(size),
        fontWeight: heading.weight,
        fontFamily: font,
        letterSpacing: `${Math.min(heading.tracking, MAX_TRACKING_EM)}em`,
        textTransform: heading.uppercase ? "uppercase" : "none",
        lineHeight: 1.2,
        color,
      }}
    >
      {title}
    </span>
  );

  const line = (alpha: number) => (
    <span style={{ flex: 1, borderTop: `${ruleStyle} ${ruleColor(color, alpha)}` }} />
  );

  switch (heading.variant) {
    case "underline":
      return (
        <div
          style={{
            marginBottom: pt(body * 0.55),
            paddingBottom: pt(body * 0.22),
            borderBottom: `${ruleStyle} ${ruleColor(color, heading.color === "accent" ? 0.6 : 0.85)}`,
          }}
        >
          {label}
        </div>
      );
    case "line":
      return (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: pt(body * 0.65),
            marginBottom: pt(body * 0.55),
          }}
        >
          {label}
          {line(0.35)}
        </div>
      );
    case "bar":
      return (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: pt(body * 0.55),
            marginBottom: pt(body * 0.5),
          }}
        >
          <span
            style={{
              width: pt(3),
              height: pt(size * 1.05),
              backgroundColor: palette.accent,
            }}
          />
          {label}
        </div>
      );
    case "centered":
      return (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: pt(body * 0.9),
            marginBottom: pt(body * 0.65),
          }}
        >
          {line(0.45)}
          {label}
          {line(0.45)}
        </div>
      );
    case "numbered":
      return (
        <div
          style={{
            marginBottom: pt(body * 0.65),
            borderBottom: `${ruleStyle} ${ruleColor(palette.text, 0.85)}`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: pt(body * 0.65) }}>
            <span
              style={{
                backgroundColor: palette.accent,
                color: background,
                fontWeight: 700,
                fontSize: pt(size),
                lineHeight: 1.2,
                padding: `${pt(size * 0.16)} ${pt(size * 0.38)}`,
              }}
            >
              {String(index).padStart(2, "0")}
            </span>
            {label}
          </div>
        </div>
      );
    case "dash":
      return (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: pt(body * 0.45),
            marginBottom: pt(body * 0.55),
          }}
        >
          <span
            style={{
              width: pt(body * 1.05),
              height: pt(1.5),
              backgroundColor: palette.accent,
            }}
          />
          {label}
        </div>
      );
    case "slash":
      return (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: pt(body * 0.5),
            marginBottom: pt(body * 0.55),
          }}
        >
          <span
            style={{
              width: pt(size * 0.72),
              height: pt(size * 1.12),
              flexShrink: 0,
              backgroundColor: palette.accent,
              clipPath: "polygon(50% 0, 100% 0, 50% 100%, 0 100%)",
            }}
          />
          {label}
        </div>
      );
    case "pill":
      return (
        <div style={{ display: "flex", marginBottom: pt(body * 0.65) }}>
          <span
            style={{
              backgroundColor: fill,
              borderRadius: pt(size),
              padding: `${pt(size * 0.28)} ${pt(size * 0.85)}`,
              lineHeight: 1.2,
            }}
          >
            {label}
          </span>
        </div>
      );
    case "ribbon":
      return (
        <div style={{ display: "flex", marginBottom: pt(body * 0.65) }}>
          <span
            style={{
              position: "relative",
              marginLeft: pt(-bleed),
              padding: `${pt(size * 0.28)} ${pt(size * 0.5)} ${pt(size * 0.28)} ${pt(bleed)}`,
              backgroundColor: fill,
              lineHeight: 1.2,
            }}
          >
            {label}
            <RibbonPoint color={fill} width={size * 1.8 * 0.42} />
          </span>
        </div>
      );
    case "card":
    case "column":
      return <div>{label}</div>;
    case "plain":
    default:
      return <div style={{ marginBottom: pt(body * 0.45) }}>{label}</div>;
  }
}

function RibbonPoint({ color, width }: { color: string; width: number }) {
  return (
    <span
      style={{
        position: "absolute",
        top: 0,
        bottom: 0,
        left: "calc(100% - 1px)",
        width: pt(width),
        backgroundColor: color,
        clipPath: "polygon(0 0, 100% 50%, 0 100%)",
      }}
    />
  );
}

function Ring({
  palette,
  background,
  top,
  left,
}: {
  palette: ResumePalette;
  background: string;
  top: string;
  left: string;
}) {
  return (
    <span
      style={{
        position: "absolute",
        top,
        left,
        width: pt(NODE_PT),
        height: pt(NODE_PT),
        borderRadius: "50%",
        border: `${pt(1.25)} solid ${palette.accent}`,
        backgroundColor: background,
      }}
    />
  );
}

function EntryRow({
  title,
  organization,
  dates,
  bullets,
  template,
  palette,
  background,
  body,
}: {
  title: string;
  organization: string;
  dates: string;
  bullets: readonly string[];
  template: ResumeTemplateSpec;
  palette: ResumePalette;
  background: string;
  body: number;
}) {
  const { entry: entryStyle } = template.style;
  const datesEl = (
    <span
      style={{
        color: palette.muted,
        fontSize: pt(body * 0.88),
        whiteSpace: "nowrap",
      }}
    >
      {dates}
    </span>
  );
  const titleEl = (
    <span style={{ fontWeight: 700, fontSize: pt(body * 1.04) }}>{title}</span>
  );
  const orgEl = (
    <span
      style={{
        fontStyle: entryStyle.organizationItalic ? "italic" : "normal",
        fontWeight: entryStyle.organizationItalic ? 400 : 500,
      }}
    >
      {organization}
    </span>
  );

  const bulletList =
    bullets.length > 0 ? (
      <ul
        style={{
          margin: `${pt(body * 0.25)} 0 0`,
          paddingLeft: pt(body * 1.15),
          listStyleType: "disc",
        }}
      >
        {bullets.map((bullet) => (
          <li key={bullet} style={{ marginBottom: pt(body * 0.18) }}>
            {bullet}
          </li>
        ))}
      </ul>
    ) : null;

  if (entryStyle.dates === "column") {
    return (
      <div style={{ display: "flex", marginBottom: pt(body * 0.85) }}>
        <div
          style={{
            width: pt(DATE_COLUMN_PT),
            flexShrink: 0,
            paddingRight: pt(body * 0.9),
          }}
        >
          {datesEl}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div>{titleEl}</div>
          <div>{orgEl}</div>
          {bulletList}
        </div>
      </div>
    );
  }

  const head = (
    <>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          gap: pt(body * 0.8),
        }}
      >
        <span>
          {titleEl}
          {entryStyle.organization === "inline" ? <>, {orgEl}</> : null}
        </span>
        {datesEl}
      </div>
      {entryStyle.organization === "below" ? <div>{orgEl}</div> : null}
    </>
  );

  switch (entryStyle.marker) {
    case "rail":
      return (
        <div style={{ position: "relative", marginBottom: pt(body * 0.85) }}>
          <Ring
            palette={palette}
            background={background}
            top={pt(body * 0.65 - NODE_PT / 2)}
            left={pt(-body * 1.25 - NODE_PT / 2 - 0.5)}
          />
          {head}
          {bulletList}
        </div>
      );
    case "stem": {
      const dot = (edge: "top" | "bottom") => (
        <span
          style={{
            position: "absolute",
            [edge]: 0,
            left: pt(-NODE_PT * 0.4 - 0.6),
            width: pt(NODE_PT * 0.8),
            height: pt(NODE_PT * 0.8),
            borderRadius: "50%",
            backgroundColor: palette.text,
          }}
        />
      );
      return (
        <div
          style={{
            position: "relative",
            marginBottom: pt(body * 0.85),
            marginLeft: pt(NODE_PT * 0.4),
            paddingLeft: pt(body * 1.15),
            borderLeft: `${pt(1.2)} solid ${withAlpha(palette.text, 0.75)}`,
          }}
        >
          {dot("top")}
          {dot("bottom")}
          {head}
          {bulletList}
        </div>
      );
    }
    case "flag":
      return (
        <div style={{ marginBottom: pt(body * 0.85) }}>
          <div
            style={{
              paddingLeft: pt(body * 0.75),
              borderLeft: `${pt(2.4)} solid ${palette.accent}`,
            }}
          >
            {head}
          </div>
          {bulletList ? (
            <div style={{ paddingLeft: pt(body * 0.75 + 2.4) }}>{bulletList}</div>
          ) : null}
        </div>
      );
    default:
      return (
        <div style={{ marginBottom: pt(body * 0.85) }}>
          {head}
          {bulletList}
        </div>
      );
  }
}

function Decor({
  template,
  accent,
  wedge,
}: {
  template: ResumeTemplateSpec;
  accent: string;
  wedge: string;
}) {
  const { decor, margin } = template.style;
  if (decor === "edge") {
    return (
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: pt(EDGE_STRIP_PT),
          backgroundColor: wedge,
        }}
      />
    );
  }
  if (decor === "waves") {
    const height = margin * 0.8;
    const { back, front } = wavePaths(A4_WIDTH_PT, height, "bottom");
    return (
      <svg
        viewBox={`0 0 ${A4_WIDTH_PT} ${height}`}
        preserveAspectRatio="none"
        style={{
          position: "absolute",
          left: 0,
          bottom: 0,
          width: "100%",
          height: pt(height),
        }}
      >
        <path d={back} fill={accent} opacity={0.3} />
        <path d={front} fill={wedge} />
      </svg>
    );
  }
  if (decor === "wedge") {
    return (
      <div
        style={{
          position: "absolute",
          right: 0,
          bottom: 0,
          width: "55%",
          height: pt(margin * 0.75),
          backgroundColor: wedge,
          clipPath: "polygon(0 100%, 100% 0, 100% 100%)",
        }}
      />
    );
  }
  return null;
}

function NameList({
  names,
  layout,
  palette,
  body,
}: {
  names: readonly string[];
  layout: "chips" | "grid" | "inline" | "list" | "underline";
  palette: ResumePalette;
  body: number;
}) {
  if (layout === "inline") {
    return <p style={{ margin: 0 }}>{names.join("  ·  ")}</p>;
  }
  if (layout === "chips" || layout === "underline") {
    const underline = layout === "underline";
    return (
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: underline ? `${pt(body * 0.7)} ${pt(body * 1.2)}` : pt(body * 0.4),
        }}
      >
        {names.map((name) => (
          <span
            key={name}
            style={
              underline
                ? {
                    borderBottom: `${pt(0.75)} solid ${palette.hairline}`,
                    paddingBottom: pt(body * 0.18),
                    lineHeight: 1.25,
                  }
                : {
                    backgroundColor: palette.chip,
                    borderRadius: pt(2),
                    padding: `${pt(body * 0.22)} ${pt(body * 0.55)}`,
                    lineHeight: 1.2,
                  }
            }
          >
            {name}
          </span>
        ))}
      </div>
    );
  }
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns:
          layout === "grid" ? "repeat(3, minmax(0, 1fr))" : "1fr",
        rowGap: pt(body * 0.28),
        columnGap: pt(body * 1.2),
      }}
    >
      {names.map((name) => (
        <span
          key={name}
          style={{
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {name}
        </span>
      ))}
    </div>
  );
}
