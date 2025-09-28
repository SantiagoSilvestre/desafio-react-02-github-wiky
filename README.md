# GitHub Wiki — Busca de Repositórios

Aplicação simples em React que permite buscar repositórios públicos no GitHub pelo formato `owner/repo`, listar os resultados adicionados localmente e removê-los.

## Funcionalidades

- Buscar um repositório pelo input no formato `owner/repo` (ex: `facebook/react`).
- Verificar formato e evitar requisições vazias.
- Evitar adição de repositórios duplicados na lista.
- Exibir nome, nome completo e link para o repositório no GitHub.
- Remover repositórios adicionados localmente.
- Estilo global aplicado via `styled-components`.

## Como funciona (técnico)

- A camada de requisição usa `axios` com `baseURL: https://api.github.com` (arquivo `src/services/api.js`).
- Ao clicar em "Remover" o item é removido do estado local (não há persistência).
- O componente de estilos globais (`src/styles.js`) exporta um componente criado por `createGlobalStyle` do `styled-components`; importe-o e renderize como `<GlobalStyle />` no root.

## Como executar

1. Instale dependências:

```powershell
npm install
```

2. Inicie o servidor de desenvolvimento:

```powershell
npm start
```

3. Abra http://localhost:3000 no navegador.

## Uso

- No campo de busca digite `owner/repo` (ex: `torvalds/linux`) e clique em Buscar.
- Se o repositório existir, ele será adicionado à lista abaixo do input.
- Clique em "Ver Repositório" para abrir no GitHub em uma nova aba.
- Clique em "Remover" para excluir o item da lista local.

## Erros e comportamentos conhecidos

- Requisições inválidas retornam 404 e são tratadas com um alert informando que o repositório não foi encontrado.
- A aplicação não faz persistência (ao recarregar a página a lista é perdida).
- Se você encontrar o erro `react-scripts` não reconhecido, rode `npm install` novamente (a versão foi ajustada no `package.json`).

## Arquivos importantes

- `src/pages/App.js` — lógica principal e estado da lista de repositórios.
- `src/components/ItemRepo` — visualização de cada repositório e botão de remoção.
- `src/components/Input` — input controlado para receber `owner/repo`.
- `src/services/api.js` — instância axios para chamadas ao GitHub.
- `src/styles.js` — estilos globais com `styled-components`.

## Melhorias sugeridas

- Persistir a lista no localStorage.
- Adicionar feedback visual (loading / toasts) ao invés de alert().
- Validar melhor o formato do owner/repo (regEx) e mostrar mensagens inline.
- Adicionar testes unitários para os componentes e para a função de busca.

## Licença

Projeto de estudo — sinta-se à vontade para copiar e adaptar.
