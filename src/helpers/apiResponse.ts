import { NextResponse } from "next/server";

interface ApiResponseInterface {
  message: string;
  data: object;
  status: number;
}

export async function apiResponse({
  message,
  data,
  status = 200,
}: ApiResponseInterface) {
  return NextResponse.json(
    {
      success: true,
      message,
      data,
    },
    { status },
  );
}
