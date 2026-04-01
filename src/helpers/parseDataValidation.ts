import { NextResponse } from "next/server";
import { ZodObject } from "zod";

interface ParseDataValidationInterface {
  parser: ZodObject;
  data: object;
}

export function parseDataValidation({
  parser,
  data,
}: ParseDataValidationInterface) {
  try {
    const parsedResult = parser.safeParse(data);

    if (!parsedResult.success) {
      return NextResponse.json(
        {
          message: "Validation failed",
          errors: parsedResult.error.flatten(),
        },
        { status: 400 },
      );
    }
  } catch (error) {
    return NextResponse.json(
      {
        message: "Validation failed",
        error,
      },
      { status: 400 },
    );
  }
}
