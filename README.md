# Urban Class — Moda Casual

MVP demonstrativo de uma loja virtual fictícia de moda feminina e masculina. Aplicação estática em HTML, CSS e JavaScript modular; não requer backend nem dependências de runtime.

## Executar localmente

Requer Node.js 18 ou superior para os testes. Para abrir a loja, sirva a pasta por HTTP (módulos ES não funcionam de forma confiável ao abrir `index.html` diretamente):

```powershell
python -m http.server 8000
```

Visite `http://localhost:8000` para a loja e `http://localhost:8000/admin.html` para o painel demonstrativo.

## Funcionalidades

- Catálogo inicial com 16 produtos, busca, categorias, público, ordenação e destaques.
- Favoritos, seleção de tamanho e cor, estoque, detalhes de produto e estrutura preparada para uma experiência 360° futura.
- Sacola persistida no `localStorage`, com alteração de quantidades, remoção, totalização e pedido organizado pelo WhatsApp.
- Painel sem autenticação de produção: indicadores, cadastro/edição/exclusão, estoque, envio local de imagem, categorias, descontos e número de WhatsApp.
- Layout responsivo, acessibilidade básica, suporte à preferência por movimento reduzido e ícones Lucide.

## Armazenamento e dados

Os dados e produtos são fictícios. Catálogo, carrinho, favoritos, categorias, promoções e configurações são armazenados apenas no navegador atual. Limpar os dados do navegador remove as alterações administrativas. Imagens carregadas pelo painel são salvas como data URLs e limitadas a 2 MB cada; o armazenamento do navegador também impõe um limite total.

O número de WhatsApp inicial é um número demonstrativo; configure o número correto em **Painel demonstrativo → Configurações** antes de testar a finalização. O botão abre uma conversa do WhatsApp com o resumo, mas não processa pagamento nem cria pedido no servidor.

O catálogo inicial usa as imagens enviadas como referência para o banner e duas camisetas. As demais fotografias e fontes são carregadas de Unsplash e Google Fonts; Lucide é carregado pelo CDN. Para publicação offline ou maior controle de disponibilidade, hospede esses recursos localmente.

## Testes

```powershell
npm test
```

## Publicação na Vercel

Importe a pasta como projeto estático na Vercel. Não há etapa de build nem variáveis de ambiente necessárias. O painel está em `/admin.html`. Para uma loja real, substitua o armazenamento local por uma API segura (por exemplo, Node.js) e PostgreSQL/Neon, implemente autenticação e validação no servidor e retire do painel o acesso sem autenticação.
