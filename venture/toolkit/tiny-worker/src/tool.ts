// The one tool: a made-up bakery's chart of accounts. No real business data.
export const categoriesTool = {
  name: "lookupCategories",
  description:
    "Returns the chart of accounts of a business. Call it before suggesting a category for a bank line.",
  input_schema: {
    type: "object" as const,
    properties: { businessId: { type: "string", description: "The business, for example bakery-demo" } },
    required: ["businessId"],
    additionalProperties: false,
  },
};

const charts: Record<string, string[]> = {
  "bakery-demo": [
    "Ingredients (cost of goods)",
    "Packaging",
    "Rent",
    "Utilities",
    "Wages",
    "Equipment",
    "Owner drawings (personal)",
    "Sales income",
  ],
};

// The model's input is checked here: it is not trusted just because it has a schema.
export function lookupCategories(input: unknown): string {
  const businessId = (input as { businessId?: unknown } | null)?.businessId;
  if (typeof businessId !== "string" || !Object.hasOwn(charts, businessId)) {
    throw new Error("Unknown business. Use bakery-demo.");
  }
  return JSON.stringify(charts[businessId]);
}
