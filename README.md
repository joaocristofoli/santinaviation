# Santin Aviation - Website Premium ✈️

Site institucional premium da Santin Aviation com efeitos interativos avançados, landing pages personalizadas para os sócios e painel administrativo.

## 🚀 Tecnologias

- **React 18** + **TypeScript**
- **Vite** (Build tool ultra-rápido)
- **React Router** (Navegação)
- **Framer Motion** (Animações premium)
- **Three.js** + **@react-three/fiber** (Efeitos 3D WebGL)
- **Lucide React** (Ícones modernos)
- **Firebase** (Backend - Firestore + Storage + Auth)

## 📁 Estrutura do Projeto

```
santinaviation/
├── public/
│   ├── logos/                 # Logos das empresas
│   │   ├── santin-aviation.png
│   │   ├── santin-aeroparts.jpg
│   │   ├── aerovida-gold.png
│   │   └── aerovida-black.png
│   └── images/
│       └── thiago/            # Fotos do Cmte. Thiago
│           ├── thiago-1.jpg (principal)
│           ├── thiago-2.jpg
│           ├── thiago-3.jpg
│           ├── thiago-4.jpg
│           └── thiago-5.jpg
├── src/
│   ├── components/            # Componentes reutilizáveis
│   │   ├── MagneticButton.tsx      # Botão com efeito magnético
│   │   ├── ParticlesBackground.tsx # Partículas 3D douradas
│   │   ├── ParallaxSection.tsx     # Seções com parallax
│   │   ├── MorphingBlob.tsx        # Blob orgânico animado
│   │   └── Navbar.tsx              # Navegação responsiva
│   ├── pages/                 # Páginas principais
│   │   ├── Home.tsx                # Landing page principal
│   │   ├── ThiagoPage.tsx          # Página do Thiago (/thiago)
│   │   ├── AndressaPage.tsx        # Página da Andressa (/andressa)
│   │   └── AdminPanel.tsx          # Painel admin (/admin)
│   ├── App.tsx                # App principal com rotas
│   ├── main.tsx               # Entry point
│   └── index.css              # Design system completo
├── package.json
├── vite.config.ts
└── tsconfig.json
```

## 🎨 Design System

### Paleta de Cores

- **Primária (Dourado)**: `#C9A961` / `#D4AF37` / `#FFD700`
- **Secundária (Preto)**: `#0A0A0A` / `#1A1A1A` / `#2A2A2A`
- **Acentos**: Gradientes dourados e efeitos glow

### Typography

- **Headings**: Outfit (Google Fonts)
- **Body**: Inter (Google Fonts)

### Efeitos Implementados

✅ **Magnetic Cursor Interactions** - Cursor com atração magnética  
✅ **Magnetic Buttons** - Botões que "puxam" o mouse  
✅ **Parallax Multi-Layer** - Profundidade com scroll  
✅ **Scroll-Triggered Animations** - Animações ao entrar no viewport  
✅ **WebGL 3D Background** - Partículas douradas com Three.js  
✅ **Morphing Blobs** - Formas orgânicas animadas  
✅ **Glassmorphism** - Efeitos de vidro translúcido  
✅ **Premium Shadows & Glows** - Sombras e brilhos dourados

## 🌐 Páginas e Rotas

### `/` - Home (Landing Page Principal)
- **Hero** com partículas 3D e morphing blob
- **Sobre** a Santin Aviation
- **Showcase** de aeronaves (Hawker 400, Learjet, Citation, Phenom)
- **Serviços** oferecidos
- **Ecossistema** Santin (Aviation + Aeroparts + Aerovida)
- **Team** (links para /thiago e /andressa)
- **Contato** com informações

### `/thiago` - Cmte. Thiago Santin
- Hero com galeria de fotos profissionais
- Perfil completo (Piloto, Consultor, Influenciador, Empreendedor)
- Especialidades técnicas (Hawker 400, King Air, Light Jets, Aviônicos)
- Domínio técnico (Custos de motor, Manutenção, Mercado)
- Principais realizações
- CTAs para contato e YouTube

### `/andressa` - Andressa Santin
- Hero com avatar premium
- Gestão estratégica e operacional
- Áreas de atuação
- Visão do ecossistema integrado
- Valores e princípios
- CTAs para contato

### `/admin` - Painel Administrativo
- **Login**: Senha: `santin2024`
- **Editor de Tema**: Customizar cores primárias e secundárias
- **Preview**: Visualizar mudanças em tempo real
- **Persistência**: Configurações salvas no localStorage

## 🛠️ Como Rodar Localmente

### Pré-requisitos
- Node.js 18+ instalado
- npm ou yarn

### Instalação

```bash
# Já está instalado, mas se precisar reinstalar:
cd /Users/joaocris/santinaviation
npm install
```

### Desenvolvimento

```bash
npm run dev
# Abre automaticamente em http://localhost:5173
```

### Build de Produção

```bash
npm run build
# Gera pasta dist/ otimizada

npm run preview
# Testa o build localmente
```

## 🔥 Configuração do Firebase (Próximo Passo)

Para salvar as configurações na nuvem, você precisará configurar o Firebase:

### Passo 1: Criar Projeto Firebase

1. Acesse: https://console.firebase.google.com/
2. Clique em **"Adicionar projeto"**
3. Nome do projeto: `santin-aviation`
4. Desabilite Google Analytics (opcional)
5. Clique em **"Criar projeto"**

### Passo 2: Configurar o App Web

1. No painel do projeto, clique no ícone **Web** (`</>`)
2. Nome do app: `Santin Aviation Website`
3. Copie as configurações (objeto `firebaseConfig`)

### Passo 3: Habilitar Serviços

**Firestore Database**:
- Menu lateral → **Firestore Database** → **Criar banco de dados**
- Modo: **Produção**
- Local: `us-central1` (ou o mais próximo)

**Storage**:
- Menu lateral → **Storage** → **Começar**
- Modo: **Produção**

**Authentication** (opcional, para admin mais robusto):
- Menu lateral → **Authentication** → **Começar**
- Habilitar: **E-mail/senha**

### Passo 4: Adicionar Config ao Projeto

Crie o arquivo `src/firebase/config.ts`:

```typescript
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "SUA_API_KEY_AQUI",
  authDomain: "seu-projeto.firebaseapp.com",
  projectId: "seu-projeto-id",
  storageBucket: "seu-projeto.appspot.com",
  messagingSenderId: "123456789",
  appId: "sua-app-id"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const storage = getStorage(app);
export const auth = getAuth(app);
```

### Passo 5: Regras de Segurança (Firestore)

No console Firebase → **Firestore Database** → **Regras**:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Apenas admins autenticados podem escrever
    match /settings/{document} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

## 📱 Responsividade

✅ **Mobile-first** - Design otimizado para mobile  
✅ **Breakpoints** configurados (768px, 1024px, 1440px)  
✅ **Menu Hamburger** para mobile  
✅ **Touch-friendly** - Interações adaptadas para toque  
✅ **Images optimizadas** - Carregamento responsivo

## 🎯 SEO e Performance

✅ **Meta tags** otimizadas (title, description, keywords)  
✅ **Open Graph** tags para redes sociais  
✅ **Semantic HTML** estruturado  
✅ **Code splitting** automático (Vite)  
✅ **Lazy loading** de componentes pesados  
✅ **Google Fonts** com preconnect  

## 🔐 Acesso ao Admin

**URL**: `http://localhost:5173/admin` (ou seu domínio + `/admin`)  
**Senha**: `santin2024`

Após login, você pode:
- Alterar cores primária e secundária
- Ver preview em tempo real
- Salvar configurações (localStorage)

## 📦 Deploy

### Opções Recomendadas

**Vercel** (Recomendado - Grátis):
```bash
npm i -g vercel
vercel login
vercel
# Siga as instruções
```

**Netlify** (Alternativa):
```bash
npm run build
# Arraste a pasta dist/ para netlify.com/drop
```

**Firebase Hosting**:
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
npm run build
firebase deploy
```

## 📧 Contato e Suporte

- **Email**: contato@santinaviation.com.br
- **Desenvolvedor**: Sistema desenvolvido com tecnologias premium

## 📄 Licença

© 2024 Santin Aviation. Todos os direitos reservados.

---

**Desenvolvido com ❤️ e tecnologias de ponta para a Santin Aviation.**
