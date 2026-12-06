import type { SchemaTypeDefinition } from "sanity";
import { promotion } from "./promotion";
import { serviceCategory } from "./serviceCategory";

export const schemaTypes: SchemaTypeDefinition[] = [serviceCategory, promotion];
