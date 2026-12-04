// Textos da landing page, transcritos do Figma "LP — Atitude que Constrói | Nov 2026" (V1).
// Quando o texto muda entre desktop (≥ 1024px) e tablet/celular, há duas versões: `desktop` e `compact`.

export const anchors = {
  top: 'inicio',
  about: 'sobre-a-campanha',
  progress: 'nosso-progresso',
  contribute: 'como-contribuir',
  gallery: 'o-terreno',
  contact: 'receba-atualizacoes',
} as const

export const statusBar = {
  desktop: 'V1 ESTRUTURAL  •  28/10/2026  •  DADOS, FLUXO, FOTOS E FORMULÁRIO PENDENTES',
  compact: 'V1 ESTRUTURAL  •  dados, fluxo, fotos e formulário pendentes',
}

export const header = {
  logoAlt: 'Constrói — Atitude que Constrói',
  nav: [
    { label: 'Sobre a campanha', href: `#${anchors.about}` },
    { label: 'Nosso progresso', href: `#${anchors.progress}` },
    { label: 'Como contribuir', href: `#${anchors.contribute}` },
  ],
  cta: { desktop: 'Quero contribuir', tablet: 'Quero contribuir', mobile: 'Contribuir', href: `#${anchors.contribute}` },
}

export const hero = {
  eyebrow: 'ATITUDE QUE CONSTRÓI',
  title: 'Juntos pela expansão da promessa!',
  intro: [
    'Deus nos deu um sonho e ele acontecendo.',
    'Tivemos a vitória de 12 parcelas juntos pelo novo templo, mas a obra não parou!',
  ],
  cta: { label: 'Doe agora mesmo', href: `#${anchors.contribute}` },
}

export const purpose = {
  eyebrow: 'PROPÓSITO',
  title: 'Mais que um espaço maior.',
  body: 'A Terra da Promessa não representa apenas a construção de um espaço maior. É a realização do chamado para levar esperança a uma cidade que precisa ser alcançada.',
  cta: ['Seja a mão que abençoa e constrói o futuro da nossa igreja!', 'Doe agora mesmo.'],
}

export const progress = {
  eyebrow: 'PRESTAÇÃO DE CONTAS',
  title: 'Cada parte ajuda a levantar essa promessa.',
  pendingChip: 'DADOS FINANCEIROS PENDENTES',
  pendingNote: {
    desktop: 'Sem valores, percentuais ou estados inventados nesta versão.',
    compact: 'Sem valores, percentuais ou estados inventados nesta versão.',
  },
  stats: {
    total: 'TOTAL ARRECADADO',
    payments: 'PAGAMENTOS',
    update: 'ATUALIZAÇÃO',
    pendingValue: 'PENDENTE',
    pendingUpdate: 'SEMANAL — A VALIDAR',
  },
  carouselPlaceholder: (n: number) => `FOTO DA OBRA ${String(n).padStart(2, '0')}`,
}

export const contribute = {
  eyebrow: 'COMO CONTRIBUIR',
  title: 'Escolha a forma de contribuição.',
  body: {
    desktop: 'PIX, cartão e boleto estão confirmados. O fluxo, os links e o PIX recorrente continuam pendentes de validação.',
    compact: 'PIX, cartão e boleto estão confirmados. Fluxo, links e PIX recorrente aguardam validação.',
  },
  cardEyebrow: 'FORMA DE CONTRIBUIR',
}

export const gallery = {
  eyebrow: 'O TERRENO',
  title: 'Um lugar para a promessa continuar.',
  pendingChip: 'SELEÇÃO DE FOTOS PENDENTE',
  placeholder: (n: number) => [`FOTO ${String(n).padStart(2, '0')}`, 'ASSET PENDENTE'],
}

export const contact = {
  eyebrow: 'CONTINUE PERTO',
  title: 'Receba atualizações da campanha.',
  body: {
    desktop: 'O formulário será usado para ações de marketing. Campos, consentimento e integração serão definidos pelo Inbound.',
    compact: 'Campos, consentimento e integração do formulário serão definidos pelo Inbound.',
  },
  pendingChip: 'CAMPOS E LGPD PENDENTES',
  submit: 'Enviar interesse',
  submitting: 'Enviando…',
  success: {
    title: 'Interesse recebido!',
    body: 'Obrigado por caminhar com a gente. Você vai receber as próximas atualizações da campanha.',
    again: 'Enviar outro cadastro',
  },
  // Campos provisórios até o Inbound definir a versão final (ver docs).
  fields: {
    name: { label: 'NOME', placeholder: 'Seu nome completo' },
    email: { label: 'E-MAIL', placeholder: 'voce@email.com' },
    phone: { label: 'WHATSAPP (OPCIONAL)', placeholder: '(00) 00000-0000' },
  },
}

// Rodapé com os dados do site institucional (igrejaatitude.com.br), conferidos em 04/12/2026.
const site = 'https://igrejaatitude.com.br'
export const footer = {
  church: 'Igreja Batista Atitude — Barra da Tijuca',
  address: ['Rua Sylvio da Rocha Pollis, 751', 'Barra da Tijuca, Rio de Janeiro - RJ', 'CEP 22793-395'],
  phone: { label: 'Tel: (21) 2430-2750', href: 'tel:+552124302750' },
  whatsapp: { label: 'WhatsApp: (21) 99678-8184', href: 'https://wa.me/5521996788184' },
  columns: [
    {
      title: 'Igreja',
      links: [
        { label: 'Conheça-nos', href: `${site}/sobre-nos/` },
        { label: 'Células', href: 'https://app.jotivachurch.com.br/forms/626e85b6-eaff-48c5-967c-8ccf7fbbdfc3' },
        { label: 'Contribuição', href: `${site}/contribuicao/` },
        { label: 'Agenda', href: `${site}/agenda/` },
      ],
    },
    {
      title: 'Links úteis',
      links: [
        { label: 'Pedidos de oração', href: `${site}/contato/` },
        { label: 'Conteúdos', href: `${site}/blog/` },
      ],
    },
    {
      title: 'Informações',
      links: [
        { label: 'Fale conosco', href: `${site}/contato/` },
        { label: 'Trabalhe conosco', href: `${site}/contato/` },
        { label: 'Onde estamos', href: `${site}/onde-estamos/` },
      ],
    },
  ],
  social: {
    title: 'Redes sociais',
    links: [
      { label: 'Instagram', href: 'https://www.instagram.com/ibatitude' },
      { label: 'YouTube', href: 'https://www.youtube.com/channel/UC75azx7rPcImmpNvIguyDRA' },
      { label: 'Facebook', href: 'https://www.facebook.com/Ibatitude/' },
      { label: 'Flickr', href: 'https://www.flickr.com/photos/152329057@N06/albums' },
      { label: 'X (Twitter)', href: 'https://twitter.com/ibatitude' },
    ],
  },
  copyright: (year: number) => `© ${year} Igreja Batista Atitude. Todos os direitos reservados.`,
}
