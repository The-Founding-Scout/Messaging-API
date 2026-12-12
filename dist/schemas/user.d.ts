import { z } from "zod";
export declare const updateProfileSchema: z.ZodObject<{
    username: z.ZodOptional<z.ZodString>;
    displayName: z.ZodOptional<z.ZodString>;
    avatar: z.ZodOptional<z.ZodNullable<z.ZodURL>>;
}, z.core.$strict>;
//# sourceMappingURL=user.d.ts.map