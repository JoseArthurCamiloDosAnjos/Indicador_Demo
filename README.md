# Indicador

Site institucional para uma plataforma fictícia de indicação de empresas locais. O Indicador ajuda o visitante a encontrar comércios e serviços próximos à sua região, organizados por distância, categoria e reputação.

> **Aviso: este é um projeto de demonstração.**
> Todo o conteúdo — nome das empresas, endereços, avaliações, números de indicações e planos — é fictício e serve apenas para ilustrar o layout e o funcionamento da interface. Nenhuma busca real de localização é feita e nenhum dado é enviado a um servidor. Antes de publicar o site, substitua os textos, imagens e dados de exemplo por informações reais.

## Estrutura de arquivos

```
indicador/
├── index.html   → estrutura e conteúdo da página
├── style.css    → toda a estilização visual
├── script.js    → interações (menu mobile, filtro de categorias, busca)
└── README.md    → este arquivo
```

Os três arquivos devem permanecer na mesma pasta, pois o `index.html` referencia `style.css` e `script.js` por caminho relativo.

## Como visualizar

Não é necessário instalar nada. Basta abrir o arquivo `index.html` diretamente no navegador (duplo clique ou "Abrir com..."), ou, se preferir, servir a pasta com um servidor local simples, por exemplo:

```
python3 -m http.server 8000
```

e acessar `http://localhost:8000` no navegador.

## O que a página contém

- **Cabeçalho** com navegação para as seções e atalhos de busca e cadastro de empresa.
- **Seção principal (hero)** com um formulário de busca por localização e categoria, e um painel visual de "radar" mostrando empresas de exemplo posicionadas por distância.
- **Como funciona**: os três passos do processo, do envio da localização até a escolha da empresa.
- **Categorias**: grade de tipos de negócio (alimentação, saúde, serviços, casa e reforma, automotivo, comércio local), clicáveis para filtrar a lista abaixo.
- **Empresas próximas**: lista de exemplo com nome, categoria, distância, nota, endereço e horário de funcionamento. O filtro por categoria e o botão de busca já funcionam no navegador, sem depender de um servidor.
- **Para empresas**: seção de captação de anunciantes, com planos de exemplo (gratuito e pago).
- **Rodapé** com links institucionais.

## Funcionalidades já implementadas em JavaScript

- Filtro da lista de empresas por categoria, tanto pelos cartões de categoria quanto pelo seletor do formulário de busca.
- Menu de navegação responsivo para telas pequenas.
- Revelação suave dos elementos ao rolar a página.

Como é uma demonstração de front-end, esses recursos operam apenas sobre os dados de exemplo já presentes no HTML — não há busca geográfica real, banco de dados ou envio de formulário para um servidor.

## Próximos passos sugeridos para uso real

1. Substituir os textos, endereços e avaliações fictícios por dados reais.
2. Conectar o formulário de busca a uma API de geolocalização e a uma base de dados de empresas.
3. Implementar o cadastro de empresas (seção "Para empresas") em um back-end real.
4. Revisar direitos de uso de qualquer fonte, ícone ou imagem adicional antes da publicação.
