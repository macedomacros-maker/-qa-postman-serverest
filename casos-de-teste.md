# Casos de teste - Login

Site de treino: the-internet.herokuapp.com/login

## Caso 1 - Login com dados certos
Cenário: tela de login, com dados certos
Passos: abrir tela e no campo de usuário, foi colocado certo, e senha certa e clicando em login
Resultado esperado: entrou na conta, login feito com sucesso
Resultado: passou

## Caso 2 - Senha errada
Cenário: tela de login com login preenchido e senha errada
Passos: abrir tela, colocando o usuário certo e senha errada, clicando em login
Resultado esperado: aparece "sua senha é inválida" e não entra
Resultado: passou

## Caso 3 - Campos vazios
Cenário: tela de login com campos vazios
Passos: abrir tela e sem preencher campo de usuário e senha e clicando em login
Resultado esperado: aparece "nome de usuário é inválido" e não entra
Resultado: passou

## Caso 4 - Usuário errado
Cenário: tela de login, com usuário errado e senha certa
Passos: abrir tela e preencher usuário errado e senha certa e clicar em login
Resultado esperado: aparece "seu nome de usuário é inválido" e não entra
Resultado: passou