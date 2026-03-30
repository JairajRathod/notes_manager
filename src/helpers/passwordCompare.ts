import bcrypt from "bcrypt";

export async function passwordCompare(
  plainPassword: string,
  hashedPassword: string,
): Promise<boolean> {
  const compareResult = bcrypt.compare(plainPassword, hashedPassword);
  return compareResult;
}
