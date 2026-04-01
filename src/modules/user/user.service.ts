// CRUD operation for notes

import { NextResponse } from "next/server";
import { UserModel } from "./user.model";

interface CreateUserInterface {
  fullname: string;
  email: string;
  password: string;
}

export async function createUserService({
  fullname,
  email,
  password,
}: CreateUserInterface) {
  const userDetails = await UserModel.create({
    fullname,
    email,
    password,
  });

  if (!userDetails) {
    return NextResponse.json(
      {
        message: "User not created",
      },
      { status: 400 },
    );
  }

  return userDetails;
}

export async function readUserService(userId: string) {}
export async function updateUserService() {}
export async function deleteUserService(userId: string) {}

export async function isUserExistService(email: string) {
  const isUserExist = await UserModel.findOne({ email });

  if (isUserExist) {
    return NextResponse.json(
      {
        message: "User already exist",
      },
      { status: 400 },
    );
  }
}
