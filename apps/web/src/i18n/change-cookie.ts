"use server"

import { cookies } from "next/headers";
//Gestion du changement de langue en mettant à jour le cookie de locale 
export const handleChangeLocale = async (nextLocale: string) => {
  const cookieStore = await cookies();
  cookieStore.set("locale", nextLocale, { path: "/" });
};