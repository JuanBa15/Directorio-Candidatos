import test from "node:test";
import assert from "node:assert/strict";
import { createApp } from "../src/app.js";

test("directorio de candidatos", async (t) => {
  const server = createApp().listen(0);
  await new Promise<void>((resolve) => server.once("listening", resolve));
  const address = server.address();
  assert.ok(address && typeof address !== "string");
  const url = `http://127.0.0.1:${address.port}/candidates`;
  const post = (body: string) =>
    fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
    });
  try {
    await t.test("lista inicial", async () => {
      const response = await fetch(url);
      assert.equal(response.status, 200);
      assert.deepEqual(await response.json(), [
        { id: 1, name: "Ana" },
        { id: 2, name: "Luis" },
      ]);
    });
    await t.test("rechaza nombres inválidos", async () => {
      for (const body of [
        JSON.stringify({ name: "x' OR 1=1 --" }),
        JSON.stringify({ name: "Ana; DROP TABLE users" }),
        JSON.stringify({ name: "Ana123" }),
        "{}",
        '{"name":"  "}',
        '{"name":42}',
        JSON.stringify({ name: "a".repeat(51) }),
      ]) {
        assert.equal((await post(body)).status, 400);
      }
    });
    await t.test("rechaza JSON inválido", async () => {
      assert.equal((await post("{")).status, 400);
    });
    await t.test("rechaza solicitudes demasiado grandes", async () => {
      assert.equal(
        (await post(JSON.stringify({ name: "a".repeat(11000) }))).status,
        413,
      );
    });
    await t.test("agrega y lista el nombre normalizado", async () => {
      const response = await post('{"name":"  María  "}');
      assert.equal(response.status, 201);
      assert.deepEqual(await response.json(), { id: 3, name: "María" });
      const candidates = (await (await fetch(url)).json()) as {
        id: number;
        name: string;
      }[];
      assert.equal(candidates.length, 3);
      assert.deepEqual(candidates[2], { id: 3, name: "María" });
    });
  } finally {
    await new Promise<void>((resolve, reject) =>
      server.close((error) => (error ? reject(error) : resolve())),
    );
  }
});
