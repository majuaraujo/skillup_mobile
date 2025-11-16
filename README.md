# SkillUpPlus 2030+

---

Maria Julia Araujo Rodrigues - RM 553384

---

**Disciplina:** Mobile Development  
**Instituição:** FIAP  
**Integrante:** Maria Julia Araujo Rodrigues – RM553384

---

## Objetivo do Projeto

O **SkillUpPlus 2030+** é um aplicativo mobile desenvolvido em **React Native com Expo**, voltado à **requalificação digital** e ao **futuro do trabalho**.  
A aplicação foi criada como parte da **Global Solution FIAP 2025**, integrando conceitos de empregabilidade, tecnologia e aprendizado contínuo.

A proposta é apoiar profissionais em sua jornada de capacitação, oferecendo uma interface simples e intuitiva para explorar trilhas de aprendizado, gerenciar metas e acompanhar o desenvolvimento profissional.

---

## Tecnologias Utilizadas

- **React Native (Expo)**
- **TypeScript**
- **React Navigation**
  - `@react-navigation/native`
  - `@react-navigation/native-stack`
  - `@react-navigation/bottom-tabs`
- **Expo Go** (para testes e execução em dispositivos reais)
- **@react-native-picker/picker**
- **@expo/vector-icons**
- **StyleSheet (estilização nativa)**

---

## Funcionalidades Principais

### Tela de Login

- Campos de **e-mail** e **senha** com validação simples.
- Redirecionamento automático para o ambiente principal após login.
- Design minimalista e responsivo, compatível com Android e iOS.

### Tela Inicial (Início)

- Apresenta **trilhas recomendadas** para o usuário.
- Cards exibindo título, carga horária e nível do curso.
- Layout leve e navegável com scroll vertical.

### Tela de Trilhas

- Lista completa de trilhas de aprendizado disponíveis.
- Filtro por **área de interesse** (IA, Gestão, Sustentabilidade e Dados).
- Implementação com `Picker` para seleção dinâmica.

### Tela de Perfil

- Exibição e edição de **nome e meta profissional**.
- Campos editáveis e layout responsivo.
- Suporte a teclado com `KeyboardAvoidingView`.

---

## Estrutura do Projeto

aplicativo-skillup/
│
├── assets/
│ └── images/
│ └── icon.png
│
├── src/
│ └── screens/
│ ├── LoginScreen.tsx
│ ├── HomeScreen.tsx
│ ├── TrilhasScreen.tsx
│ └── PerfilScreen.tsx
│
├── App.tsx
├── package.json
└── app.json

---

## Como Executar o Projeto

### 1. Instalar as dependências

```
bash
npm install
```

### 2. Iniciar o projeto com túnel (recomendado para iPhone)

npx expo start --tunnel

### 3. Testar no celular

- Instale o aplicativo Expo Go (iOS ou Android).
- Escaneie o QR Code exibido no terminal.
- O app será carregado automaticamente no dispositivo.

### Conceitos Aplicados

- Componentização e organização modular.
- Controle de estado com React Hooks (useState).
- Navegação combinada Stack + Tabs.
- Layout adaptativo com SafeAreaView e Platform API.
- Boas práticas de UI/UX mobile.
- Prototipagem rápida e execução multiplataforma via Expo Go.

### Estrutura de Navegação

// App.tsx (resumo)
return (
<NavigationContainer>
<Stack.Navigator initialRouteName="Login">
<Stack.Screen name="Login" component={LoginScreen} />
<Stack.Screen name="MainTabs" component={MainTabs} />
</Stack.Navigator>
</NavigationContainer>
);
