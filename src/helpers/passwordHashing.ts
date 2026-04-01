import bcrypt from "bcrypt";

export async function passwordHashing(password: string) {
  const hashedPassword = await bcrypt.hash(password, 10);
  return hashedPassword;
}
