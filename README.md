# ZwoSocial — site

Site oficial do ZwoSocial, em Astro. Inglês em `/`, português em `/pt/`.

```bash
bun install
bun run dev      # http://localhost:4321
bun run build    # gera dist/ (site estático)
```

- **Texto:** todo em `src/i18n/content.ts` (`en` e `pt`, com as mesmas chaves).
  Links das lojas em `STORE`, no topo do mesmo ficheiro.
- **Secções:** `src/components/*.astro`, montadas em `Landing.astro`.
- **Ecrãs do app:** `src/components/screens/` reproduz os ecrãs em HTML. Para usar
  capturas reais, põe-nas em `public/screens/` com estes nomes (png, webp ou jpg,
  em retrato 9:19.5) e faz build — substituem a versão HTML automaticamente:
  - `home` — lista de conversas (hero do CTA e leque)
  - `chat` — conversa aberta (hero e leque)
  - `privacy` — definições de privacidade (leque)
- **Tema:** o "ZwoSocial Liquid" do app. O fundo animado é o mesmo shader
  (`liquid-backdrop.tsx`) portado para WebGL em `src/scripts/liquid.ts`: qualquer
  `<canvas data-liquid="dark|light">` o desenha, e `data-mix`, `data-glow`,
  `data-scale` afinam cada um. Um só contexto WebGL serve todos, e só os visíveis
  são desenhados. Vidro: classes `.glassy` (escuro) e `.glass` (claro).
- **Ícones:** Ionicons, o mesmo conjunto do app (`<Icon name="lock-closed" />`).
- **Animações:** `src/scripts/motion.ts` (GSAP + ScrollTrigger + Lenis). Com
  `prefers-reduced-motion` ligado não há pins nem scrub, e tudo fica visível.
- Sem analytics e sem fontes externas: as fontes são servidas pelo próprio site.
# ZwoSocial-website
