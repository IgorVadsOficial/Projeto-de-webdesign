# Projeto Final de Web Design - ShopTech

![Status](https://img.shields.io/badge/status-em%20desenvolvimento-yellow)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=000)
![Licença](https://img.shields.io/badge/licença-MIT-blue)

**ShopTech** é uma loja virtual estática desenvolvida com HTML, CSS e JavaScript. O projeto apresenta um catálogo de produtos de tecnologia, páginas por categoria, detalhes de produtos, carrinho, pagamento, login, cadastro e contato.

## Contexto acadêmico

Este é o projeto final da disciplina **Web Design** do **Instituto Federal do Rio Grande do Norte (IFRN) – Campus Pau dos Ferros**, desenvolvido no curso de **Análise e Desenvolvimento de Sistemas (ADS)**.

A proposta é reunir em um único site os conteúdos estudados na disciplina, aplicando HTML, CSS e JavaScript em uma loja virtual fictícia. O desenvolvimento contempla estrutura semântica e navegação entre páginas, listas, imagens, tabelas de especificações, formulários, identidade visual com variáveis CSS, técnicas de layout, responsividade e interações com JavaScript.

> Este é um projeto acadêmico/front-end demonstrativo. Os formulários não enviam dados a um servidor e não há banco de dados ou integração real de pagamento.

## Demonstração

O projeto pode ser publicado no GitHub Pages:

https://igorvadsoficial.github.io/Projeto-de-webdesign/

## Funcionalidades

- Catálogo dividido nas categorias Informática, Eletrodomésticos, Smartphones e TV e Vídeo
- Página principal com produtos em destaque
- Páginas individuais com descrição e especificações dos produtos
- Fluxos de carrinho e pagamento para cada produto
- Menu responsivo para dispositivos móveis
- Login, cadastro e contato com validação no navegador
- Validação de CEP, e-mail, senha, confirmação de senha e campos obrigatórios
- Feedback visual para campos válidos e inválidos
- Layout responsivo e suporte à preferência de movimento reduzido

## Tecnologias

- **HTML5** para a estrutura das páginas
- **CSS3** para o layout, responsividade e feedback visual
- **JavaScript** para o menu móvel e a validação dos formulários
- **Google Fonts** para a tipografia Nunito

## Estrutura do projeto

```text
.
├── index.html              # Página inicial
├── informatica.html        # Categoria Informática
├── eletrodomesticos.html   # Categoria Eletrodomésticos
├── smartphones.html        # Categoria Smartphones
├── tv.html                 # Categoria TV e Vídeo
├── login.html              # Login
├── register.html           # Cadastro
├── contato.html            # Contato
├── carrinho.html           # Carrinho vazio
├── pagamento.html          # Página de pagamento
├── css/
│   ├── style.css
│   ├── login.css
│   └── pagamento.css
├── js/
│   └── script.js
├── produtos/               # Páginas individuais dos produtos
├── carrinhos/              # Páginas de carrinho dos produtos
├── pagamentos/             # Páginas de pagamento dos produtos
└── medias/                 # Imagens e ícones
```

## Como executar

Não é necessário instalar dependências ou configurar um framework.

### Opção 1: abrir diretamente

Abra o arquivo `index.html` no navegador.

### Opção 2: executar com servidor local

Na pasta do projeto, utilize um servidor HTTP:

```bash
python3 -m http.server 5500
```

Depois, acesse:

```text
http://localhost:5500
```

## Navegação

Páginas disponíveis a partir da página inicial:

- [Página inicial](index.html)
- [Informática](informatica.html)
- [Eletrodomésticos](eletrodomesticos.html)
- [Smartphones](smartphones.html)
- [TV e Vídeo](tv.html)
- [Login](login.html)
- [Cadastro](register.html)
- [Contato](contato.html)
- [Carrinho](carrinho.html)

## Limitações conhecidas

- Não existe autenticação real de usuários
- Os dados dos formulários não são persistidos
- O carrinho não utiliza banco de dados ou armazenamento local
- Os preços e produtos são ilustrativos
- O fluxo de pagamento não processa transações

## Licença

Este projeto está licenciado sob a licença MIT. Consulte o arquivo [LICENSE](LICENSE) para mais informações.

## Criadores

Desenvolvido por [**Igor Vinicius**](https://github.com/IgorVadsOficial) e [**Guilherme Bernardo**](https://github.com/Guilherme-Souza-DTC).

