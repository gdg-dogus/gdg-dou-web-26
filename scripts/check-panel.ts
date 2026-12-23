/**
 * Paneldeki formları (public/admin/config.yml) Zod şemalarıyla karşılaştırır.
 *
 * Panel kaydettiğini doğrudan main'e yazar. Form, şemanın kabul etmediği bir değere izin verirse
 * kayıttan sonraki build durur ve site güncellenmez. Bu kontrol o uyuşmazlığı önceden yakalar.
 */
import fs from "node:fs";
import matter from "gray-matter";
import { type ZodType, z } from "zod";
import { postFrontmatterSchema } from "@/features/blog/schema";
import { eventSchema } from "@/features/events/schema";
import { offerSchema } from "@/features/offers/schema";
import { projectSchema } from "@/features/projects/schema";
import { memberSchema, teamsFileSchema } from "@/features/team/schema";

type Field = {
  name: string;
  widget?: string;
  type?: string;
  required?: boolean;
  multiple?: boolean;
  min?: number;
  options?: (string | { value: string })[];
  field?: Field;
  fields?: Field[];
};
type Form = {
  name: string;
  fields?: Field[];
  field_groups?: { fields: Field[] }[];
  files?: Form[];
};

type JsonSchema = {
  type?: string;
  format?: string;
  enum?: string[];
  properties?: Record<string, JsonSchema>;
  required?: string[];
  items?: JsonSchema;
  minItems?: number;
};

/** Formu olan her şema. `ignore`: formda ya da şemada bilerek tek başına duran alanlar. */
const forms: { form: string; schema: ZodType; ignore?: string[] }[] = [
  { form: "events", schema: eventSchema, ignore: ["slug"] },
  { form: "members", schema: memberSchema },
  { form: "offers", schema: offerSchema, ignore: ["id"] },
  { form: "projects", schema: projectSchema, ignore: ["slug"] },
  { form: "blog", schema: postFrontmatterSchema, ignore: ["body"] },
  { form: "settings/teams", schema: teamsFileSchema },
];

function compareFields(fields: Field[], schema: JsonSchema, at: string, ignore: string[] = []) {
  const problems: string[] = [];
  const properties = schema.properties ?? {};
  const byName = new Map(fields.map((f) => [f.name, f]));

  for (const name of byName.keys()) {
    if (!(name in properties) && !ignore.includes(name))
      problems.push(`${at}.${name}: formda var, şemada yok`);
  }
  for (const [name, property] of Object.entries(properties)) {
    if (ignore.includes(name)) continue;
    const field = byName.get(name);
    if (!field) {
      problems.push(`${at}.${name}: şemada var, formda yok`);
      continue;
    }
    if (schema.required?.includes(name) && field.required === false)
      problems.push(`${at}.${name}: şemada zorunlu, formda boş bırakılabiliyor`);
    problems.push(...compareValue(field, property, `${at}.${name}`));
  }
  return problems;
}

function compareValue(field: Field, schema: JsonSchema, at: string): string[] {
  if (schema.type === "array" && schema.items) {
    const problems =
      (field.min ?? 0) < (schema.minItems ?? 0)
        ? [`${at}: formda "min: ${schema.minItems}" yok`]
        : [];
    // Çoklu seçim ve çoklu görsel alanlarında değer, alanın kendisiyle tanımlanır.
    const item = field.field ?? { ...field, min: undefined };
    return [...problems, ...compareValue(item, schema.items, at)];
  }
  if (schema.type === "object") return compareFields(field.fields ?? [], schema, at);
  if (schema.format === "uri" && field.type !== "url") return [`${at}: formda "type: url" yok`];
  if (schema.enum) {
    const options = (field.options ?? []).map((o) => (typeof o === "string" ? o : o.value));
    const different = [
      ...options.filter((o) => !schema.enum?.includes(o)),
      ...schema.enum.filter((o) => !options.includes(o)),
    ];
    if (different.length) return [`${at}: seçenekler şemayla aynı değil (${different.join(", ")})`];
  }
  return [];
}

export function checkPanel(file = "public/admin/config.yml") {
  // gray-matter YAML'ı zaten okuyor; ayrı bir YAML paketine gerek yok.
  const config = matter(`---\n${fs.readFileSync(file, "utf8")}\n---`).data as {
    collections: Form[];
  };
  const problems = forms.flatMap(({ form, schema, ignore }) => {
    const [name, fileName] = form.split("/");
    const collection = config.collections.find((c) => c.name === name);
    const target = fileName ? collection?.files?.find((f) => f.name === fileName) : collection;
    if (!target) return [`${form}: formu yok`];
    const fields = target.fields ?? target.field_groups?.flatMap((g) => g.fields) ?? [];
    const json = z.toJSONSchema(schema, { io: "input", unrepresentable: "any" }) as JsonSchema;
    return compareFields(fields, json, form, ignore);
  });
  if (problems.length) throw new Error(problems.map((p) => `  ${p}`).join("\n"));
  return forms;
}
