import { z } from "zod";
import { contactFormSchema } from "./schema";

export const api = {
  contact: {
    submit: {
      method: "POST" as const,
      path: "/api/contact",
      input: contactFormSchema,
      responses: {
        200: z.object({ message: z.string() }),
        400: z.object({ message: z.string(), field: z.string().optional() }),
        500: z.object({ message: z.string() }),
      },
    },
  },
};
