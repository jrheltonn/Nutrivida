# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

### Testando no Expo Go pelo hotspot do telefone

Quando o telefone compartilha o hotspot, o notebook e o telefone ficam na mesma
rede. O app não deve usar `localhost`, pois no Expo Go `localhost` aponta para o
próprio telefone. Use o IPv4 do notebook nessa rede:

1. Conecte o notebook ao hotspot do telefone.
2. No PowerShell ou no Prompt de Comando do Windows, execute:

   ```powershell
   ipconfig
   ```

3. Procure o adaptador de rede que está conectado ao hotspot (normalmente
   `Wi-Fi`) e copie o valor de `IPv4 Address`, por exemplo `192.168.43.125`.
   Ignore `127.0.0.1`, endereços IPv6 e adaptadores desconectados.
4. Crie o arquivo `frontend/.env` a partir de `frontend/.env.example` e
   substitua o endereço pelo IPv4 encontrado:

   ```env
   EXPO_PUBLIC_API_URL=http://192.168.43.125:3000
   ```

   Não inclua uma barra `/` no final da URL. O arquivo `.env` é local e não deve
   ser versionado.
5. Inicie o backend na porta `3000` (ou use no `.env` a porta definida pela
   variável `PORT`):

   ```powershell
   cd ..\hdl-backend
   npm run start:dev
   ```

6. Em outro terminal, inicie o Expo pela rede local e abra o projeto no Expo Go:

   ```powershell
   cd ..\frontend
   npx expo start --lan -c
   ```

   O telefone e o notebook devem continuar conectados ao mesmo hotspot.

Se o app não conseguir acessar a API, confirme se o IPv4 pertence ao adaptador
do hotspot, se o backend está em execução e se o Firewall do Windows permite
conexões do Node.js na rede privada. Depois de alterar o `.env`, reinicie o
Expo com `-c`, pois as variáveis `EXPO_PUBLIC_*` são carregadas ao iniciar o
servidor.

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

### Other setup steps

- To set up ESLint for linting, run `npx expo lint`, or follow our guide on ["Using ESLint and Prettier"](https://docs.expo.dev/guides/using-eslint/)
- If you'd like to set up unit testing, follow our guide on ["Unit Testing with Jest"](https://docs.expo.dev/develop/unit-testing/)
- Learn more about the TypeScript setup in this template in our guide on ["Using TypeScript"](https://docs.expo.dev/guides/typescript/)

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
