import * as z from "zod";

import {
  CATEGORY_IDS,
  MACRO_IDS,
  type AgentJourney,
  type AgentLesson,
  type AgentPractice,
  type AgentPrompt,
  type CatalogDetail,
  type CatalogListItem,
  type CatalogSourceEntry,
  type ComponentEntry,
  type ComponentSourceEntry,
  type ConceptEntry,
  type ConceptSourceEntry,
  type DetailPayload,
  type Distinction,
  type FlowEntry,
  type FlowSourceEntry,
  type LearningGoal,
  type LocalizedEntry,
  type Practice,
  type Reference,
  type ResolvedCatalogEntry,
  type UsageItem,
} from "./types.ts";

const NonEmptyStringSchema = z.string().min(1);
const NullableNonEmptyStringSchema = NonEmptyStringSchema.nullable();

export const LocaleSchema = z.enum(["zh", "en"]);
export const MacroIdSchema = z.enum(MACRO_IDS);
export const CategoryIdSchema = z.enum(CATEGORY_IDS);
export const ConceptDetailKindSchema = z.enum([
  "foundation-concept",
  "testing-delivery-concept",
  "technology",
  "ai-concept",
]);

export const UsageItemSchema: z.ZodType<UsageItem> = z
  .object({
    t: NonEmptyStringSchema,
    m: NonEmptyStringSchema,
    bad: z.boolean().optional(),
  })
  .passthrough();

export const ReferenceSchema: z.ZodType<Reference> = z
  .object({
    title: NonEmptyStringSchema,
    source: NonEmptyStringSchema,
    url: z.string().url(),
    title_en: NonEmptyStringSchema.optional(),
  })
  .passthrough();

export const DistinctionSchema: z.ZodType<Distinction> = z
  .object({
    label: NonEmptyStringSchema,
    text: NonEmptyStringSchema,
    targetId: NonEmptyStringSchema.optional(),
  })
  .passthrough();

export const LearningGoalSchema = z
  .object({
    assumes: z.string(),
    outcome: NonEmptyStringSchema,
  })
  .passthrough() satisfies z.ZodType<LearningGoal>;

export const PracticeOptionSchema = z
  .object({
    id: NonEmptyStringSchema.optional(),
    label: NonEmptyStringSchema,
    feedback: NonEmptyStringSchema,
    correct: z.boolean().optional(),
    title: NonEmptyStringSchema.optional(),
    html: NonEmptyStringSchema.optional(),
    ariaLabel: NonEmptyStringSchema.optional(),
  })
  .passthrough();

export const LocalizedPracticeSchema = z
  .object({
    title: NonEmptyStringSchema.optional(),
    instruction: NonEmptyStringSchema.optional(),
    options: z.array(PracticeOptionSchema).min(2).optional(),
  })
  .passthrough();

export const PracticeSchema: z.ZodType<Practice> = z
  .object({
    title: NonEmptyStringSchema,
    instruction: NonEmptyStringSchema.optional(),
    options: z.array(PracticeOptionSchema).min(2),
    en: LocalizedPracticeSchema.optional(),
  })
  .strict();

export const AgentPromptSchema: z.ZodType<AgentPrompt> = z
  .object({
    title: NonEmptyStringSchema,
    text: NonEmptyStringSchema,
    en: z
      .object({
        title: NonEmptyStringSchema,
        text: NonEmptyStringSchema,
      })
      .optional(),
  })
  .passthrough();

const AnatomyPartSchema = z
  .object({
    key: NonEmptyStringSchema,
    cn: NonEmptyStringSchema,
    en: NonEmptyStringSchema,
    desc: NonEmptyStringSchema,
    desc_en: NonEmptyStringSchema.optional(),
  })
  .passthrough();

const AnatomySchema = z
  .object({
    demo: NonEmptyStringSchema,
    demo_en: NonEmptyStringSchema.optional(),
    parts: z.array(AnatomyPartSchema).min(1),
  })
  .passthrough();

const LocalizedAnatomyPartSchema = AnatomyPartSchema.extend({
  label: NonEmptyStringSchema.optional(),
  secondaryLabel: NonEmptyStringSchema.optional(),
});

const LocalizedAnatomySchema = AnatomySchema.extend({
  parts: z.array(LocalizedAnatomyPartSchema).min(1),
});

const VariantSchema = z
  .object({
    cn: NonEmptyStringSchema,
    en: NonEmptyStringSchema,
    demo: NonEmptyStringSchema,
    demo_en: NonEmptyStringSchema.optional(),
    when: NonEmptyStringSchema,
    when_en: NonEmptyStringSchema.optional(),
  })
  .passthrough();

const LocalizedVariantSchema = VariantSchema.extend({
  label: NonEmptyStringSchema.optional(),
  secondaryLabel: NonEmptyStringSchema.optional(),
});

const HistoryItemSchema = z
  .object({
    year: NonEmptyStringSchema.optional(),
    title: NonEmptyStringSchema,
    desc: NonEmptyStringSchema,
    year_en: NonEmptyStringSchema.optional(),
    title_en: NonEmptyStringSchema.optional(),
    desc_en: NonEmptyStringSchema.optional(),
  })
  .passthrough();

export const InteractiveExampleSchema = z
  .object({
    label: NonEmptyStringSchema,
    steps: z
      .array(
        z.object({
          id: NonEmptyStringSchema,
          label: NonEmptyStringSchema,
          demo: NonEmptyStringSchema,
          caption: NonEmptyStringSchema,
          action: z
            .object({ label: NonEmptyStringSchema, target: NonEmptyStringSchema })
            .optional(),
        }),
      )
      .min(2)
      .max(4),
  })
  .superRefine((example, ctx) => {
    const ids = new Set(example.steps.map((step) => step.id));
    if (ids.size !== example.steps.length)
      ctx.addIssue({ code: "custom", message: "示例步骤 ID 不得重复" });
    example.steps.forEach((step, index) => {
      if (step.action && (!ids.has(step.action.target) || step.action.target === step.id)) {
        ctx.addIssue({
          code: "custom",
          path: ["steps", index, "action"],
          message: "示例操作必须指向另一个存在的步骤",
        });
      }
    });
  });

const ConceptVisualModuleSchema = z
  .object({
    type: z.literal("concept-visual"),
    title: NonEmptyStringSchema,
    visualKind: NonEmptyStringSchema,
    example: InteractiveExampleSchema.optional(),
  })
  .passthrough();

const PlainExplanationModuleSchema = z
  .object({
    type: z.literal("plain-explanation"),
    title: NonEmptyStringSchema,
    items: z
      .array(
        z
          .object({
            title: NonEmptyStringSchema,
            text: NonEmptyStringSchema,
          })
          .passthrough(),
      )
      .min(1),
  })
  .passthrough();

const BoundaryNoteModuleSchema = z
  .object({
    type: z.literal("boundary-note"),
    title: NonEmptyStringSchema,
    text: NonEmptyStringSchema,
  })
  .passthrough();

const LearningPathModuleSchema = z
  .object({
    type: z.literal("learning-path"),
    title: NonEmptyStringSchema,
    ids: z.array(NonEmptyStringSchema),
  })
  .passthrough();

const AgentSkillGuideContentSchema = z.object({
  title: NonEmptyStringSchema.optional(),
  install: z.object({
    eyebrow: NonEmptyStringSchema,
    title: NonEmptyStringSchema,
    lead: NonEmptyStringSchema,
    prompt: NonEmptyStringSchema,
    sources: z.array(NonEmptyStringSchema).min(1),
    usagePrompt: NonEmptyStringSchema,
    usageNote: NonEmptyStringSchema,
    boundary: NonEmptyStringSchema,
  }),
  value: z.object({
    eyebrow: NonEmptyStringSchema,
    title: NonEmptyStringSchema,
    lead: NonEmptyStringSchema,
    workflow: z.object({
      title: NonEmptyStringSchema,
      items: z.array(NonEmptyStringSchema).min(1),
    }),
    knowledge: z.object({
      title: NonEmptyStringSchema,
      items: z.array(NonEmptyStringSchema).min(1),
    }),
  }),
  creation: z.object({
    eyebrow: NonEmptyStringSchema,
    title: NonEmptyStringSchema,
    lead: NonEmptyStringSchema,
    prompt: NonEmptyStringSchema,
    steps: z.array(NonEmptyStringSchema).min(1),
  }),
  test: z.object({
    eyebrow: NonEmptyStringSchema,
    title: NonEmptyStringSchema,
    lead: NonEmptyStringSchema,
    task: NonEmptyStringSchema,
    without: NonEmptyStringSchema,
    with: NonEmptyStringSchema,
    metrics: z.array(NonEmptyStringSchema).min(1),
    boundary: NonEmptyStringSchema,
  }),
  practices: z.object({
    eyebrow: NonEmptyStringSchema,
    title: NonEmptyStringSchema,
    lead: NonEmptyStringSchema,
    topics: z
      .array(
        z.object({
          id: NonEmptyStringSchema,
          label: NonEmptyStringSchema,
          detail: NonEmptyStringSchema,
        }),
      )
      .min(1),
  }),
});

const AgentSkillGuideModuleSchema = AgentSkillGuideContentSchema.extend({
  type: z.literal("agent-skill-guide"),
  title: NonEmptyStringSchema,
}).passthrough();

export const ConceptModuleSchema = z.discriminatedUnion("type", [
  ConceptVisualModuleSchema,
  PlainExplanationModuleSchema,
  BoundaryNoteModuleSchema,
  LearningPathModuleSchema,
  AgentSkillGuideModuleSchema,
]);

const FlowStepSchema = z
  .object({
    id: NonEmptyStringSchema,
    label: NonEmptyStringSchema,
    owner: NonEmptyStringSchema,
    detail: NonEmptyStringSchema,
  })
  .passthrough();

const LocalizedFlowLessonSchema = z
  .object({
    title: NonEmptyStringSchema.optional(),
    instruction: NonEmptyStringSchema.optional(),
    steps: z.array(FlowStepSchema).min(1).optional(),
    focusStepIds: z.array(NonEmptyStringSchema).optional(),
    boundary: NonEmptyStringSchema.optional(),
    practice: LocalizedPracticeSchema.optional(),
    agentPrompt: NonEmptyStringSchema.optional(),
  })
  .passthrough();

const FlowLessonSchema = z
  .object({
    title: NonEmptyStringSchema,
    instruction: NonEmptyStringSchema,
    steps: z.array(FlowStepSchema).min(1),
    focusStepIds: z.array(NonEmptyStringSchema),
    boundary: NonEmptyStringSchema,
    practice: PracticeSchema,
    agentPrompt: NonEmptyStringSchema,
    en: LocalizedFlowLessonSchema,
  })
  .passthrough();

const EntryTranslationSchema = z
  .object({
    quote: NonEmptyStringSchema,
    tagline: NonEmptyStringSchema,
    desc: NonEmptyStringSchema,
    demo: NonEmptyStringSchema.optional(),
    demoDetail: NonEmptyStringSchema.optional(),
    prompt: NonEmptyStringSchema.optional(),
    use: z.array(UsageItemSchema).optional(),
    dont: z.array(UsageItemSchema).optional(),
    principles: z.array(UsageItemSchema).optional(),
    scenes: z.array(NonEmptyStringSchema).optional(),
    sceneUI: z.array(NonEmptyStringSchema).optional(),
    learning: LearningGoalSchema.optional(),
    modules: z.array(ConceptModuleSchema).optional(),
    distinctions: z.array(DistinctionSchema).optional(),
    comparison: z
      .object({
        title: NonEmptyStringSchema,
        decision: NonEmptyStringSchema,
        currentLabel: NonEmptyStringSchema,
        otherLabel: NonEmptyStringSchema,
        otherId: NonEmptyStringSchema.optional(),
        dimensions: z
          .array(
            z
              .object({
                label: NonEmptyStringSchema,
                current: NonEmptyStringSchema,
                other: NonEmptyStringSchema,
              })
              .strict(),
          )
          .min(1),
        scenario: z
          .object({
            title: NonEmptyStringSchema,
            text: NonEmptyStringSchema,
          })
          .strict(),
      })
      .strict()
      .optional(),
    anatomy: z
      .object({
        demo: NonEmptyStringSchema.optional(),
        parts: z
          .array(
            z
              .object({
                label: NonEmptyStringSchema.optional(),
                desc: NonEmptyStringSchema.optional(),
              })
              .strict(),
          )
          .optional(),
      })
      .strict()
      .optional(),
    variants: z
      .array(
        z
          .object({
            label: NonEmptyStringSchema.optional(),
            demo: NonEmptyStringSchema,
            when: NonEmptyStringSchema,
          })
          .passthrough(),
      )
      .optional(),
    history: z.array(HistoryItemSchema).optional(),
    lessonPractice: LocalizedPracticeSchema.optional(),
    lessonAgentPrompt: z
      .object({
        title: NonEmptyStringSchema,
        text: NonEmptyStringSchema,
      })
      .optional(),
    guide: AgentSkillGuideContentSchema.optional(),
  })
  .strict();

const EntryTranslationPatchSchema = EntryTranslationSchema.partial().strict();

export const CatalogEntryCommonSchema = z
  .object({
    id: NonEmptyStringSchema,
    name: NonEmptyStringSchema,
    cn: NonEmptyStringSchema,
    cat: NonEmptyStringSchema,
    tagline: NonEmptyStringSchema,
    desc: NonEmptyStringSchema,
    demo: z.string(),
    en: EntryTranslationSchema,
    quote: NonEmptyStringSchema,
    aliases: z.array(NonEmptyStringSchema).optional(),
    references: z.array(ReferenceSchema).optional(),
    distinctions: z.array(DistinctionSchema).optional(),
    comparison: EntryTranslationSchema.shape.comparison,
    prerequisites: z.array(NonEmptyStringSchema).optional(),
    learning: LearningGoalSchema.optional(),
    lessonPractice: PracticeSchema.optional(),
    lessonAgentPrompt: AgentPromptSchema.optional(),
  })
  .strict();

const ComponentEntryFields = {
  kind: z.literal("component").optional(),
  detailKind: z.never().optional(),
  detailTemplate: z.never().optional(),
  use: z.array(UsageItemSchema).optional(),
  dont: z.array(UsageItemSchema).optional(),
  scenes: z.array(NonEmptyStringSchema).optional(),
  sceneUI: z.array(NonEmptyStringSchema).optional(),
  sceneUI_en: z.array(NonEmptyStringSchema).optional(),
  anatomy: AnatomySchema.optional(),
  variants: z.array(VariantSchema).optional(),
  principles: z.array(UsageItemSchema).optional(),
  history: z.array(HistoryItemSchema).optional(),
  demoDetail: z.string().optional(),
  prompt: NonEmptyStringSchema.optional(),
  prompt_en: NonEmptyStringSchema.optional(),
  promptTitle: NonEmptyStringSchema.optional(),
  promptTitle_en: NonEmptyStringSchema.optional(),
  promptPlacement: NonEmptyStringSchema.optional(),
  promptKind: NonEmptyStringSchema.optional(),
  omitUsage: z.boolean().optional(),
  practice: z
    .object({
      className: NonEmptyStringSchema,
      title: NonEmptyStringSchema,
      instruction: NonEmptyStringSchema,
      pageLabel: NonEmptyStringSchema,
      initial: z.object({
        title: NonEmptyStringSchema,
        feedback: z.string(),
      }),
      options: z.array(PracticeOptionSchema).min(2),
      en: z
        .object({
          title: NonEmptyStringSchema,
          instruction: NonEmptyStringSchema,
          pageLabel: NonEmptyStringSchema,
          initial: z.object({
            title: NonEmptyStringSchema,
            feedback: z.string(),
          }),
          options: z.array(PracticeOptionSchema).min(2),
        })
        .optional(),
    })
    .passthrough()
    .optional(),
};

export const ComponentSourceEntrySchema = CatalogEntryCommonSchema.extend(
  ComponentEntryFields,
) satisfies z.ZodType<ComponentSourceEntry>;

export const ConceptSourceEntrySchema = CatalogEntryCommonSchema.extend({
  kind: z.literal("concept").optional(),
  detailKind: ConceptDetailKindSchema,
  detailTemplate: z.never().optional(),
  modules: z.array(ConceptModuleSchema).min(1),
}) satisfies z.ZodType<ConceptSourceEntry>;

export const FlowSourceEntrySchema = CatalogEntryCommonSchema.extend({
  kind: z.literal("flow").optional(),
  detailTemplate: z.literal("flow"),
  detailKind: z.never().optional(),
  flowLesson: FlowLessonSchema,
  use: z.array(UsageItemSchema).optional(),
  dont: z.array(UsageItemSchema).optional(),
  scenes: z.array(NonEmptyStringSchema).optional(),
  sceneUI: z.array(NonEmptyStringSchema).optional(),
  sceneUI_en: z.array(NonEmptyStringSchema).optional(),
  anatomy: AnatomySchema.optional(),
  variants: z.array(VariantSchema).optional(),
  demoDetail: z.string().optional(),
  omitUsage: z.boolean().optional(),
}) satisfies z.ZodType<FlowSourceEntry>;

export const CatalogSourceEntrySchema = z.union([
  FlowSourceEntrySchema,
  ConceptSourceEntrySchema,
  ComponentSourceEntrySchema,
]) satisfies z.ZodType<CatalogSourceEntry>;

export const CatalogSourceEntriesSchema = z.array(CatalogSourceEntrySchema);

export const ComponentEntrySchema = ComponentSourceEntrySchema.extend({
  cat: CategoryIdSchema,
  kind: z.literal("component"),
}) satisfies z.ZodType<ComponentEntry>;

export const ConceptEntrySchema = ConceptSourceEntrySchema.extend({
  cat: CategoryIdSchema,
  kind: z.literal("concept"),
}) satisfies z.ZodType<ConceptEntry>;

export const FlowEntrySchema = FlowSourceEntrySchema.extend({
  cat: CategoryIdSchema,
  kind: z.literal("flow"),
}) satisfies z.ZodType<FlowEntry>;

export const ResolvedCatalogEntrySchema = z.union([
  FlowEntrySchema,
  ConceptEntrySchema,
  ComponentEntrySchema,
]) satisfies z.ZodType<ResolvedCatalogEntry>;

const LocalizedComponentEntrySchema = ComponentEntrySchema.extend({
  anatomy: LocalizedAnatomySchema.optional(),
  variants: z.array(LocalizedVariantSchema).optional(),
});

const LocalizedConceptEntrySchema = ConceptEntrySchema;

const LocalizedFlowEntrySchema = FlowEntrySchema.extend({
  anatomy: LocalizedAnatomySchema.optional(),
  variants: z.array(LocalizedVariantSchema).optional(),
});

export const LocalizedEntrySchema = z.union([
  LocalizedFlowEntrySchema,
  LocalizedConceptEntrySchema,
  LocalizedComponentEntrySchema,
]) satisfies z.ZodType<LocalizedEntry>;

const CatalogListTranslationSchema = z
  .object({
    quote: NonEmptyStringSchema,
    tagline: NonEmptyStringSchema,
    desc: NonEmptyStringSchema,
    demo: NonEmptyStringSchema.optional(),
  })
  .passthrough();

export const CatalogListItemSchema = z
  .object({
    searchOutcome: NonEmptyStringSchema.optional(),
    id: NonEmptyStringSchema,
    name: NonEmptyStringSchema,
    cn: NonEmptyStringSchema,
    cat: CategoryIdSchema,
    tagline: NonEmptyStringSchema,
    desc: NonEmptyStringSchema,
    demo: z.string(),
    quote: NonEmptyStringSchema,
    aliases: z.array(NonEmptyStringSchema).optional(),
    distinctions: z.array(DistinctionSchema).optional(),
    prerequisites: z.array(NonEmptyStringSchema).optional(),
    learning: LearningGoalSchema.optional(),
    omitUsage: z.boolean().optional(),
    detailKind: ConceptDetailKindSchema.optional(),
    detailTemplate: z.literal("flow").optional(),
    en: CatalogListTranslationSchema,
  })
  .passthrough() satisfies z.ZodType<CatalogListItem>;

export const CatalogDetailSchema = z
  .object({
    learning: LearningGoalSchema.optional(),
    sceneUI: z.array(NonEmptyStringSchema).optional(),
    sceneUI_en: z.array(NonEmptyStringSchema).optional(),
    anatomy: AnatomySchema.optional(),
    variants: z.array(VariantSchema).optional(),
    use: z.array(UsageItemSchema).optional(),
    dont: z.array(UsageItemSchema).optional(),
    principles: z.array(UsageItemSchema).optional(),
    history: z.array(HistoryItemSchema).optional(),
    modules: z.array(ConceptModuleSchema).optional(),
    lessonPractice: PracticeSchema.optional(),
    lessonAgentPrompt: AgentPromptSchema.optional(),
    flowLesson: FlowLessonSchema.optional(),
    demoDetail: z.string().optional(),
    prompt: NonEmptyStringSchema.optional(),
    prompt_en: NonEmptyStringSchema.optional(),
    promptTitle: NonEmptyStringSchema.optional(),
    promptTitle_en: NonEmptyStringSchema.optional(),
    promptPlacement: NonEmptyStringSchema.optional(),
    promptKind: NonEmptyStringSchema.optional(),
    references: z.array(ReferenceSchema).optional(),
    scenes: z.array(NonEmptyStringSchema).optional(),
    practice: ComponentEntryFields.practice,
    comparison: EntryTranslationSchema.shape.comparison,
    en: EntryTranslationPatchSchema.optional(),
    usageMocks: z.record(z.string(), z.string()).optional(),
  })
  .strip() satisfies z.ZodType<CatalogDetail>;

export const DetailPayloadSchema: z.ZodType<DetailPayload> = z.object({
  __formatVersion: z.literal(2),
  __revision: NonEmptyStringSchema,
  __entryId: NonEmptyStringSchema,
  entry: CatalogDetailSchema.refine(
    (entry) => Object.keys(entry).length > 0,
    "Catalog detail payload must not be empty.",
  ),
});

const AgentPracticeOptionSchema = z
  .object({
    label: NonEmptyStringSchema,
    title: NonEmptyStringSchema.optional(),
    feedback: NonEmptyStringSchema,
    correct: z.boolean(),
  })
  .strict();

export const AgentPracticeSchema: z.ZodType<AgentPractice> = z
  .object({
    title: NonEmptyStringSchema,
    instruction: NonEmptyStringSchema.optional(),
    options: z.array(AgentPracticeOptionSchema).min(2),
  })
  .strict();

const AgentLessonSummaryShape = {
  id: NonEmptyStringSchema,
  title: NonEmptyStringSchema,
  secondaryTitle: NullableNonEmptyStringSchema,
  category: NonEmptyStringSchema,
  macroCategory: NullableNonEmptyStringSchema,
  tagline: NonEmptyStringSchema,
  aliases: z.array(NonEmptyStringSchema),
  path: NonEmptyStringSchema,
  url: z.string().url(),
  learningOutcome: NullableNonEmptyStringSchema,
  prerequisites: z.array(NonEmptyStringSchema),
};

export const AgentLessonSummarySchema = z.object(AgentLessonSummaryShape).strict();

export const AgentLessonSchema: z.ZodType<AgentLesson> = z
  .object({
    ...AgentLessonSummaryShape,
    description: NonEmptyStringSchema,
    learning: LearningGoalSchema.strict().nullable(),
    distinctions: z.array(
      z
        .object({
          label: NonEmptyStringSchema,
          explanation: NonEmptyStringSchema,
          target: z
            .object({
              id: NonEmptyStringSchema,
              title: NonEmptyStringSchema,
              url: z.string().url(),
            })
            .strict()
            .optional(),
        })
        .strict(),
    ),
    prerequisiteLessons: z.array(
      z
        .object({
          id: NonEmptyStringSchema,
          title: NonEmptyStringSchema,
          url: z.string().url(),
        })
        .strict(),
    ),
    usage: z
      .object({
        use: z.array(NonEmptyStringSchema),
        avoid: z.array(NonEmptyStringSchema),
        scenarios: z.array(NonEmptyStringSchema),
      })
      .strict(),
    explanation: z.array(
      z
        .object({
          title: NonEmptyStringSchema,
          text: NonEmptyStringSchema,
        })
        .strict(),
    ),
    boundary: NullableNonEmptyStringSchema,
    flowLesson: z
      .object({
        title: NonEmptyStringSchema,
        steps: z.array(
          z
            .object({
              id: NonEmptyStringSchema,
              label: NonEmptyStringSchema,
              owner: NonEmptyStringSchema,
              detail: NonEmptyStringSchema,
              focused: z.boolean(),
            })
            .strict(),
        ),
        boundary: NonEmptyStringSchema,
        practice: AgentPracticeSchema.nullable(),
        agentPrompt: NonEmptyStringSchema,
      })
      .strict()
      .nullable(),
    lessonPractice: AgentPracticeSchema.nullable(),
    agentPrompt: NullableNonEmptyStringSchema,
    nextLessons: z.array(
      z
        .object({
          id: NonEmptyStringSchema,
          title: NonEmptyStringSchema,
          url: z.string().url(),
        })
        .strict(),
    ),
    relatedLessons: z.array(
      z
        .object({
          id: NonEmptyStringSchema,
          title: NonEmptyStringSchema,
          url: z.string().url(),
        })
        .strict(),
    ),
    visualCapabilities: z.array(NonEmptyStringSchema),
    references: z.array(
      z
        .object({
          title: NonEmptyStringSchema,
          source: NonEmptyStringSchema,
          url: z.string().url(),
        })
        .strict(),
    ),
  })
  .strict();

export const AgentLessonSearchResultSchema = AgentLessonSummarySchema.extend({
  score: z.number().nonnegative(),
  matchedFields: z.array(NonEmptyStringSchema),
}).strict();

const AgentJourneySummaryShape = {
  id: NonEmptyStringSchema,
  title: NonEmptyStringSchema,
  outcome: NonEmptyStringSchema,
  intentExamples: z.array(NonEmptyStringSchema).min(1),
  stageCount: z.number().int().positive(),
};

export const AgentJourneySummarySchema = z.object(AgentJourneySummaryShape).strict();

export const AgentJourneySchema: z.ZodType<AgentJourney> = z
  .object({
    ...AgentJourneySummaryShape,
    stages: z.array(
      z
        .object({
          id: NonEmptyStringSchema,
          order: z.number().int().positive(),
          title: NonEmptyStringSchema,
          action: NonEmptyStringSchema,
          evidence: NonEmptyStringSchema,
          optionalWhen: NullableNonEmptyStringSchema,
          lessons: z.array(
            z
              .object({
                id: NonEmptyStringSchema,
                title: NonEmptyStringSchema,
                url: z.string().url(),
                tagline: NonEmptyStringSchema,
              })
              .strict(),
          ),
        })
        .strict(),
    ),
  })
  .strict();

export const AgentJourneySearchResultSchema = AgentJourneySummarySchema.extend({
  score: z.number().nonnegative(),
  matchedFields: z.array(NonEmptyStringSchema),
}).strict();

export const AgentManifestSchema = z
  .object({
    name: z.literal("VibeHub"),
    schemaVersion: NonEmptyStringSchema,
    revision: NonEmptyStringSchema,
    siteUrl: z.string().url(),
    apiBaseUrl: z.string().url(),
    language: z.enum(["zh-CN", "en-US"]),
    capabilities: z.array(NonEmptyStringSchema),
    endpoints: z
      .object({
        manifest: NonEmptyStringSchema,
        search: NonEmptyStringSchema,
        lesson: NonEmptyStringSchema,
        journeys: NonEmptyStringSchema,
        journey: NonEmptyStringSchema,
        activity: NonEmptyStringSchema,
      })
      .strict(),
    activityProtocol: z
      .object({
        version: z.literal(1),
        transport: z.literal("url-hash"),
        persistence: z.literal("stateless"),
        modules: z.array(
          z
            .object({
              id: NonEmptyStringSchema,
              label: NonEmptyStringSchema,
              description: NonEmptyStringSchema,
            })
            .strict(),
        ),
        specExample: z
          .object({
            v: z.literal(1),
            goal: NonEmptyStringSchema,
            context: NonEmptyStringSchema,
            focus: NonEmptyStringSchema,
            modules: z.array(NonEmptyStringSchema),
          })
          .strict(),
      })
      .strict(),
    taxonomy: z.array(
      z
        .object({
          id: MacroIdSchema,
          title: NonEmptyStringSchema,
          categories: z.array(
            z
              .object({
                name: NonEmptyStringSchema,
                count: z.number().int().nonnegative(),
              })
              .strict(),
          ),
        })
        .strict(),
    ),
  })
  .strict();

export const AgentLessonSearchDataSchema = z
  .object({
    locale: LocaleSchema,
    query: z.string(),
    category: z.string().nullable(),
    count: z.number().int().nonnegative(),
    results: z.array(AgentLessonSearchResultSchema),
  })
  .strict();

export const AgentJourneySearchDataSchema = z
  .object({
    locale: LocaleSchema,
    query: z.string(),
    count: z.number().int().nonnegative(),
    results: z.array(AgentJourneySearchResultSchema),
  })
  .strict();

export const AgentApiDataSchema = z.union([
  AgentManifestSchema,
  AgentLessonSchema,
  AgentJourneySchema,
  AgentLessonSearchDataSchema,
  AgentJourneySearchDataSchema,
]);

export function createAgentSuccessEnvelopeSchema<T extends z.ZodType>(dataSchema: T) {
  return z
    .object({
      schemaVersion: NonEmptyStringSchema,
      revision: NonEmptyStringSchema,
      data: dataSchema,
    })
    .strict();
}

export const AgentErrorEnvelopeSchema = z
  .object({
    schemaVersion: NonEmptyStringSchema,
    revision: NonEmptyStringSchema,
    error: z
      .object({
        code: NonEmptyStringSchema,
        message: NonEmptyStringSchema,
      })
      .strict(),
  })
  .strict();
