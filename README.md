# Einstein Joias - E-commerce

Este é o código fonte oficial do e-commerce **Einstein Joias**. O site foi desenvolvido utilizando tecnologias web modernas para proporcionar uma experiência de compra sofisticada e segura.

## 🚀 Tecnologias Utilizadas

- **Frontend:** HTML5, CSS3 (Responsivo), JavaScript (ES6+)
- **Backend:** PHP 8+
- **Banco de Dados:** MySQL / MariaDB

## 📁 Estrutura do Projeto

- `/css`: Arquivos de estilização visual.
- `/js`: Lógica de interatividade e gerenciamento de carrinho (localStorage).
- `/php`: Scripts de backend e configuração de banco de dados.
- `/db`: Scripts SQL para criação da estrutura do banco de dados.
- `/images`: Ativos visuais e fotos dos produtos.

## 🛠️ Instalação e Configuração

### 1. Servidor Local
Para rodar o site corretamente, utilize um servidor local como **XAMPP**, **WampServer** ou **MAMP**.
- Coloque a pasta do projeto dentro do diretório `htdocs` (XAMPP) ou `www` (WampServer).

### 2. Banco de Dados
- Acesse o `phpMyAdmin` (geralmente em `http://localhost/phpmyadmin`).
- Crie um novo banco de dados chamado `einstein_joias`.
- Importe o arquivo `/db/criar_tabelas.sql` para criar a estrutura necessária.

### 3. Configuração de Conexão
- Se necessário, ajuste as credenciais de acesso ao banco de dados no arquivo `/php/config.php`.

## 💎 Funcionalidades

- Catálogo de produtos com filtros.
- Carrinho de compras dinâmico com persistência local.
- Formulário de contato validado.
- Estrutura pronta para expansão de autenticação e pedidos.

---
**Einstein Joias** - Elegância e Brilho em Cada Detalhe.
