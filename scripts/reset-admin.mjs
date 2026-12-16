
import { createClient } from "@supabase/supabase-js";
import readline from "node:readline/promises";
import { stdin, stdout } from "node:process";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  }
);

const rl = readline.createInterface({ input: stdin, output: stdout });

try {
  const userId = await rl.question("UID del administrador: ");
  const password = await rl.question("Nueva contraseña: ");

  if (password.length < 8) {
    throw new Error("Usa al menos 8 caracteres.");
  }

  const { error } = await supabase.auth.admin.updateUserById(
    userId.trim(),
    { password }
  );

  if (error) throw error;

  console.log("Contraseña actualizada correctamente.");
} catch (error) {
  console.error("ERROR COMPLETO:");
  console.error(error);
} finally {
  rl.close();
}
