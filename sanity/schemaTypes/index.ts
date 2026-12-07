import type { SchemaTypeDefinition } from "sanity";
import { faq } from "./faq";
import { promotion } from "./promotion";
import { serviceCategory } from "./serviceCategory";
import { testimonial } from "./testimonial";

export const schemaTypes: SchemaTypeDefinition[] = [serviceCategory, promotion, testimonial, faq];
