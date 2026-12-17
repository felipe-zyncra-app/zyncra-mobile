import { validarCorreo, validarCorreoCliente, correoClienteObligatorio } from "@/lib/contacto";

describe("validarCorreoCliente", () => {
  test("acepta buzones reales que el alta de negocios rechaza", () => {
    expect(validarCorreoCliente("Ana@Mail.com")).toEqual({ ok: true, valor: "ana@mail.com" });
    expect(validarCorreo("ana@mail.com").ok).toBe(false);
  });
  test("exige la misma forma", () => {
    expect(validarCorreoCliente("ana@").ok).toBe(false);
    expect(validarCorreoCliente("a@b.123").ok).toBe(false);
    expect(validarCorreoCliente("").ok).toBe(false);
  });
});

describe("correo con ñ o tildes", () => {
  test("se acepta con un dominio propio", () => {
    expect(validarCorreoCliente("muñoz@empresa.com.co")).toEqual({ ok: true, valor: "muñoz@empresa.com.co" });
    expect(validarCorreoCliente("info@peñaflor.com").ok).toBe(true);
  });

  test("Gmail, Hotmail, Outlook, Yahoo e iCloud no la permiten: se dice y se sugiere", () => {
    const r = validarCorreoCliente("Muñoz@Gmail.com");
    expect(r.ok).toBe(false);
    expect(r.sugerencia).toBe("munoz@gmail.com");
    expect(r.error).toMatch(/^Gmail no permite la ñ/);
    expect(validarCorreoCliente("josé.núñez@outlook.es").sugerencia).toBe("jose.nunez@outlook.es");
    expect(validarCorreoCliente("peña@hotmail.com").sugerencia).toBe("pena@hotmail.com");
    expect(validarCorreoCliente("peña@yahoo.es").ok).toBe(false);
    expect(validarCorreoCliente("peña@icloud.com").ok).toBe(false);
  });

  test("también al registrar un negocio", () => {
    expect(validarCorreo("dueño@gmail.com").sugerencia).toBe("dueno@gmail.com");
  });
});

describe("correoClienteObligatorio", () => {
  test("por defecto se pide", () => {
    expect(correoClienteObligatorio(null)).toBe(true);
    expect(correoClienteObligatorio({})).toBe(true);
  });
  test("con prótesis capilares es opcional", () => {
    expect(correoClienteObligatorio({ protesis_enabled: true })).toBe(false);
  });
  test("el valor explícito manda en ambos sentidos", () => {
    expect(correoClienteObligatorio({ protesis_enabled: true, client_email_required: true })).toBe(true);
    expect(correoClienteObligatorio({ client_email_required: false })).toBe(false);
  });
});
