# ✈️ N&V TOUR 

Bem-vindo ao repositório oficial da **N&V TOUR**. Este projeto é uma plataforma de consultoria de viagens personalizada, focada em criar memórias eternas através de intercâmbios, roteiros exclusivos e assessoria de documentação.

---

## 🚀 Guia de Instalação para Iniciantes

Siga o passo a passo abaixo para configurar seu ambiente e rodar o site localmente no seu computador.

### 1. Instalação do Visual Studio Code (Editor de Código)
O VS Code é onde você visualizará e poderá editar os arquivos do projeto.
1. Acesse o site oficial: [code.visualstudio.com](https://code.visualstudio.com/)
2. Baixe a versão correspondente ao seu sistema (Windows, Mac ou Linux).
3. Instale seguindo as instruções do assistente.

### 2. Instalação do Node.js (Ambiente de Execução)
O Node.js permite que o Angular funcione no seu computador.
1. Acesse [nodejs.org](https://nodejs.org/)
2. Escolha a versão **LTS** (Long Term Support), que é a mais estável.
3. Após a instalação, abra o seu terminal (ou Prompt de Comando) e digite:
```bash
node -v
npm -v
```
Se aparecerem os números das versões, a instalação foi um sucesso!

### 3. Instalação do Angular CLI
Com o Node instalado, precisamos instalar a ferramenta de linha de comando do Angular.

No terminal, digite o comando abaixo e aperte Enter:
```bash
npm install -g @angular/cli
```


## 🛠️ Como rodar o projeto
Agora que as ferramentas estão prontas, vamos colocar o site no ar:

Baixe o projeto: Faça o download do código ou clone este repositório.

Abra a pasta no VS Code: Vá em Arquivo > Abrir Pasta e selecione a pasta do projeto nv-tour.

Instale as dependências: Abra o terminal dentro do VS Code (Atalho: Ctrl + ' ou Terminal > Novo Terminal) e digite:

```bash
npm install
```


Isso baixará todos os pacotes necessários para o projeto funcionar.

Inicie o servidor: No mesmo terminal, digite:

```bash
ng serve
```
Acesse o site: Após o carregamento, o terminal dirá que o servidor está pronto. Abra seu navegador e digite:
http://localhost:4200

## 📁 Estrutura do Projeto
Para facilitar a sua navegação, o projeto está organizado assim:

src/app/core/components: Componentes globais (Header, Footer, Banner).

src/app/pages: As páginas principais (Home, Sobre, Serviços, Parcerias, Blog).

public/images: Onde estão armazenadas as fotos de alta resolução dos destinos.

👤 Desenvolvedor
Este projeto foi desenvolvido por Jônatas, unindo tecnologia moderna (Angular 18 + Signals) com a essência emocional da N&V TOUR.

© 2024 N&V TOUR - Todos os direitos reservados.


---

### Dica para o seu Repositório
Como você está no Ubuntu, antes de subir esse arquivo, certifique-se de que ele está na raiz do projeto (ao lado do `package.json`). Se você for usar o GitHub, esse arquivo será a "cara" do seu projeto para quem o visitar.

**Gostaria que eu te ajudasse a criar um arquivo `.gitignore` para garantir que as pastas pesadas (como a `node_modules`) não sejam enviadas por engano para o seu repositório?** Seria um ótimo fechamento técnico!