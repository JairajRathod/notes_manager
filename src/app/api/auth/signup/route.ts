import { apiResponse } from "@/helpers/apiResponse";
import { parseDataValidation } from "@/helpers/parseDataValidation";
import { connectDB } from "@/lib/db";
import {
  createUserService,
  isUserExistService,
} from "@/modules/user/user.service";
import { registerUserValidator } from "@/modules/user/user.validator";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    console.log("this is hitting");
    await connectDB();

    const body = await req.json();
    const { fullname, email, password, confirmPassword } = body;
    const parseData = {
      fullname,
      email,
      password,
      confirmPassword,
    };

    isUserExistService(email);

    parseDataValidation({ parser: registerUserValidator, data: parseData });

    const createdUserDetails = await createUserService({
      fullname,
      email,
      password,
    });

    return apiResponse({
      message: "User Created",
      data: createdUserDetails,
      status: 201,
    });
  } catch (error) {
    return NextResponse.json(
      { message: "Failed to fetch notes", error },
      { status: 500 },
    );
  }
}
