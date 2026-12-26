// T59816 (CEO 26/12/2026): a tela do Pix diz quem recebe (Edge Global, empresa da FRC no Brasil) e explica o alerta do banco. Rodar: node --test tests/
import { test } from "node:test"; import assert from "node:assert/strict"; import { readFileSync } from "node:fs";
const h = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const bloco = h.split('<div id="bloco-pix"')[1].split("<!-- Redirecionando")[0];
test("o bloco do Pix tem o aviso de quem recebe e do alerta do banco", () => {
  assert.ok(bloco.includes('id="pix-recebedor"'));
  assert.ok(bloco.includes("EDGE GLOBAL SERVIÇOS"));
  assert.ok(bloco.includes("possível golpe"));
  assert.ok(bloco.includes("js-trocar-sim") && bloco.includes("js-trocar-nao"));
});
test("a nota da escolha não promete mais o nome Florida Rental Car no Pix", () => {
  assert.ok(!h.includes("O Pix é gerado em nome da Florida Rental Car"));
  assert.ok(h.includes("o recebedor do Pix aparece como EDGE GLOBAL SERVIÇOS"));
});
test("o texto do botão de trocar acompanha o botão", () => {
  assert.ok(h.includes('tsim[u].classList.toggle("esconde", !varios)'));
  assert.ok(h.includes('tnao[w].classList.toggle("esconde", !!varios)'));
});
test("a tela não diz mais que o link vence (link que não morre, T58861)", () => {
  assert.ok(!h.includes("Este link de pagamento vale até"));
  assert.ok(h.includes("Valor combinado garantido enquanto houver carro desta categoria"));
});
