// All the copy on the site lives here. `en` is the source of truth for the
// shape; `pt` must match it key for key (TypeScript checks that).

export const REPO = 'https://github.com/CreadorLanda/yo';
export const STORE = {
  play: 'https://play.google.com/store/apps/details?id=app.yo.messenger',
  ios: 'https://apps.apple.com/app/id6844068263',
};

const en = {
  meta: {
    title: 'ZwoSocial — the freedom of a mod, without the stranger’s APK',
    description:
      'The messenger with ghost mode, anti-delete, chat lock, lives and nineteen themes built in. End-to-end encrypted, open source, no tracking. Free on Android and iPhone.',
  },
  nav: {
    links: [
      { href: '#features', label: 'Features' },
      { href: '#privacy', label: 'Privacy' },
      { href: '#lives', label: 'Lives' },
      { href: '#included', label: 'Everything included' },
      { href: '#faq', label: 'FAQ' },
    ],
    cta: 'Download',
    langLabel: 'PT',
    langHref: '/pt/',
  },
  stores: {
    play: { small: 'GET IT ON', big: 'Google Play' },
    ios: { small: 'Download on the', big: 'App Store' },
  },
  app: {
    message: 'Message',
    e2ee: 'Messages and calls are end-to-end encrypted.',
    tabs: ['Chats', 'Stories', 'Discover', 'Activity'],
    chats: [
      { name: 'Ana', text: 'the ticks say delivered…', time: '9:41', unread: 2, c: 'pink' },
      { name: 'Family plans', text: 'Locked chat', time: '9:30', unread: 0, c: 'lilac', locked: true },
      { name: 'Weekend crew', text: 'Kiko: pizza or sushi?', time: '9:12', unread: 5, c: 'sky' },
      { name: 'Marta', text: 'Voice message · 0:42', time: '8:55', unread: 0, c: 'mint' },
      { name: 'Design Club', text: 'New post: this week’s picks', time: 'Yesterday', unread: 0, c: 'butter' },
      { name: 'Leo', text: 'nudge!', time: 'Yesterday', unread: 0, c: 'lilac' },
    ],
    privacy: {
      title: 'Privacy',
      section: 'Mod features',
      rows: [
        { icon: 'eye-off', t: 'Ghost mode', d: '1:58 remaining', on: true },
        { icon: 'time', t: 'Freeze last seen', d: 'Frozen at 21:14', on: true },
        { icon: 'trash-bin', t: 'Anti-delete', d: 'Keep deleted messages', on: true },
        { icon: 'checkmark-done', t: 'Read receipts', d: 'Off while ghost mode is on', on: false },
        { icon: 'finger-print', t: 'App lock', d: 'Code and fingerprint', on: true },
      ],
    },
    showcase: ['Ghost mode', 'Anti-delete', 'Chat lock', 'Nudges', 'Themes'],
  },
  hero: {
    badge: 'Free on Android and iPhone',
    trust: [
      { icon: 'lock-closed', t: 'End-to-end encrypted' },
      { icon: 'eye-off', t: 'Zero tracking' },
      { icon: 'logo-github', t: 'Open source' },
    ],
    title: ['The freedom of a mod,', 'without the stranger’s APK.'],
    sub: 'Ghost mode, anti-delete, chat lock, lives and nineteen themes. Everything people used to sideload a sketchy APK for, now in an official messenger — end-to-end encrypted, with code anyone can read.',
    phone: {
      contact: 'Ana',
      status: 'Ghost mode · 1:58 remaining',
      bubbles: [
        { me: false, text: 'did you see my message??', time: '9:38' },
        { me: true, text: 'what message', time: '9:40' },
        { me: false, text: 'the ticks say delivered…', time: '9:41' },
      ],
    },
    notes: [
      { icon: 'eye-off', title: 'Ghost mode on', body: 'Your reads stay “delivered” for the next 2 hours.', time: 'now' },
      { icon: 'radio', title: 'Design Club is live', body: 'Marta and 3 guests · 1.2k watching', time: 'now' },
      { icon: 'trash', title: 'Message kept', body: 'Ana deleted a message. You still have it.', time: '2m' },
      { icon: 'lock-closed', title: 'Chat locked', body: '“Family plans” now needs your code.', time: '5m' },
      { icon: 'color-palette', title: 'Theme applied: Butterfly', body: 'Welcome back to 2005.', time: '9m' },
    ],
  },
  story: {
    kicker: 'Why ZwoSocial',
    title: ['Remember when your messenger', 'let you do things?'],
    cardA: {
      lead: 'Freeze your last seen. Read without the blue ticks.',
      body: 'Keep what the sender deleted. Lock a single conversation. Change how the whole thing looked. Millions installed a modded APK from a forum to get it.',
    },
    cardB: {
      lead: 'Nudges that shook the whole window.',
      body: 'Winks. Custom emoticons. A sound that fired when one particular person typed your name. Messaging used to be fun — and then it just stopped.',
    },
  },
  deal: {
    title: ['And you paid for it.', 'Every single time.'],
    rows: [
      ['Allow installs from unknown sources?', 'Plus_v17.85_mirror3.apk', 'Closed source', 'Your account is temporarily banned', 'Update from a forum link', 'Unofficial app detected'],
      ['Bundled adware', 'Nobody can read the code', 'Fine until the update wasn’t', 'Hand it every message you’ll ever send', 'Install anyway', 'Spyware in v9.2'],
      ['Re-verify your number', 'Lost all your chats', 'Trust me, it’s safe', 'Mirror link expired', 'Requires SMS access', 'Backup could not be restored'],
    ],
    after: ['The features were never the problem.', 'The deal was.'],
  },
  features: {
    kicker: 'Mod features',
    title: ['The mod features,', 'made official.'],
    sub: 'No forum, no mirror link, no ban wave. ZwoSocial is its own messenger with its own accounts, so these are features, not hacks — and the code behind each one is public.',
    tiles: [
      { icon: 'eye-off', title: 'Ghost mode', body: 'Your reads stay “delivered” and typing never shows. Two hours at a time, enforced by the server rather than by asking the app nicely.' },
      { icon: 'trash-bin', title: 'Anti-delete', body: 'When someone deletes a message for everyone, you can still read it. What was sent stays sent.' },
      { icon: 'lock-closed', title: 'Chat & app lock', body: 'Lock one conversation or the whole app with a code or your fingerprint. Your biometrics never leave the phone.' },
      { icon: 'hand-left', title: 'Nudges & winks', body: 'Shake a friend’s screen like it’s 2005. Winks and sounds included.' },
    ],
  },
  showcase: {
    title: ['Looks familiar.', 'Does what the others won’t.'],
    sub: 'Chats, stories and calls sit where you’d expect them. Open Privacy and the rest is waiting: ghost mode, frozen last seen, anti-delete, app lock.',
  },
  how: {
    title: ['How your messages', 'stay yours'],
    steps: [
      {
        title: ['Sealed on', 'your phone'],
        body: ['Before a message leaves, it’s encrypted with X25519 keys that are made on your device and never leave it.', 'No setup, no toggle. It’s just how sending works.'],
      },
      {
        title: ['Stored as', 'noise'],
        body: ['The server only relays and stores ciphertext. It can’t read it, and neither can we.', 'Anyone who stole the database would get exactly this screen.'],
      },
      {
        title: ['Opened only', 'by them'],
        body: ['Even push notifications arrive empty. The recipient’s phone decrypts and builds the notification itself.', 'What you see on the lock screen never existed in plain text anywhere else.'],
      },
    ],
    screens: {
      typing: 'See you at 8?',
      before: 'pizza tonight?',
      encrypting: 'Encrypted on this device',
      server: 'What the server sees',
      lockFrom: 'Ana',
      decrypted: 'Decrypted on this phone',
      now: 'now',
    },
  },
  lives: {
    eyebrow: 'Lives',
    title: ['Go live.', 'Four ways.'],
    sub: 'Start from your stories, a chat, a group or a channel. Choose the kind of live and who gets to watch — the room is yours.',
    host: 'Marta',
    viewers: '1,2k',
    badge: 'LIVE',
    say: 'Say something…',
    comments: [
      { n: 'Kiko', t: 'the lighting is so good', c: 'sky' },
      { n: 'Ana', t: 'hiii from Lisbon', c: 'pink' },
      { n: 'Leo', t: 'can I come up?', c: 'mint' },
    ],
    modes: [
      { icon: 'person', name: 'Solo', body: 'You on screen, with up to three guests sharing it.' },
      { icon: 'people', name: 'Guests', body: 'You on screen, with a column of seats beside you for up to eight guests, each with their own camera and hearts.' },
      { icon: 'mic', name: 'Voice room', body: 'Audio only, with round seats for up to eleven speakers. Light on data, and it keeps going with your screen off.' },
      { icon: 'phone-portrait', name: 'Screen', body: 'Share a game or an app from your phone, with your camera in a small window on top. On Android.' },
    ],
    seat: 'Ask to join',
    sharing: 'Sharing screen · Stop',
    presenter: 'Presenter',
    tools: [
      { icon: 'people-circle', t: 'Joint live', d: 'Start it from a chat and you both host.' },
      { icon: 'eye', t: 'Pick who watches', d: 'The group, your contacts, chosen people, or anyone.' },
      { icon: 'hand-left', t: 'Stage requests', d: 'Viewers raise a hand; you bring them up.' },
      { icon: 'shield-checkmark', t: 'Moderators', d: 'Ban, delete comments, turn comments off.' },
      { icon: 'stats-chart', t: 'Stats', d: 'Peak, unique viewers, hearts and comments.' },
    ],
    note: 'Lives are encrypted between your phone and our server, which relays them to viewers. Unlike chats and calls they aren’t end-to-end encrypted, and the live screen tells you so.',
  },
  more: {
    kicker: 'Every day',
    title: ['The everyday stuff,', 'done properly.'],
    sub: 'Stories, location, a game for quiet chats, and one place for everything that isn’t a message.',
    items: [
      {
        key: 'stories',
        title: 'Stories, your way',
        body: 'Add music from your phone, draw, blur a face or a number plate, ask a question or run a poll. Then choose who sees it, down to a close friends list.',
        chips: ['Music', 'Draw', 'Blur', 'Poll'],
        poll: { q: 'Beach or mountains?', a: 'Beach', b: 'Mountains' },
        song: 'Summer tape · 0:15',
        cf: 'Close friends',
      },
      {
        key: 'location',
        title: 'Live location',
        body: 'Send where you are once, or share it live for 15 minutes, an hour or until you stop. It’s end-to-end encrypted, so the server never sees a coordinate.',
        label: 'Live location',
        until: 'Until 15:00',
        stop: 'Stop',
        chips: ['E2EE', '15 min', '1 h'],
        msgs: ['on your way?', 'I can see you'],
      },
      {
        key: 'game',
        title: 'Two truths and a lie',
        body: 'Three lines, one lie, and everyone votes. The lie is sealed the moment it’s written and checked on every phone at the end, so nobody can swap it mid-round.',
        lines: ['I have been to Japan', 'I can’t swim', 'I met a famous chef'],
        vote: 'Vote the lie',
        round: 'Round 2 of 5',
        seal: 'SHA-256 · sealed',
        chips: ['Chats', 'Groups', 'Calls'],
      },
      {
        key: 'activity',
        title: 'An Activity tab',
        chips: ['Replies', 'Mentions', 'Channels'],
        body: 'Replies, mentions, and new posts and lives from the channels you follow. Everything that isn’t a chat message, in one tab.',
        rows: [
          { icon: 'radio', t: 'Design Club is live', d: 'Weekly picks · now', c: 'pink' },
          { icon: 'at', t: 'Kiko mentioned you', d: 'in Weekend crew · 4m', c: 'sky' },
          { icon: 'chatbubbles', t: 'Ana replied', d: 'to your story · 12m', c: 'lilac' },
          { icon: 'megaphone', t: 'New post', d: 'ZwoSocial News · 1h', c: 'mint' },
        ],
      },
    ],
  },
  privacy: {
    kicker: 'Privacy',
    title: ['No tracking.', 'That’s a rule, not a mood.'],
    items: [
      { icon: 'lock-closed-outline', label: ['End-to-end', 'encrypted'] },
      { icon: 'eye-off-outline', label: ['No analytics, no', 'telemetry, ever'] },
      { icon: 'trash-outline', label: ['Deletion that', 'actually deletes'] },
    ],
    band: 'Chats, Groups, Channels, Stories, Calls, Lives, Voice rooms, Live location, Polls, Stickers, Voice notes, Bots, Games, Themes, ',
    rule: 'Any contribution that adds analytics, telemetry or tracking is turned down, and the contributing guide says so before anyone writes a line of code.',
  },
  included: {
    kicker: 'Everything included',
    title: ['All of it.', 'Already in the app.'],
    sub: 'Every feature that used to need a modified APK, plus everything a modern messenger should have. On Android and iPhone.',
    privacy: {
      title: 'Privacy & control',
      items: [
        { t: 'Ghost mode', d: 'No read receipts, no typing, no recording indicator.' },
        { t: 'Freeze last seen', d: 'Stay on the time you choose.' },
        { t: 'Anti-delete', d: 'Messages deleted for everyone stay readable for you.' },
        { t: 'Chat lock & app lock', d: 'One code, plus fingerprint or Face ID.' },
        { t: 'View once & disappearing', d: 'Photos, videos and chats that clean up after themselves.' },
      ],
    },
    fun: {
      title: 'Fun & customisation',
      items: [
        { t: 'Nudges & winks', d: 'MSN-style, sounds included.' },
        { t: 'Nineteen themes', d: 'Fork any of them, plus alternate app icons.' },
        { t: 'Stickers', d: 'Your own packs, and .wastickers import.' },
        { t: 'Two truths and a lie', d: 'In chats, groups, channels and calls.' },
        { t: 'Lives & voice rooms', d: 'Solo, with guests, or sharing your screen.' },
      ],
    },
    more: [
      { t: 'Bots & SDK', d: 'TypeScript and Go, with official bots.' },
      { t: 'Channels', d: 'Publish, with comments and mentions.' },
      { t: 'Polls & scheduling', d: 'Decide together, send later.' },
      { t: 'Live location', d: 'End-to-end encrypted, for as long as you choose.' },
      { t: 'Activity tab', d: 'Replies, mentions and new posts in one place.' },
    ],
    numbers: [
      { n: '19', t: 'themes to start from', c: 'white', tag: 'fork any' },
      { n: '0', t: 'trackers, analytics or telemetry', c: 'lilac', tag: 'a rule' },
      { n: '2h', t: 'of ghost mode at a time', c: 'sky', tag: 'server-enforced' },
      { n: '8', t: 'guests on stage in a live', c: 'pink', tag: 'plus you' },
    ],
    showMore: 'Show more',
    showLess: 'Show less',
  },
  cta: {
    title: ['Say anything.', 'Keep it yours.'],
    sub: 'Free on Android and iPhone. No ads, no tracking.',
  },
  faq: {
    kicker: 'Questions',
    title: 'Frequently asked questions',
    items: [
      { q: 'Is ZwoSocial free?', a: 'Yes, completely. No subscription, no ads. The code is open source under AGPL-3.0, and a commercial licence is available for companies that need different terms.' },
      { q: 'Where can I download it?', a: 'On Google Play for Android and the App Store for iPhone. Install it, confirm your phone number with the code we text you, and you’re in.' },
      { q: 'Are lives end-to-end encrypted?', a: 'No. Chats, calls and live location are. Lives go encrypted to our server, which has to relay them to everyone watching, and the live screen says so before you start.' },
      { q: 'Will my account get banned, like with mods?', a: 'No. ZwoSocial isn’t a modified copy of another app. It’s its own messenger, with its own accounts — every feature here is official.' },
      { q: 'Can ZwoSocial read my messages?', a: 'No. Messages and calls are end-to-end encrypted on your device, and the server only ever stores ciphertext it can’t read.' },
      { q: 'Is there any tracking?', a: 'None — no analytics, no telemetry, no third-party trackers, in the app or on this site. It’s a rule written into how the project accepts code.' },
      { q: 'Can I contribute?', a: 'Yes. The full source is on GitHub, and the contributing guide explains how to get started.' },
    ],
  },
  footer: {
    tagline: 'The freedom of a mod, without the stranger’s APK.',
    cols: [
      { title: 'Product', links: [{ label: 'Features', href: '#features' }, { label: 'Privacy', href: '#privacy' }, { label: 'Lives', href: '#lives' }, { label: 'Everything included', href: '#included' }, { label: 'FAQ', href: '#faq' }] },
      { title: 'Open source', links: [{ label: 'GitHub', href: REPO }, { label: 'Contributing', href: `${REPO}/blob/main/CONTRIBUTING.md` }, { label: 'Security', href: `${REPO}/blob/main/SECURITY.md` }, { label: 'Licence', href: `${REPO}/blob/main/LICENSING.md` }] },
    ],
    legal: 'AGPL-3.0 and commercial licences.',
    noTracking: 'This site has no analytics either.',
  },
};

export type Content = typeof en;

const pt: Content = {
  meta: {
    title: 'ZwoSocial — a liberdade de um mod, sem o APK de um estranho',
    description:
      'O mensageiro com modo ghost, anti-apagar, bloqueio de conversas, lives e dezanove temas incluídos. Cifrado de ponta a ponta, código aberto, sem rastreio. Grátis no Android e no iPhone.',
  },
  nav: {
    links: [
      { href: '#features', label: 'Funcionalidades' },
      { href: '#privacy', label: 'Privacidade' },
      { href: '#lives', label: 'Lives' },
      { href: '#included', label: 'Tudo incluído' },
      { href: '#faq', label: 'FAQ' },
    ],
    cta: 'Descarregar',
    langLabel: 'EN',
    langHref: '/',
  },
  stores: {
    play: { small: 'DISPONÍVEL NO', big: 'Google Play' },
    ios: { small: 'Descarregar na', big: 'App Store' },
  },
  app: {
    message: 'Mensagem',
    e2ee: 'Mensagens e chamadas cifradas de ponta a ponta.',
    tabs: ['Chats', 'Stories', 'Descobrir', 'Atividade'],
    chats: [
      { name: 'Ana', text: 'os vistos dizem entregue…', time: '9:41', unread: 2, c: 'pink' },
      { name: 'Planos da família', text: 'Conversa bloqueada', time: '9:30', unread: 0, c: 'lilac', locked: true },
      { name: 'Malta do fim de semana', text: 'Kiko: pizza ou sushi?', time: '9:12', unread: 5, c: 'sky' },
      { name: 'Marta', text: 'Mensagem de voz · 0:42', time: '8:55', unread: 0, c: 'mint' },
      { name: 'Clube de Design', text: 'Novo post: as escolhas da semana', time: 'Ontem', unread: 0, c: 'butter' },
      { name: 'Leo', text: 'toque!', time: 'Ontem', unread: 0, c: 'lilac' },
    ],
    privacy: {
      title: 'Privacidade',
      section: 'Funções de mod',
      rows: [
        { icon: 'eye-off', t: 'Modo ghost', d: 'Faltam 1:58', on: true },
        { icon: 'time', t: 'Congelar visto por último', d: 'Congelado às 21:14', on: true },
        { icon: 'trash-bin', t: 'Anti-apagar', d: 'Guardar mensagens apagadas', on: true },
        { icon: 'checkmark-done', t: 'Confirmações de leitura', d: 'Desligadas com o modo ghost', on: false },
        { icon: 'finger-print', t: 'Bloqueio da app', d: 'Código e impressão digital', on: true },
      ],
    },
    showcase: ['Modo ghost', 'Anti-apagar', 'Bloqueio', 'Toques', 'Temas'],
  },
  hero: {
    badge: 'Grátis no Android e no iPhone',
    trust: [
      { icon: 'lock-closed', t: 'Cifrado de ponta a ponta' },
      { icon: 'eye-off', t: 'Zero rastreio' },
      { icon: 'logo-github', t: 'Código aberto' },
    ],
    title: ['A liberdade de um mod,', 'sem o APK de um estranho.'],
    sub: 'Modo ghost, anti-apagar, bloqueio de conversas, lives e dezanove temas. Tudo aquilo para que se instalava um APK duvidoso, agora num mensageiro oficial — cifrado de ponta a ponta e com código que qualquer pessoa pode ler.',
    phone: {
      contact: 'Ana',
      status: 'Modo ghost · faltam 1:58',
      bubbles: [
        { me: false, text: 'viste a minha mensagem??', time: '9:38' },
        { me: true, text: 'que mensagem', time: '9:40' },
        { me: false, text: 'os vistos dizem entregue…', time: '9:41' },
      ],
    },
    notes: [
      { icon: 'eye-off', title: 'Modo ghost ativo', body: 'As tuas leituras ficam como “entregue” nas próximas 2 horas.', time: 'agora' },
      { icon: 'radio', title: 'Clube de Design em direto', body: 'A Marta e 3 convidados · 1,2 mil a ver', time: 'agora' },
      { icon: 'trash', title: 'Mensagem guardada', body: 'A Ana apagou uma mensagem. Tu continuas a tê-la.', time: '2m' },
      { icon: 'lock-closed', title: 'Conversa bloqueada', body: '“Planos da família” agora pede o teu código.', time: '5m' },
      { icon: 'color-palette', title: 'Tema aplicado: Butterfly', body: 'Bem-vindo de volta a 2005.', time: '9m' },
    ],
  },
  story: {
    kicker: 'Porquê o ZwoSocial',
    title: ['Lembras-te de quando o teu', 'mensageiro te deixava fazer coisas?'],
    cardA: {
      lead: 'Congelar o visto por último. Ler sem os vistos azuis.',
      body: 'Guardar o que o outro apagou. Bloquear uma única conversa. Mudar o aspeto de tudo. Milhões instalaram um APK modificado de um fórum para ter isso.',
    },
    cardB: {
      lead: 'Toques que faziam tremer a janela inteira.',
      body: 'Winks. Emoticons personalizados. Um som que tocava quando aquela pessoa escrevia o teu nome. Conversar era divertido — até que deixou de ser.',
    },
  },
  deal: {
    title: ['E pagaste por isso.', 'Sempre.'],
    rows: [
      ['Permitir instalação de fontes desconhecidas?', 'Plus_v17.85_mirror3.apk', 'Código fechado', 'A tua conta foi banida temporariamente', 'Atualização por link de fórum', 'App não oficial detetada'],
      ['Adware incluído', 'Ninguém consegue ler o código', 'Estava bem até à atualização', 'Entrega-lhe todas as mensagens que vais enviar', 'Instalar mesmo assim', 'Spyware na v9.2'],
      ['Verifica o teu número outra vez', 'Perdeste todas as conversas', 'Confia, é seguro', 'Link do mirror expirado', 'Pede acesso a SMS', 'Não foi possível restaurar a cópia'],
    ],
    after: ['As funcionalidades nunca foram o problema.', 'O preço é que era.'],
  },
  features: {
    kicker: 'Funções de mod',
    title: ['As funções dos mods,', 'agora oficiais.'],
    sub: 'Sem fórum, sem link de mirror, sem vagas de banimentos. O ZwoSocial é um mensageiro próprio, com contas próprias: isto são funcionalidades, não truques — e o código de cada uma é público.',
    tiles: [
      { icon: 'eye-off', title: 'Modo ghost', body: 'As tuas leituras ficam como “entregue” e o “a escrever…” nunca aparece. Duas horas de cada vez, garantidas pelo servidor e não por pedir com jeitinho à app.' },
      { icon: 'trash-bin', title: 'Anti-apagar', body: 'Quando alguém apaga uma mensagem para todos, tu continuas a conseguir lê-la. O que foi enviado, fica enviado.' },
      { icon: 'lock-closed', title: 'Bloqueio de conversa e app', body: 'Bloqueia uma conversa ou a app inteira com um código ou a impressão digital. A biometria nunca sai do telemóvel.' },
      { icon: 'hand-left', title: 'Toques e winks', body: 'Faz tremer o ecrã de um amigo como em 2005. Com winks e sons.' },
    ],
  },
  showcase: {
    title: ['Parece familiar.', 'Faz o que os outros não fazem.'],
    sub: 'Conversas, stories e chamadas estão onde esperas. Abre a Privacidade e o resto está lá: modo ghost, visto congelado, anti-apagar, bloqueio da app.',
  },
  how: {
    title: ['Como as tuas mensagens', 'ficam tuas'],
    steps: [
      {
        title: ['Selada no', 'teu telemóvel'],
        body: ['Antes de sair, cada mensagem é cifrada com chaves X25519 criadas no teu dispositivo, que nunca saem de lá.', 'Sem configurar nada. É simplesmente assim que enviar funciona.'],
      },
      {
        title: ['Guardada como', 'ruído'],
        body: ['O servidor só transmite e guarda texto cifrado. Não o consegue ler, e nós também não.', 'Quem roubasse a base de dados ficava exatamente com este ecrã.'],
      },
      {
        title: ['Aberta só', 'por quem recebe'],
        body: ['Até as notificações push chegam vazias. O telemóvel de quem recebe decifra e monta a notificação.', 'O que vês no ecrã bloqueado nunca existiu em texto legível em mais lado nenhum.'],
      },
    ],
    screens: {
      typing: 'Vemo-nos às 8?',
      before: 'pizza hoje?',
      encrypting: 'Cifrada neste dispositivo',
      server: 'O que o servidor vê',
      lockFrom: 'Ana',
      decrypted: 'Decifrada neste telemóvel',
      now: 'agora',
    },
  },
  lives: {
    eyebrow: 'Lives',
    title: ['Entra em direto.', 'De quatro maneiras.'],
    sub: 'Começa nos teus stories, num chat, num grupo ou num canal. Escolhe o tipo de live e quem pode ver — a sala é tua.',
    host: 'Marta',
    viewers: '1,2 mil',
    badge: 'AO VIVO',
    say: 'Diz alguma coisa…',
    comments: [
      { n: 'Kiko', t: 'que luz tão boa', c: 'sky' },
      { n: 'Ana', t: 'olá de Lisboa', c: 'pink' },
      { n: 'Leo', t: 'posso subir ao palco?', c: 'mint' },
    ],
    modes: [
      { icon: 'person', name: 'Sozinho', body: 'Tu no ecrã, com até três convidados a partilhá-lo.' },
      { icon: 'people', name: 'Convidados', body: 'Tu no ecrã, com uma coluna de lugares ao lado para até oito convidados, cada um com a sua câmara e os seus corações.' },
      { icon: 'mic', name: 'Sala de voz', body: 'Só áudio, com lugares redondos para até onze pessoas a falar. Gasta poucos dados e continua com o ecrã desligado.' },
      { icon: 'phone-portrait', name: 'Ecrã', body: 'Partilha um jogo ou uma app do telemóvel, com a tua câmara por cima numa janela pequena. No Android.' },
    ],
    seat: 'Pedir lugar',
    sharing: 'A partilhar o ecrã · Parar',
    presenter: 'Apresentador',
    tools: [
      { icon: 'people-circle', t: 'Live conjunta', d: 'Começa num chat e apresentam os dois.' },
      { icon: 'eye', t: 'Escolhe quem vê', d: 'O grupo, os contactos, pessoas escolhidas, ou todos.' },
      { icon: 'hand-left', t: 'Pedidos de palco', d: 'Quem vê levanta a mão; tu trazes ao palco.' },
      { icon: 'shield-checkmark', t: 'Moderadores', d: 'Banir, apagar e desligar comentários.' },
      { icon: 'stats-chart', t: 'Estatísticas', d: 'Pico, espectadores únicos, corações e comentários.' },
    ],
    note: 'As lives vão cifradas entre o teu telemóvel e o nosso servidor, que as entrega a quem vê. Ao contrário das conversas e chamadas, não são cifradas de ponta a ponta, e o ecrã da live avisa-te disso.',
  },
  more: {
    kicker: 'Dia a dia',
    title: ['O dia a dia,', 'bem feito.'],
    sub: 'Stories, localização, um jogo para quando a conversa morre, e um sítio para tudo o que não é mensagem.',
    items: [
      {
        key: 'stories',
        title: 'Stories à tua maneira',
        body: 'Junta música do teu telemóvel, desenha, desfoca uma cara ou uma matrícula, faz uma pergunta ou uma sondagem. Depois escolhe quem vê, até à lista de amigos chegados.',
        chips: ['Música', 'Desenhar', 'Desfocar', 'Sondagem'],
        poll: { q: 'Praia ou serra?', a: 'Praia', b: 'Serra' },
        song: 'Cassete de verão · 0:15',
        cf: 'Amigos chegados',
      },
      {
        key: 'location',
        title: 'Localização em direto',
        body: 'Envia onde estás uma vez, ou partilha em direto durante 15 minutos, uma hora ou até parares. É cifrada de ponta a ponta: o servidor nunca vê uma coordenada.',
        label: 'Localização em direto',
        until: 'Até às 15:00',
        stop: 'Parar',
        chips: ['E2EE', '15 min', '1 h'],
        msgs: ['a caminho?', 'já te vejo'],
      },
      {
        key: 'game',
        title: 'Verdade ou mentira',
        body: 'Três frases, uma mentira, e todos votam. A mentira fica selada no momento em que é escrita e é verificada em todos os telemóveis no fim, por isso ninguém a troca a meio.',
        lines: ['Já estive no Japão', 'Não sei nadar', 'Conheci um chef famoso'],
        vote: 'Vota na mentira',
        round: 'Ronda 2 de 5',
        seal: 'SHA-256 · selada',
        chips: ['Chats', 'Grupos', 'Chamadas'],
      },
      {
        key: 'activity',
        title: 'Um separador Atividade',
        chips: ['Respostas', 'Menções', 'Canais'],
        body: 'Respostas, menções, e posts e lives novos dos canais que segues. Tudo o que não é mensagem de conversa, num só separador.',
        rows: [
          { icon: 'radio', t: 'Clube de Design em direto', d: 'Escolhas da semana · agora', c: 'pink' },
          { icon: 'at', t: 'O Kiko mencionou-te', d: 'em Malta do fim de semana · 4m', c: 'sky' },
          { icon: 'chatbubbles', t: 'A Ana respondeu', d: 'ao teu story · 12m', c: 'lilac' },
          { icon: 'megaphone', t: 'Post novo', d: 'ZwoSocial Notícias · 1h', c: 'mint' },
        ],
      },
    ],
  },
  privacy: {
    kicker: 'Privacidade',
    title: ['Sem rastreio.', 'É uma regra, não uma promessa.'],
    items: [
      { icon: 'lock-closed-outline', label: ['Cifrado de', 'ponta a ponta'] },
      { icon: 'eye-off-outline', label: ['Sem analytics nem', 'telemetria, nunca'] },
      { icon: 'trash-outline', label: ['Apagar a conta', 'apaga mesmo'] },
    ],
    band: 'Conversas, Grupos, Canais, Stories, Chamadas, Lives, Salas de voz, Localização em direto, Sondagens, Stickers, Notas de voz, Bots, Jogos, Temas, ',
    rule: 'Qualquer contribuição que traga analytics, telemetria ou rastreio é recusada, e o guia de contribuição avisa antes de alguém escrever uma linha de código.',
  },
  included: {
    kicker: 'Tudo incluído',
    title: ['Tudo isto.', 'Já na app.'],
    sub: 'Todas as funções que antes pediam um APK modificado, mais tudo o que um mensageiro moderno deve ter. No Android e no iPhone.',
    privacy: {
      title: 'Privacidade e controlo',
      items: [
        { t: 'Modo ghost', d: 'Sem vistos, sem “a escrever…”, sem indicador de gravação.' },
        { t: 'Congelar visto por último', d: 'Fica na hora que tu escolheres.' },
        { t: 'Anti-apagar', d: 'Mensagens apagadas para todos continuam legíveis para ti.' },
        { t: 'Bloqueio de conversa e app', d: 'Um código, mais impressão digital ou Face ID.' },
        { t: 'Ver uma vez e temporárias', d: 'Fotos, vídeos e conversas que se limpam sozinhos.' },
      ],
    },
    fun: {
      title: 'Diversão e personalização',
      items: [
        { t: 'Toques e winks', d: 'Ao estilo MSN, com sons.' },
        { t: 'Dezanove temas', d: 'Faz fork de qualquer um, mais ícones alternativos.' },
        { t: 'Stickers', d: 'Os teus próprios pacotes, e importação .wastickers.' },
        { t: 'Verdade ou mentira', d: 'Nos chats, grupos, canais e chamadas.' },
        { t: 'Lives e salas de voz', d: 'Sozinho, com convidados, ou a partilhar o ecrã.' },
      ],
    },
    more: [
      { t: 'Bots e SDK', d: 'TypeScript e Go, com bots oficiais.' },
      { t: 'Canais', d: 'Publica, com comentários e menções.' },
      { t: 'Sondagens e agendamento', d: 'Decidam juntos, envia mais tarde.' },
      { t: 'Localização em direto', d: 'Cifrada de ponta a ponta, pelo tempo que escolheres.' },
      { t: 'Separador Atividade', d: 'Respostas, menções e posts novos num só sítio.' },
    ],
    numbers: [
      { n: '19', t: 'temas para começar', c: 'white', tag: 'faz fork' },
      { n: '0', t: 'rastreadores, analytics ou telemetria', c: 'lilac', tag: 'é regra' },
      { n: '2h', t: 'de modo ghost de cada vez', c: 'sky', tag: 'no servidor' },
      { n: '8', t: 'convidados em palco numa live', c: 'pink', tag: 'mais tu' },
    ],
    showMore: 'Ver mais',
    showLess: 'Ver menos',
  },
  cta: {
    title: ['Diz tudo.', 'Fica entre vocês.'],
    sub: 'Grátis no Android e no iPhone. Sem anúncios, sem rastreio.',
  },
  faq: {
    kicker: 'Dúvidas',
    title: 'Perguntas frequentes',
    items: [
      { q: 'O ZwoSocial é gratuito?', a: 'Sim, totalmente. Sem subscrição, sem anúncios. O código é aberto sob AGPL-3.0, e há uma licença comercial para empresas que precisem de outros termos.' },
      { q: 'Onde o posso descarregar?', a: 'No Google Play para Android e na App Store para iPhone. Instala, confirma o teu número com o código que te enviamos por SMS, e já está.' },
      { q: 'As lives são cifradas de ponta a ponta?', a: 'Não. As conversas, as chamadas e a localização em direto são. As lives vão cifradas até ao nosso servidor, que as tem de entregar a todos os que estão a ver, e o ecrã da live avisa antes de começares.' },
      { q: 'A minha conta pode ser banida, como acontecia com os mods?', a: 'Não. O ZwoSocial não é uma cópia modificada de outra app. É um mensageiro próprio, com contas próprias, e todas as funcionalidades são oficiais.' },
      { q: 'O ZwoSocial consegue ler as minhas mensagens?', a: 'Não. Mensagens e chamadas são cifradas de ponta a ponta no teu dispositivo, e o servidor só guarda texto cifrado que não consegue ler.' },
      { q: 'Há algum rastreio?', a: 'Nenhum — sem analytics, sem telemetria, sem rastreadores de terceiros, na app ou neste site. É uma regra escrita na forma como o projeto aceita código.' },
      { q: 'Posso contribuir?', a: 'Sim. O código está todo no GitHub, e o guia de contribuição explica como começar.' },
    ],
  },
  footer: {
    tagline: 'A liberdade de um mod, sem o APK de um estranho.',
    cols: [
      { title: 'Produto', links: [{ label: 'Funcionalidades', href: '#features' }, { label: 'Privacidade', href: '#privacy' }, { label: 'Lives', href: '#lives' }, { label: 'Tudo incluído', href: '#included' }, { label: 'FAQ', href: '#faq' }] },
      { title: 'Código aberto', links: [{ label: 'GitHub', href: REPO }, { label: 'Contribuir', href: `${REPO}/blob/main/CONTRIBUTING.md` }, { label: 'Segurança', href: `${REPO}/blob/main/SECURITY.md` }, { label: 'Licença', href: `${REPO}/blob/main/LICENSING.md` }] },
    ],
    legal: 'Licenças AGPL-3.0 e comercial.',
    noTracking: 'Este site também não tem analytics.',
  },
};

export const content = { en, pt } as const;
export type Lang = keyof typeof content;
