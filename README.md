**Tema: Bestiário de Monstros de D&D**

O Bestiário é um sistema onde o usuário pode criar seus próprios monstros e, para cada monstro, gerar cartas que representam variações ou etapas evolutivas dele. Cada carta tem raridade, poder e pode ser marcada como favorita. Com isso podemos dizer que temos um relacionamento 1:N — um Monstro pode ter várias Cartas, e cada Carta pertence a um único Monstro.

**ENTIDADES**

**Entidade 1: Monstro [Lado 1]**

Atributos:
- `id`: number
- `nome`: string
- `desafio`: number
- `tipo`: TipoMonstro
- `raridade`: Raridade

**Entidade 2: Carta [Lado N]**

Atributos:
- `id?`: number
- `nome`: string
- `raridade`: Raridade
- `poder`: number
- `favorito`: boolean
- `monstroId`: number


Médias usadas para o nivel de desafios baseado na raridade
- Níveis 1 a 4 — Comum)
- Níveis 5 a 10 — Incomum
- Níveis 11 a 15 — Raro
- Níveis 15 a 20 — Heroico
- Nivel 20 + — Lendario

**Funcionalidades adicionais:**

Favoritar a carta e filtrar por Raridade.

**Biblioteca Externa:**
- @ngxpert/hot-toast

Será usada para substituir as caixas de mensagens que terão na hora de adicionar, remover, editar e todas as funcionalidades restantes.
