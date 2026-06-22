# 👻 Phantom Bypass - Gestão de Produtos

Este guia explica como adicionar, editar ou remover produtos da nova plataforma, usando a arquitetura escalável e modular que construímos.

## 📁 Estrutura de Arquivos

Todos os dados de produtos vivem dentro de: `src/data/products/`

- `types.ts`: Define o formato de um produto (quais propriedades ele tem).
- `index.ts`: Arquivo principal de onde o site inteiro puxa a lista.
- `[nome-do-produto].ts`: Cada cheat tem um arquivo único (Ex: `phantom-external-advanced.ts`).

## 🛠️ Como editar preços e status

1. Vá até o arquivo do produto que você quer editar, por exemplo `src/data/products/phantom-external-advanced.ts`.
2. Para mudar o status, edite a linha: `status: 'UNDETECTED'`.
   *(Status possíveis: 'ONLINE', 'UNDETECTED', 'UPDATING', 'MAINTENANCE', 'LIMITED', 'COMING SOON')*
3. Para mudar o preço, vá na seção `plans` e altere a propriedade `price`.

Exemplo:
```typescript
plans: [
  { id: 'adv-week', name: 'Semanal', price: 'R$ 80,00' },
  { id: 'adv-month', name: 'Mensal', price: 'R$ 200,00' }
]
```

## ➕ Como adicionar um NOVO produto

1. Crie um novo arquivo na pasta `src/data/products/` (exemplo: `novo-cheat.ts`).
2. Copie a estrutura de um produto existente e altere as informações (nome, slug, etc).
3. Importante: Para ele aparecer no site, você DEVE ir no arquivo `src/data/products/index.ts` e:
   - Importá-lo no topo do arquivo.
   - Adicioná-lo na lista `allProducts`.
   - Adicioná-lo no `export` do final.

## 👑 Definindo o Destaque (Produto Principal)

O site sempre dará **destaque visual** ao produto principal (ele ficará gigante na tela com animações exclusivas).
Para escolher qual é o produto chefe, basta ir no arquivo do produto e alterar:
`isFlagship: true`

*Nota: Tente manter apenas UM produto como `isFlagship: true` por vez, ou a grade vai ficar com vários produtos gigantes, atrapalhando a leitura.*
