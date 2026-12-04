"use client";

import { useState } from "react";
import {
  Build,
  CD,
  CI,
  Fixture,
  FlakyTest,
  Staging,
  TestCoverage,
  TestDouble,
} from "./visuals/testing-delivery/pipeline-quality-visuals";
import {
  BlueGreenDeployment,
  CanaryRelease,
  ContractTesting,
  FeatureFlag,
  Lint,
  Monitoring,
  Rollback,
} from "./visuals/testing-delivery/release-ops-visuals";
import {
  TESTING_EXPANSION_VISUAL_IDS,
  TestingExpansionVisual,
} from "./visuals/expansion/testing-expansion-visuals";
import { Stage, VISUALS, type Locale } from "./visuals/testing-delivery/shared";
import {
  AcceptanceCriteria,
  E2ETest,
  IntegrationTest,
  RegressionTest,
  SmokeTest,
  TestCase,
  UnitTest,
} from "./visuals/testing-delivery/test-levels-visuals";

function VisualBody({ kind, locale, index }: { kind: string; locale: Locale; index: number }) {
  const props = { locale, index };
  if (kind === "acceptance-criteria") return <AcceptanceCriteria {...props} />;
  if (kind === "test-case") return <TestCase {...props} />;
  if (kind === "unit-test") return <UnitTest {...props} />;
  if (kind === "integration-test") return <IntegrationTest {...props} />;
  if (kind === "contract-testing") return <ContractTesting {...props} />;
  if (kind === "e2e-test") return <E2ETest {...props} />;
  if (kind === "smoke-test") return <SmokeTest {...props} />;
  if (kind === "regression-test") return <RegressionTest {...props} />;
  if (kind === "build") return <Build {...props} />;
  if (kind === "ci") return <CI {...props} />;
  if (kind === "cd") return <CD {...props} />;
  if (kind === "staging") return <Staging {...props} />;
  if (kind === "test-coverage") return <TestCoverage {...props} />;
  if (kind === "test-double") return <TestDouble {...props} />;
  if (kind === "test-fixture") return <Fixture {...props} />;
  if (kind === "flaky-test") return <FlakyTest {...props} />;
  if (kind === "lint") return <Lint {...props} />;
  if (kind === "monitoring") return <Monitoring {...props} />;
  if (kind === "rollback") return <Rollback {...props} />;
  if (kind === "feature-flag") return <FeatureFlag {...props} />;
  if (kind === "canary-release") return <CanaryRelease {...props} />;
  if (kind === "blue-green-deployment") return <BlueGreenDeployment {...props} />;
  return null;
}

export const TESTING_DELIVERY_VISUAL_IDS = new Set([
  ...Object.keys(VISUALS),
  ...TESTING_EXPANSION_VISUAL_IDS,
]);

export default function TestingDeliveryVisual({
  kind,
  locale = "zh",
}: {
  kind: string;
  locale?: Locale;
}) {
  const [index, setIndex] = useState<number>(0);
  if (TESTING_EXPANSION_VISUAL_IDS.has(kind)) {
    return <TestingExpansionVisual kind={kind} locale={locale} />;
  }
  if (!VISUALS[kind as keyof typeof VISUALS]) return null;
  return (
    <Stage kind={kind} locale={locale} index={index} setIndex={setIndex}>
      <VisualBody kind={kind} locale={locale} index={index} />
    </Stage>
  );
}
