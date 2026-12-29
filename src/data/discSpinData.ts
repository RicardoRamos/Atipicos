import {
  AudienceMode,
  DiagnosticQuestion,
  DiscKey,
  DiscProfileData,
  NeuroLens,
  SpinCode,
} from '../types';

export const DISC_ORDER: DiscKey[] = ['D', 'I', 'S', 'C'];

export const NEURO_LENS_ORDER: NeuroLens[] = ['geral', 'tea', 'tdah', 'audhd'];

export interface StageMeta {
  code: SpinCode;
  name: string;
  shortTitle: string;
  fullName: string;
  description: string;
}

export const SPIN_META_BY_AUDIENCE: Record<AudienceMode, Record<SpinCode, StageMeta>> = {
  parents: {
    S: {
      code: 'S',
      name: 'Sinais',
      shortTitle: 'S · Sinais',
      fullName: 'S · Sinais e Contexto',
      description:
        'Observa o nível de energia, o ambiente sensorial e o que está acontecendo na rotina antes de propor qualquer mudança.',
    },
    P: {
      code: 'P',
      name: 'Fricção',
      shortTitle: 'P · Fricção',
      fullName: 'P · Ponto de Fricção',
      description:
        'Identifica com clareza o gatilho que gera travamento, dispersão, resistência ou desconforto sensorial.',
    },
    I: {
      code: 'I',
      name: 'Necessidade',
      shortTitle: 'I · Necessidade',
      fullName: 'I · Impacto e Necessidade',
      description:
        'Reconhece o que a pessoa realmente precisa por trás do comportamento: pausa, previsibilidade, clareza ou estímulo.',
    },
    N: {
      code: 'N',
      name: 'Combinado',
      shortTitle: 'N · Combinado',
      fullName: 'N · Novo Combinado',
      description:
        'Constrói um próximo passo curto, visual e possível que gera segurança, cooperação e autonomia.',
    },
  },
  self: {
    S: {
      code: 'S',
      name: 'Sinais',
      shortTitle: 'S · Sinais',
      fullName: 'S · Sinais e Energia',
      description:
        'Checa sua bateria física, mental e sensorial no momento atual antes de exigir produtividade ou tomada de decisão.',
    },
    P: {
      code: 'P',
      name: 'Fricção',
      shortTitle: 'P · Fricção',
      fullName: 'P · Ponto de Fricção',
      description:
        'Nomeia o obstáculo concreto que está travando o início da tarefa, gerando dispersão ou aumentando sua irritação.',
    },
    I: {
      code: 'I',
      name: 'Necessidade',
      shortTitle: 'I · Necessidade',
      fullName: 'I · Impacto e Necessidade',
      description:
        'Traduz o cansaço ou bloqueio em uma necessidade objetiva: reduzir estímulos, quebrar o passo ou pedir clareza.',
    },
    N: {
      code: 'N',
      name: 'Combinado',
      shortTitle: 'N · Combinado',
      fullName: 'N · Novo Combinado',
      description:
        'Define um micro-acordo realista com você mesmo (ou com quem convive com você) para avançar sem se esgotar.',
    },
  },
};

export function getSpinMeta(audience: AudienceMode): Record<SpinCode, StageMeta> {
  return SPIN_META_BY_AUDIENCE[audience];
}

export const SPIN_META = SPIN_META_BY_AUDIENCE.parents;

const PROFILE_COLORS: Record<DiscKey, DiscProfileData['colors']> = {
  D: {
    hexLight: '#D93829',
    hexDark: '#F87171',
    text: 'text-[#C62F22] dark:text-[#FCA5A5]',
    bgSoft: 'bg-[#D93829]/8 dark:bg-[#F87171]/12',
    borderActive: 'border-[#D93829] dark:border-[#F87171]',
    barFill: 'bg-[#D93829] dark:bg-[#F87171]',
    ring: 'focus-visible:ring-[#D93829]',
  },
  I: {
    hexLight: '#B47610',
    hexDark: '#FBBF24',
    text: 'text-[#9A6309] dark:text-[#FCD34D]',
    bgSoft: 'bg-[#B47610]/10 dark:bg-[#FBBF24]/12',
    borderActive: 'border-[#B47610] dark:border-[#FBBF24]',
    barFill: 'bg-[#B47610] dark:bg-[#FBBF24]',
    ring: 'focus-visible:ring-[#B47610]',
  },
  S: {
    hexLight: '#0E8A58',
    hexDark: '#34D399',
    text: 'text-[#0B7349] dark:text-[#6EE7B7]',
    bgSoft: 'bg-[#0E8A58]/10 dark:bg-[#34D399]/12',
    borderActive: 'border-[#0E8A58] dark:border-[#34D399]',
    barFill: 'bg-[#0E8A58] dark:bg-[#34D399]',
    ring: 'focus-visible:ring-[#0E8A58]',
  },
  C: {
    hexLight: '#2563EB',
    hexDark: '#60A5FA',
    text: 'text-[#1D4ED8] dark:text-[#93C5FD]',
    bgSoft: 'bg-[#2563EB]/10 dark:bg-[#60A5FA]/12',
    borderActive: 'border-[#2563EB] dark:border-[#60A5FA]',
    barFill: 'bg-[#2563EB] dark:bg-[#60A5FA]',
    ring: 'focus-visible:ring-[#2563EB]',
  },
};

export const PROFILES_BY_AUDIENCE: Record<AudienceMode, Record<DiscKey, DiscProfileData>> = {
  parents: {
    D: {
      key: 'D',
      colors: PROFILE_COLORS.D,
      letra: 'D',
      nomeCurto: 'Dominância',
      nomeCompleto: 'D — Dominância (Autonomia e Ação)',
      nomeSpin: 'Dominância (D)',
      eixo: 'Ativo / Tarefas',
      eixoCurto: 'Ativo · Tarefas',
      ritmo_geral: 'Direto, firme e com escolhas claras',
      resumo:
        'Busca autonomia, controle do próprio espaço e respostas rápidas. Resiste a ordens impostas sem lógica, mas coopera muito bem quando sente que tem voz ativa.',
      motivadores: ['Sensação de autonomia', 'Desafios claros', 'Escolhas reais'],
      estiloComunicacao:
        'Objetivo, intenso e direto. Costuma ir logo ao ponto e se irritar com explicações longas ou rodeios.',
      comoLidar:
        'Fale de forma curta e calma, dê 2 opções aceitáveis em vez de uma ordem fechada e valorize a iniciativa.',
      sinaisObservaveis: [
        'Reage rápido com “não” ou disputa de poder quando recebe uma ordem brusca',
        'Fica impaciente com instruções longas, lentas ou repetitivas demais',
        'Engaja rapidamente quando a tarefa vira um desafio com começo e fim visíveis',
      ],
      sobrecarga: {
        sinaisDeAlerta: [
          'Aumento súbito do volume de voz, rigidez corporal ou resposta atravessada',
          'Tentativa intensa de controlar cada detalhe do ambiente ou das pessoas ao redor',
          'Impaciência extrema com pequenos atrasos ou obstáculos simples',
        ],
        comoRegularNaHora: [
          'Reduza imediatamente o excesso de falas — use frases de no máximo 6 palavras',
          'Ofereça uma escolha simples de pausa: “Prefere 5 minutos no quarto ou beber água agora?”',
          'Mantenha o tom firme, baixo e neutro, sem entrar em disputa de autoridade',
        ],
        oQueEvitarNaCrise:
          'Dar sermões longos, elevar a voz para “vencer no grito” ou tirar toda a autonomia de uma vez.',
      },
      lentes: {
        geral: {
          focoPrincipal: 'Transformar imposição em escolha guiada com limites claros.',
          estrategiasPraticas: [
            'Apresente sempre duas alternativas viáveis que respeitem o combinado da casa.',
            'Combine o objetivo final antes de discutir o passo a passo.',
            'Reconheça o esforço concreto sem exagerar em elogios artificiais.',
          ],
          cuidadoEspecifico:
            'Evite repetir a mesma ordem várias vezes em sequência; prefira um combinado visual e um prazo objetivo.',
        },
        tea: {
          focoPrincipal: 'Unir autonomia com previsibilidade explícita para reduzir rigidez.',
          estrategiasPraticas: [
            'Explique o “porquê” real da regra em 1 frase literal, sem ironias ou ameaças vagas.',
            'Avise transições com antecedência concreta (ex.: timer visual de 5 minutos) e deixe a pessoa escolher como encerrar a atividade.',
            'Evite mudar combinados de última hora sem oferecer um novo plano claro.',
          ],
          cuidadoEspecifico:
            'O que parece “teimosia” frequentemente é defesa contra perda de previsibilidade ou sobrecarga sensorial.',
        },
        tdah: {
          focoPrincipal: 'Canalizar a urgência e a energia em micro-desafios com retorno rápido.',
          estrategiasPraticas: [
            'Use cronômetros visuais curtos (5 a 10 minutos) transformando tarefas chatas em pequenas metas.',
            'Dê uma instrução por vez — listas verbais longas aumentam a frustração e o bloqueio.',
            'Permita movimento físico breve antes de tarefas que exigem foco sentado.',
          ],
          cuidadoEspecifico:
            'A impulsividade sob frustração não é desrespeito proposital; ajude a desacelerar antes de corrigir o comportamento.',
        },
        audhd: {
          focoPrincipal: 'Equilibrar a necessidade de controle/rotina com variedade dentro de limites.',
          estrategiasPraticas: [
            'Mantenha a estrutura da rotina fixa, mas dê autonomia para escolher a ordem de 2 tarefas.',
            'Ofereça um “plano B” previsto antecipadamente para quando o plano principal travar.',
            'Combine pausas sensoriais curtas antes que o tédio ou o excesso de estímulo vire explosão.',
          ],
          cuidadoEspecifico:
            'Cuidado com o choque interno entre querer fazer rápido (TDAH) e precisar que saia do jeito exato (TEA).',
        },
      },
      etapas: [
        {
          codigo: 'S',
          tituloCurto: 'S · Sinais',
          etapa: 'S · Sinais e Contexto',
          intensidade: 'Baixa',
          nivelNumerico: 1,
          objetivo: 'Checar o estado atual rapidamente, sem interrogatório longo.',
          pergunta_exemplo: 'Agora sua energia está boa para começar ou você precisa de 5 minutos antes?',
          perguntas_extras: [
            'O que você está fazendo agora que precisa finalizar antes da próxima atividade?',
            'De 0 a 10, quanto de bateria você sente que tem para essa tarefa agora?',
          ],
          evitar: 'Fazer várias perguntas seguidas quando a pessoa já está agitada ou impaciente.',
        },
        {
          codigo: 'P',
          tituloCurto: 'P · Fricção',
          etapa: 'P · Ponto de Fricção',
          intensidade: 'Alta',
          nivelNumerico: 3,
          objetivo: 'Ir direto ao obstáculo real que está gerando resistência ou irritação.',
          pergunta_exemplo: 'Qual parte exatamente dessa tarefa está te travando ou incomodando agora?',
          perguntas_extras: [
            'O que te deixou irritado aqui: o barulho, a mudança de plano ou o jeito que pedi?',
            'Se você pudesse mudar uma única coisa nessa atividade para ficar mais justa, o que seria?',
          ],
          evitar: 'Rotular o comportamento como “birra” ou “desobediência” antes de identificar o obstáculo.',
        },
        {
          codigo: 'I',
          tituloCurto: 'I · Necessidade',
          etapa: 'I · Impacto e Necessidade',
          intensidade: 'Alta',
          nivelNumerico: 3,
          objetivo: 'Conectar a reação à necessidade prática (controle, pausa, clareza ou respeito).',
          pergunta_exemplo: 'O que te ajudaria a retomar o controle agora sem a gente perder a calma?',
          perguntas_extras: [
            'Você precisa de espaço em silêncio por alguns minutos ou de ajuda só para dar o primeiro passo?',
            'Se a gente resolver essa parte primeiro, o resto do seu tempo fica livre mais cedo — faz sentido?',
          ],
          evitar: 'Usar culpa emocional ou comparações com irmãos e colegas.',
        },
        {
          codigo: 'N',
          tituloCurto: 'N · Combinado',
          etapa: 'N · Novo Combinado',
          intensidade: 'Média',
          nivelNumerico: 2,
          objetivo: 'Fechar um combinado curto oferecendo duas escolhas reais dentro do limite.',
          pergunta_exemplo: 'Você prefere fazer os primeiros 5 minutos agora ou logo depois de beber água?',
          perguntas_extras: [
            'Quer escolher por qual das duas partes começar para encerrar isso mais rápido?',
            'Combinado assim: você decide a ordem e eu só aviso quando faltar 2 minutos — fechado?',
          ],
          evitar: 'Adicionar novas exigências no meio do combinado depois que o acordo já foi fechado.',
        },
      ],
    },

    I: {
      key: 'I',
      colors: PROFILE_COLORS.I,
      letra: 'I',
      nomeCurto: 'Influência',
      nomeCompleto: 'I — Influência (Conexão e Estímulo)',
      nomeSpin: 'Influência (I)',
      eixo: 'Ativo / Pessoas',
      eixoCurto: 'Ativo · Pessoas',
      ritmo_geral: 'Leve, criativo e com vínculo afetivo',
      resumo:
        'Movido por conexão, novidades, entusiasmo e senso de pertencimento. Brilha quando se sente acolhido e estimulado, mas dispersa rápido em rotinas monótonas ou críticas frias.',
      motivadores: ['Conexão afetiva', 'Novidade e humor', 'Reconhecimento genuíno'],
      estiloComunicacao:
        'Expressivo, associativo e cheio de histórias. Pode saltar de assunto rapidamente ou falar com intensidade sobre seus hiperfocos.',
      comoLidar:
        'Conecte-se primeiro pelo afeto ou interesse, torne a tarefa visual/lúdica e dê lembretes gentis para voltar ao foco.',
      sinaisObservaveis: [
        'Fala com entusiasmo sobre interesses específicos e busca compartilhar descobertas',
        'Perde o foco rapidamente quando a atividade é repetitiva, silenciosa demais ou sem graça',
        'Fica muito sensível a rejeição, tom frio ou correções feitas na frente de outras pessoas',
      ],
      sobrecarga: {
        sinaisDeAlerta: [
          'Fala acelerada sem pausa, agitação motora crescente ou riso nervoso fora de hora',
          'Queda brusca de humor após sentir que foi ignorado, criticado ou rejeitado',
          'Dificuldade de escutar instruções simples por excesso de ideias ou estímulos simultâneos',
        ],
        comoRegularNaHora: [
          'Valide a emoção com acolhimento antes de corrigir: “Eu te ouço, vamos respirar juntos”',
          'Reduza estímulos visuais/sonoros sem isolar como castigo — fique por perto em calma',
          'Use um recurso concreto de aterramento (água gelada, respiração guiada ou objeto tátil)',
        ],
        oQueEvitarNaCrise:
          'Expor ou repreender em público, usar sarcasmo ou cortar abruptamente com frieza.',
      },
      lentes: {
        geral: {
          focoPrincipal: 'Usar vínculo e criatividade como ponte para organização prática.',
          estrategiasPraticas: [
            'Comece a conversa validando uma ideia ou conquista antes de apresentar a tarefa.',
            'Use checklists coloridos, música calma ou “companhia paralela” (body doubling).',
            'Combine sinais discretos de retorno ao foco que não gerem constrangimento.',
          ],
          cuidadoEspecifico:
            'Evite cobrar atenção com frases como “você nunca presta atenção”; prefira redirecionar para o próximo passo concreto.',
        },
        tea: {
          focoPrincipal: 'Acolher a expressividade e os interesses intensos traduzindo regras sociais com clareza.',
          estrategiasPraticas: [
            'Use o hiperfoco como ponte real para tarefas difíceis (ex.: exemplos, recompensas ou temas de estudo).',
            'Explique combinados de conversa (como esperar a vez) em particular, de forma gentil e literal.',
            'Observe que falar muito também pode ser um sinal de ansiedade ou busca por regulação.',
          ],
          cuidadoEspecifico:
            'Mesmo sendo comunicativo, o cansaço social pós-escola ou pós-eventos pode ser intenso e pedir pausa silenciosa.',
        },
        tdah: {
          focoPrincipal: 'Sustentar a dopamina com micro-passos visíveis e reforço imediato.',
          estrategiasPraticas: [
            'Quebre tarefas longas em blocos de 5 a 10 minutos com pequenas vitórias marcadas na hora.',
            'Faça junto nos primeiros 2 minutos para vencer a barreira de iniciar (inércia executiva).',
            'Tenha cuidado com a disforia sensível à rejeição (RSD): separe sempre o comportamento do valor da pessoa.',
          ],
          cuidadoEspecifico:
            'Esquecimentos no meio de uma conversa ou tarefa são falha de memória de trabalho, não falta de interesse ou carinho.',
        },
        audhd: {
          focoPrincipal: 'Dar novidade segura dentro de âncoras visuais previsíveis.',
          estrategiasPraticas: [
            'Crie um quadro visual simples onde a rotina fixa tenha pequenos espaços de escolha criativa.',
            'Alterne momentos de interação animada com pausas planejadas de descompressão.',
            'Combine uma palavra-código leve para avisar quando o assunto desviou do combinado.',
          ],
          cuidadoEspecifico:
            'A alternância entre entusiasmo máximo e exaustão súbita é comum no AuDHD — ajude a dosar o ritmo antes do pico.',
        },
      },
      etapas: [
        {
          codigo: 'S',
          tituloCurto: 'S · Sinais',
          etapa: 'S · Sinais e Contexto',
          intensidade: 'Média',
          nivelNumerico: 2,
          objetivo: 'Criar conexão leve e entender onde está a atenção e o entusiasmo agora.',
          pergunta_exemplo: 'O que aconteceu de mais legal no seu dia antes de a gente organizar essa tarefa?',
          perguntas_extras: [
            'Sua cabeça está cheia de ideias agora ou já está ficando cansada?',
            'Me mostra rapidinho no que você está focado agora para a gente pausar sem corte brusco?',
          ],
          evitar: 'Interromper no meio de uma empolgação com tom seco ou lista rígida de cobranças.',
        },
        {
          codigo: 'P',
          tituloCurto: 'P · Fricção',
          etapa: 'P · Ponto de Fricção',
          intensidade: 'Média',
          nivelNumerico: 2,
          objetivo: 'Identificar o que está deixando a tarefa entediante, confusa ou pesada.',
          pergunta_exemplo: 'Qual pedacinho dessa atividade está mais chato ou difícil de começar?',
          perguntas_extras: [
            'O que está puxando sua atenção para longe agora: o celular, o cansaço ou não saber por onde começar?',
            'Você sentiu que ficou confuso ou que a tarefa parece grande demais de uma vez?',
          ],
          evitar: 'Apontar falhas e distrações em tom de crítica pessoal ou comparação.',
        },
        {
          codigo: 'I',
          tituloCurto: 'I · Necessidade',
          etapa: 'I · Impacto e Necessidade',
          intensidade: 'Baixa',
          nivelNumerico: 1,
          objetivo: 'Reconhecer rapidamente o apoio que torna o momento mais leve, sem estender o peso.',
          pergunta_exemplo: 'Ajuda se eu ficar aqui do seu lado nos primeiros 5 minutos para destravar?',
          perguntas_extras: [
            'Você prefere fazer isso ouvindo uma música leve ou conversando sobre o primeiro passo?',
            'O que deixaria esse momento menos pesado para você agora?',
          ],
          evitar: 'Prolongar conversas sobre riscos futuros ou consequências negativas longas.',
        },
        {
          codigo: 'N',
          tituloCurto: 'N · Combinado',
          etapa: 'N · Novo Combinado',
          intensidade: 'Alta',
          nivelNumerico: 3,
          objetivo: 'Fechar um micro-passo divertido/visível com recompensa ou celebração clara depois.',
          pergunta_exemplo: 'Vamos fazer só esse primeiro bloco de 10 minutos e depois você escolhe a próxima atividade?',
          perguntas_extras: [
            'Qual música ou desafio leve a gente usa para marcar esse primeiro passo juntos?',
            'Se a gente riscar esses 2 itens agora, o que você quer fazer de legal logo em seguida?',
          ],
          evitar: 'Deixar o combinado vago (“depois você faz”) sem âncora visual ou tempo curto definido.',
        },
      ],
    },

    S: {
      key: 'S',
      colors: PROFILE_COLORS.S,
      letra: 'S',
      nomeCurto: 'Estabilidade',
      nomeCompleto: 'S — Estabilidade (Previsibilidade e Calma)',
      nomeSpin: 'Estabilidade (S)',
      eixo: 'Reflexivo / Pessoas',
      eixoCurto: 'Reflexivo · Pessoas',
      ritmo_geral: 'Calmo, previsível e sem pressa',
      resumo:
        'Valoriza segurança emocional, rotina conhecida, acolhimento e transições suaves. Sente-se protegido quando sabe o que vai acontecer e pode travar ou silenciar diante de pressa ou conflitos.',
      motivadores: ['Segurança emocional', 'Rotina previsível', 'Apoio constante'],
      estiloComunicacao:
        'Gentil, pausado e cuidadoso. Pode precisar de mais tempo para processar uma pergunta e responder sem se sentir pressionado.',
      comoLidar:
        'Antecipe mudanças, mantenha tom acolhedor, respeite o tempo de resposta e caminhe passo a passo ao lado.',
      sinaisObservaveis: [
        'Fica ansioso, quieto ou resistente quando a rotina muda sem aviso prévio',
        'Precisa de alguns segundos extras para elaborar respostas ou decisões',
        'Prefere fazer junto primeiro antes de tentar algo novo sozinho',
      ],
      sobrecarga: {
        sinaisDeAlerta: [
          'Silêncio repentino, olhar distante, encolhimento ou recusa em responder (sinais de shutdown)',
          'Dizer “tudo bem” ou concordar automaticamente só para encerrar a pressão',
          'Choro silencioso, apego excessivo a um objeto/rotina ou queixas físicas (dor de barriga/cabeça)',
        ],
        comoRegularNaHora: [
          'Desacelere tudo: fale baixo, diminua luz/ruído e garanta que não há pressa nem bronca',
          'Ofereça presença calma sem exigir fala imediata (pode usar gestos, cartão visual ou sinal com os dedos)',
          'Retome um elemento familiar e seguro antes de qualquer conversa sobre o ocorrido',
        ],
        oQueEvitarNaCrise:
          'Pressionar por resposta imediata (“fala logo o que aconteceu!”) ou ameaçar retirar algo seguro.',
      },
      lentes: {
        geral: {
          focoPrincipal: 'Construir transições suaves e segurança antes de pedir algo novo.',
          estrategiasPraticas: [
            'Avise mudanças de agenda com antecedência e mostre exatamente o que permanece igual.',
            'Dê tempo real de silêncio (5 a 10 segundos) após fazer uma pergunta.',
            'Introduza novidades em pequenas doses, acompanhando os primeiros passos juntos.',
          ],
          cuidadoEspecifico:
            'Não confunda silêncio ou concordância passiva com ausência de desconforto; cheque com delicadeza.',
        },
        tea: {
          focoPrincipal: 'Proteger a previsibilidade da rotina e o conforto sensorial nas transições.',
          estrategiasPraticas: [
            'Use quadros visuais de rotina (“primeiro X, depois Y”) para reduzir ansiedade antecipatória.',
            'Prepare ambientes novos antes (fotos do local, quem estará lá, quanto tempo vai durar).',
            'Respeite o tempo de processamento auditivo — repita com as mesmas palavras se necessário, sem pressa.',
          ],
          cuidadoEspecifico:
            'Mudanças bruscas de plano sem aviso prévio costumam drenar rapidamente a energia emocional e levar ao shutdown.',
        },
        tdah: {
          focoPrincipal: 'Ajudar na transição entre atividades sem gerar pânico ou paralisia por cobrança.',
          estrategiasPraticas: [
            'Use avisos graduais e gentis (“em 10 min, depois 5 min”) para sair de uma atividade absorvente.',
            'Crie rituais simples e repetíveis de início (ex.: sempre organizar a mesa juntos antes de começar).',
            'Comemore a constância de pequenos passos, não apenas a velocidade.',
          ],
          cuidadoEspecifico:
            'No TDAH desatento com perfil S, a criança/pessoa pode “congelar” diante de pressa externa e parecer desligada quando na verdade está sobrecarregada.',
        },
        audhd: {
          focoPrincipal: 'Manter uma base segura e calma enquanto introduz variações graduais.',
          estrategiasPraticas: [
            'Mantenha horários-âncora fixos (sono, refeições, pausa) para dar chão emocional.',
            'Quando precisar mudar algo, explique o motivo em tom sereno e combine uma pequena recompensa previsível.',
            'Respeite a necessidade de “tempo de recarga” silencioso após ambientes sociais agitados.',
          ],
          cuidadoEspecifico:
            'A pressão para ser mais rápido pode gerar bloqueio profundo; priorize segurança antes de desempenho.',
        },
      },
      etapas: [
        {
          codigo: 'S',
          tituloCurto: 'S · Sinais',
          etapa: 'S · Sinais e Contexto',
          intensidade: 'Alta',
          nivelNumerico: 3,
          objetivo: 'Acolher com calma e entender como a pessoa está se sentindo na rotina atual.',
          pergunta_exemplo: 'Como você está se sentindo agora — está tranquilo ou com alguma coisa pesando?',
          perguntas_extras: [
            'O ambiente aqui está confortável para você ou tem algum som ou luz incomodando?',
            'Você quer um tempinho calmo antes de a gente conversar sobre a próxima parte do dia?',
          ],
          evitar: 'Chegar apressando ou mudando os planos sem acolher o momento atual.',
        },
        {
          codigo: 'P',
          tituloCurto: 'P · Fricção',
          etapa: 'P · Ponto de Fricção',
          intensidade: 'Média',
          nivelNumerico: 2,
          objetivo: 'Descobrir com gentileza o que trouxe insegurança, cansaço ou medo de errar.',
          pergunta_exemplo: 'Tem alguma parte dessa mudança ou atividade que está te deixando inseguro?',
          perguntas_extras: [
            'O que está mais difícil agora: começar algo novo ou parar o que você estava fazendo?',
            'Se quiser, pode só me apontar qual parte está parecendo mais difícil — não precisa explicar tudo.',
          ],
          evitar: 'Insistir com perguntas rápidas ou cobrar explicações elaboradas sob estresse.',
        },
        {
          codigo: 'I',
          tituloCurto: 'I · Necessidade',
          etapa: 'I · Impacto e Necessidade',
          intensidade: 'Baixa',
          nivelNumerico: 1,
          objetivo: 'Confirmar o apoio necessário sem amplificar medo ou ansiedade.',
          pergunta_exemplo: 'O que te deixaria mais seguro para dar esse próximo passo com calma?',
          perguntas_extras: [
            'Você prefere que eu faça o primeiro exemplo junto com você?',
            'Se a gente olhar o passo a passo antes, fica mais tranquilo para você?',
          ],
          evitar: 'Falar em tom de alarme sobre atrasos, notas ou consequências graves.',
        },
        {
          codigo: 'N',
          tituloCurto: 'N · Combinado',
          etapa: 'N · Novo Combinado',
          intensidade: 'Alta',
          nivelNumerico: 3,
          objetivo: 'Criar um combinado previsível, passo a passo, com apoio garantido do cuidador.',
          pergunta_exemplo: 'Vamos combinar assim: primeiro fazemos a parte 1 juntos, depois você descansa 10 minutos — tudo bem?',
          perguntas_extras: [
            'Quer deixar escrito ou desenhado o que vem primeiro e o que vem depois para ficar previsível?',
            'Eu fico por perto se você precisar; quer começar pelo passo mais fácil?',
          ],
          evitar: 'Deixar a pessoa sozinha de repente em uma tarefa nova sem ter combinado o ponto de apoio.',
        },
      ],
    },

    C: {
      key: 'C',
      colors: PROFILE_COLORS.C,
      letra: 'C',
      nomeCurto: 'Conformidade',
      nomeCompleto: 'C — Conformidade (Lógica e Clareza)',
      nomeSpin: 'Conformidade (C)',
      eixo: 'Reflexivo / Tarefas',
      eixoCurto: 'Reflexivo · Tarefas',
      ritmo_geral: 'Estruturado, literal e detalhado',
      resumo:
        'Busca coerência, regras claras, lógica e precisão. Sente paz quando entende exatamente o que se espera e por quê; trava diante de instruções vagas, contradições ou perfeccionismo excessivo.',
      motivadores: ['Clareza e lógica', 'Critérios definidos', 'Tempo para organizar'],
      estiloComunicacao:
        'Preciso, analítico e literal. Faz muitas perguntas para eliminar ambiguidades e percebe incoerências rapidamente.',
      comoLidar:
        'Seja específico, literal e coerente; explique os critérios com clareza e ajude a aliviar a autocobrança.',
      sinaisObservaveis: [
        'Pergunta “por quê?”, “como exatamente?” e “qual é a regra?” antes de começar',
        'Trava ou apaga tudo várias vezes por medo de não ficar perfeito ou errado',
        'Fica muito desconfortável com instruções vagas como “dá um jeito” ou “faz mais ou menos”',
      ],
      sobrecarga: {
        sinaisDeAlerta: [
          'Paralisia total diante da tarefa (não começa por não saber o critério exato ou por perfeccionismo)',
          'Loop de perguntas repetitivas buscando certeza absoluta ou correção obsessiva de detalhes',
          'Irritação forte com inconsistências, desorganização visual ou regras que mudam sem explicação',
        ],
        comoRegularNaHora: [
          'Traga previsibilidade visual imediata: escreva em 3 tópicos curtos o que realmente precisa ser feito',
          'Alivie o padrão de perfeição explicitamente: “Hoje o objetivo é só o rascunho simples, nota 7 já está ótimo”',
          'Reduza excesso de informação e dê tempo em silêncio para reorganizar os pensamentos',
        ],
        oQueEvitarNaCrise:
          'Responder “porque eu mandei”, usar instruções vagas (“faz direito”) ou apressar durante um travamento analítico.',
      },
      lentes: {
        geral: {
          focoPrincipal: 'Substituir instruções vagas por critérios objetivos e aliviar o perfeccionismo.',
          estrategiasPraticas: [
            'Defina claramente como a tarefa começa e qual o sinal de que ela está “pronta o suficiente”.',
            'Use linguagem literal, direta e coerente com combinados anteriores.',
            'Valide a capacidade de análise e ajude a diferenciar o essencial do detalhe secundário.',
          ],
          cuidadoEspecifico:
            'Evite frases abertas como “arruma seu quarto”; prefira “guarde os livros na prateleira e as roupas no cesto”.',
        },
        tea: {
          focoPrincipal: 'Honrar a comunicação literal, a lógica das regras e o foco detalhista sem sobrecarregar.',
          estrategiasPraticas: [
            'Evite metáforas, duplos sentidos ou expectativas não ditas; diga exatamente o que precisa ser feito.',
            'Mostre um modelo pronto do resultado esperado para reduzir a incerteza inicial.',
            'Explique exceções às regras de forma lógica (“hoje é diferente porque está chovendo”).',
          ],
          cuidadoEspecifico:
            'Perguntas insistentes sobre regras raramente são afronta — são tentativas genuínas de entender o sistema com segurança.',
        },
        tdah: {
          focoPrincipal: 'Destravar a paralisia por análise (querer planejar tudo perfeito e não conseguir começar).',
          estrategiasPraticas: [
            'Combine a regra dos “2 minutos de rascunho imperfeito” para vencer o bloqueio inicial.',
            'Limite as opções de organização para não gastar toda a energia escolhendo o método.',
            'Use checklists objetivos onde marcar o item traz alívio mental imediato.',
          ],
          cuidadoEspecifico:
            'O medo de errar somado à fadiga executiva pode parecer procrastinação — reduza o critério do primeiro passo.',
        },
        audhd: {
          focoPrincipal: 'Apoiar o desejo de ordem com sistemas simples que sobrevivam a dias de baixa energia.',
          estrategiasPraticas: [
            'Crie uma versão “dia normal” e uma versão “dia cansado” (mínimo viável) para a mesma rotina.',
            'Deixe instruções escritas visíveis para evitar depender só da memória de trabalho.',
            'Ajude a encerrar pesquisas ou revisões longas combinando um limite claro de tempo.',
          ],
          cuidadoEspecifico:
            'A frustração entre querer tudo perfeitamente organizado (TEA/C) e perder o fio no meio (TDAH) desgasta muito — normalize o “feito simples”.',
        },
      },
      etapas: [
        {
          codigo: 'S',
          tituloCurto: 'S · Sinais',
          etapa: 'S · Sinais e Contexto',
          intensidade: 'Alta',
          nivelNumerico: 3,
          objetivo: 'Mapear fatos concretos, critérios e o que já está claro ou confuso no cenário.',
          pergunta_exemplo: 'O que já está claro para você nessa atividade e qual parte ainda está confusa?',
          perguntas_extras: [
            'Você já sabe exatamente como essa tarefa termina ou ainda falta alguma informação?',
            'Qual detalhe do ambiente ou da instrução está te distraindo agora?',
          ],
          evitar: 'Usar instruções genéricas ou pular direto para cobrança sem verificar se o critério foi entendido.',
        },
        {
          codigo: 'P',
          tituloCurto: 'P · Fricção',
          etapa: 'P · Ponto de Fricção',
          intensidade: 'Alta',
          nivelNumerico: 3,
          objetivo: 'Isolar exatamente qual regra, detalhe ou exigência de perfeição está causando o travamento.',
          pergunta_exemplo: 'Onde exatamente você travou: faltou uma instrução clara ou parece que precisa ficar perfeito?',
          perguntas_extras: [
            'Tem alguma regra aqui que pareceu incoerente ou difícil de encaixar na lógica?',
            'Qual passo específico está parecendo grande ou ambíguo demais?',
          ],
          evitar: 'Minimizar a dúvida dizendo “isso é bobagem, faz de qualquer jeito”.',
        },
        {
          codigo: 'I',
          tituloCurto: 'I · Necessidade',
          etapa: 'I · Impacto e Necessidade',
          intensidade: 'Média',
          nivelNumerico: 2,
          objetivo: 'Mostrar de forma lógica como simplificar o critério economiza energia e reduz estresse.',
          pergunta_exemplo: 'Se a gente definir o “suficiente” em 3 pontos objetivos, fica mais leve avançar?',
          perguntas_extras: [
            'Quanto de cansaço a gente evita se fizer primeiro a versão simples e revisar só no final?',
            'Ajuda se a gente escrever a ordem exata dos passos antes de começar?',
          ],
          evitar: 'Apelar para pressão emocional ou comparar velocidade com outras pessoas.',
        },
        {
          codigo: 'N',
          tituloCurto: 'N · Combinado',
          etapa: 'N · Novo Combinado',
          intensidade: 'Média',
          nivelNumerico: 2,
          objetivo: 'Firmar um plano objetivo, literal e verificável com critério claro de conclusão.',
          pergunta_exemplo: 'Combinado objetivo: fazemos os 3 itens da lista em rascunho e encerramos quando o 3º acabar — claro assim?',
          perguntas_extras: [
            'Quer revisar comigo os 3 critérios de conclusão para você ter certeza de quando terminou?',
            'Vamos usar a versão “mínimo viável” hoje (2 passos) e deixar o detalhe extra para amanhã?',
          ],
          evitar: 'Mudar os critérios no final da tarefa depois que a pessoa seguiu exatamente o que foi combinado.',
        },
      ],
    },
  },

  self: {
    D: {
      key: 'D',
      colors: PROFILE_COLORS.D,
      letra: 'D',
      nomeCurto: 'Dominância',
      nomeCompleto: 'D — Dominância (Autonomia e Ação)',
      nomeSpin: 'Dominância (D)',
      eixo: 'Ativo / Tarefas',
      eixoCurto: 'Ativo · Tarefas',
      ritmo_geral: 'Direto, autônomo e orientado a metas',
      resumo:
        'Você funciona melhor quando tem autonomia, clareza de propósito e espaço para agir rápido. Microgerenciamento, regras sem sentido e processos lentos drenam sua energia muito depressa.',
      motivadores: ['Autonomia real', 'Desafios concretos', 'Progresso visível'],
      estiloComunicacao:
        'Direto, sincero e focado em resolver. Você prefere conversas objetivas e pode soar intenso quando está cansado ou pressionado.',
      comoLidar:
        'Dê a si mesmo escolhas claras, transforme tarefas longas em sprints curtos e negocie limites objetivos antes de chegar à irritação.',
      sinaisObservaveis: [
        'Sente irritação rápida quando alguém tenta controlar como você faz algo que já entendeu',
        'Prefere resolver logo em alta velocidade do que ficar em reuniões ou conversas circulares',
        'Assume muitas frentes ao mesmo tempo e só percebe o desgaste quando já está no limite',
      ],
      sobrecarga: {
        sinaisDeAlerta: [
          'Impaciência crescente, respostas secas ou vontade de cortar contato imediatamente',
          'Sensação física de tensão na mandíbula/ombros e urgência exagerada para “resolver tudo agora”',
          'Irritação desproporcional com pequenos atrasos, ruídos ou interrupções',
        ],
        comoRegularNaHora: [
          'Declare uma pausa objetiva antes de responder: “Preciso de 10 minutos e já retorno com uma posição”',
          'Descarregue a tensão física rapidamente (caminhar 3 minutos, água fria no rosto, alongar)',
          'Reduza o foco para 1 única prioridade real e adie decisões secundárias para depois da regulação',
        ],
        oQueEvitarNaCrise:
          'Tentar resolver conflitos ou enviar mensagens difíceis no pico da irritação para “acabar logo com o assunto”.',
      },
      lentes: {
        geral: {
          focoPrincipal: 'Proteger sua autonomia sem queimar sua bateria tentando controlar tudo.',
          estrategiasPraticas: [
            'Defina no máximo 2 prioridades inegociáveis por dia e corte o resto sem culpa.',
            'Comunique suas preferências de forma direta e respeitosa antes do incômodo acumular.',
            'Programe pausas curtas como parte estratégica do seu desempenho, não como perda de tempo.',
          ],
          cuidadoEspecifico:
            'Cuidado com o modo “trator”: avançar sem ouvir os sinais do corpo costuma cobrar juros em forma de exaustão brusca.',
        },
        tea: {
          focoPrincipal: 'Alinhar sua necessidade de controle com previsibilidade e limites sensoriais claros.',
          estrategiasPraticas: [
            'Deixe explícito para quem convive com você que sua objetividade é clareza, não hostilidade.',
            'Crie protocolos pessoais para mudanças de plano (um plano B pronto reduz muito o impacto).',
            'Proteja blocos de silêncio e previsibilidade na agenda antes de reuniões ou interações intensas.',
          ],
          cuidadoEspecifico:
            'A rigidez sob estresse é um mecanismo de proteção do sistema nervoso — reduza estímulos antes de tentar negociar.',
        },
        tdah: {
          focoPrincipal: 'Usar sua impulsividade positiva em sprints curtos sem cair no ciclo de hiperesforço e esgotamento.',
          estrategiasPraticas: [
            'Trabalhe com timers visíveis de 15 a 25 minutos e metas binárias (feito/não feito).',
            'Crie uma “regra dos 10 minutos” antes de responder mensagens tensas ou assumir compromissos novos.',
            'Externalize tarefas em um único lugar visível para não tentar segurar tudo na cabeça.',
          ],
          cuidadoEspecifico:
            'A pressa por dopamina pode te fazer abrir 5 projetos de uma vez; feche 1 micro-entrega antes de iniciar outra.',
        },
        audhd: {
          focoPrincipal: 'Conciliar a busca por intensidade e novidade com a proteção contra o burnout.',
          estrategiasPraticas: [
            'Alterne blocos de ação intensa com pausas obrigatórias de baixo estímulo sensorial.',
            'Escolha 1 estrutura simples de rotina fixa e deixe flexibilidade dentro dela para não se sentir preso.',
            'Anote em 1 linha o “mínimo aceitável” para dias de bateria baixa.',
          ],
          cuidadoEspecifico:
            'Você pode sentir raiva de si mesmo quando a energia trava no meio de uma meta — trate o travamento como sinal de bateria, não fraqueza.',
        },
      },
      etapas: [
        {
          codigo: 'S',
          tituloCurto: 'S · Sinais',
          etapa: 'S · Sinais e Energia',
          intensidade: 'Baixa',
          nivelNumerico: 1,
          objetivo: 'Fazer um check rápido da sua bateria e do ambiente sem perder tempo.',
          pergunta_exemplo: 'Qual é o nível real da minha bateria agora (0 a 10) e o que está drenando energia no ambiente?',
          perguntas_extras: [
            'Estou agindo por prioridade real ou por urgência automática?',
            'Qual é a única entrega que realmente destrava o meu dia hoje?',
          ],
          evitar: 'Ignorar fome, cansaço sensorial ou tensão física achando que “dá para aguentar mais um pouco”.',
        },
        {
          codigo: 'P',
          tituloCurto: 'P · Fricção',
          etapa: 'P · Ponto de Fricção',
          intensidade: 'Alta',
          nivelNumerico: 3,
          objetivo: 'Nomear o bloqueio exato que está te irritando ou segurando seu avanço.',
          pergunta_exemplo: 'O que exatamente está me travando agora: falta de autonomia, excesso de estímulo ou tarefa mal definida?',
          perguntas_extras: [
            'Qual interrupção ou regra sem sentido está consumindo minha paciência neste momento?',
            'Estou tentando resolver tudo de uma vez em vez de isolar o gargalo principal?',
          ],
          evitar: 'Descarregar a frustração em quem está por perto ou desistir de tudo no impulso.',
        },
        {
          codigo: 'I',
          tituloCurto: 'I · Necessidade',
          etapa: 'I · Impacto e Necessidade',
          intensidade: 'Alta',
          nivelNumerico: 3,
          objetivo: 'Identificar o ajuste concreto que devolve controle e preserva sua energia.',
          pergunta_exemplo: 'O que eu preciso pedir ou ajustar agora (pausa, limite, silêncio ou critério claro) para continuar bem?',
          perguntas_extras: [
            'Se eu continuar forçando sem ajustar isso agora, qual é o custo para o resto do meu dia?',
            'Que limite objetivo eu posso comunicar em 1 frase curta e firme?',
          ],
          evitar: 'Carregar a sobrecarga em silêncio até estourar mais tarde.',
        },
        {
          codigo: 'N',
          tituloCurto: 'N · Combinado',
          etapa: 'N · Novo Combinado',
          intensidade: 'Média',
          nivelNumerico: 2,
          objetivo: 'Definir um próximo passo curto e executável com ponto claro de pausa.',
          pergunta_exemplo: 'Qual micro-passo de 10 minutos eu escolho fazer agora para destravar sem me esgotar?',
          perguntas_extras: [
            'Qual acordo direto posso propor agora para proteger meu foco pelos próximos 30 minutos?',
            'O que posso cortar ou delegar hoje para focar só no que importa?',
          ],
          evitar: 'Fazer um plano gigante que exige 100% de energia o dia inteiro.',
        },
      ],
    },

    I: {
      key: 'I',
      colors: PROFILE_COLORS.I,
      letra: 'I',
      nomeCurto: 'Influência',
      nomeCompleto: 'I — Influência (Conexão e Estímulo)',
      nomeSpin: 'Influência (I)',
      eixo: 'Ativo / Pessoas',
      eixoCurto: 'Ativo · Pessoas',
      ritmo_geral: 'Criativo, expressivo e movido por interesse',
      resumo:
        'Sua mente se ilumina com ideias, conexões, novidades e trocas humanas. Você tem ótima criatividade, mas tarefas repetitivas, isolamento prolongado ou medo de desagradar drenam rápido seu ânimo.',
      motivadores: ['Estímulo criativo', 'Trocas verdadeiras', 'Senso de pertencimento'],
      estiloComunicacao:
        'Espontâneo, caloroso e associativo. Suas ideias fluem rápido e você costuma pensar melhor falando ou trocando com alguém.',
      comoLidar:
        'Use companhia paralela (body doubling), micro-metas visuais e proteja-se do excesso de compromissos assumidos no entusiasmo.',
      sinaisObservaveis: [
        'Sente um pico enorme de energia quando descobre um interesse novo e trava quando a tarefa vira rotina',
        'Assume muitos combinados para não decepcionar os outros e depois sente culpa ao se sobrecarregar',
        'Fica profundamente afetado por críticas ríspidas ou sensação de exclusão',
      ],
      sobrecarga: {
        sinaisDeAlerta: [
          'Sensação de “mente em 10 abas abertas” sem conseguir terminar nenhuma frase ou tarefa',
          'Queda súbita de energia e tristeza intensa após perceber rejeição ou crítica (sensibilidade à rejeição)',
          'Falar sem parar por ansiedade social seguido de vontade urgente de sumir e descansar',
        ],
        comoRegularNaHora: [
          'Feche o excesso de estímulos (notificações, abas, conversas) por 15 minutos sem culpa',
          'Lembre-se conscientemente: “Uma crítica pontual ou silêncio do outro não define meu valor”',
          'Despeje todas as ideias soltas em um papel (brain dump) e escolha só 1 ação leve para depois da pausa',
        ],
        oQueEvitarNaCrise:
          'Se punir com autocrítica pesada, assumir novas obrigações para compensar ou rolar redes sociais sem pausa.',
      },
      lentes: {
        geral: {
          focoPrincipal: 'Usar estímulo e conexão a favor da sua constância, sem se cobrar rigidez artificial.',
          estrategiasPraticas: [
            'Combine sessões curtas de foco acompanhado (body doubling presencial ou por chamada silenciosa).',
            'Adicione prazer legítimo a tarefas chatas (playlist, café favorito, mudança de cômodo).',
            'Antes de dizer “sim” a um novo convite ou projeto, peça 24h para checar sua energia real.',
          ],
          cuidadoEspecifico:
            'Evite medir seu valor pelo quanto você agradou os outros hoje; respeite seus limites sociais.',
        },
        tea: {
          focoPrincipal: 'Reconhecer o custo energético do mascaramento social (masking) mesmo quando você gosta de pessoas.',
          estrategiasPraticas: [
            'Agende tempo de descompressão silenciosa logo após eventos sociais, mesmo os que foram legais.',
            'Permita-se conversar sobre seus interesses reais com pessoas seguras, sem se censurar o tempo todo.',
            'Use notas breves para lembrar combinados importantes feitos em conversas animadas.',
          ],
          cuidadoEspecifico:
            'Ser sociável e expressivo não anula a necessidade real de silêncio e previsibilidade para se recuperar.',
        },
        tdah: {
          focoPrincipal: 'Criar pontes fáceis de início e acolher a memória de trabalho com lembretes externos.',
          estrategiasPraticas: [
            'Deixe à vista o material do próximo passo para reduzir a fricção de começar.',
            'Use lembretes visuais e alarmes gentis em vez de confiar só na memória.',
            'Celebre cada bloco concluído (por menor que seja) para alimentar o circuito de motivação.',
          ],
          cuidadoEspecifico:
            'Distração e esquecimento são características da função executiva no TDAH — substitua a culpa por apoios visuais.',
        },
        audhd: {
          focoPrincipal: 'Equilibrar a vontade de explorar novidades com âncoras simples de recuperação.',
          estrategiasPraticas: [
            'Tenha um “cardápio de dopamina saudável” (atividades curtas que recarregam sem sobrecarregar).',
            'Mantenha uma rotina mínima fixa (manhã/noite) e deixe espaço livre para variação criativa no meio do dia.',
            'Observe quando o entusiasmo está escondendo cansaço físico ou sensorial.',
          ],
          cuidadoEspecifico:
            'Não tente sustentar o ritmo dos seus dias de hiperfoco nos dias de bateria baixa — seu ritmo é cíclico.',
        },
      },
      etapas: [
        {
          codigo: 'S',
          tituloCurto: 'S · Sinais',
          etapa: 'S · Sinais e Energia',
          intensidade: 'Média',
          nivelNumerico: 2,
          objetivo: 'Checar seu nível de estímulo e energia emocional sem se julgar.',
          pergunta_exemplo: 'Minha mente está precisando de estímulo para engrenar ou de silêncio para desacelerar?',
          perguntas_extras: [
            'O que hoje já me deu energia positiva e o que está drenando meu foco?',
            'Estou com muitas abas mentais abertas que preciso tirar da cabeça agora?',
          ],
          evitar: 'Começar o check se cobrando por tudo o que ainda não foi feito.',
        },
        {
          codigo: 'P',
          tituloCurto: 'P · Fricção',
          etapa: 'P · Ponto de Fricção',
          intensidade: 'Média',
          nivelNumerico: 2,
          objetivo: 'Identificar o que está gerando tédio, bloqueio de início ou peso emocional.',
          pergunta_exemplo: 'Qual parte dessa tarefa está parecendo chata, solitária ou grande demais para começar?',
          perguntas_extras: [
            'Estou travando por cansaço executivo ou por medo de não fazer do jeito que os outros esperam?',
            'O que está competindo pela minha atenção agora que posso pausar por 15 minutos?',
          ],
          evitar: 'Se rotular como “preguiçoso” ou “desorganizado” diante da inércia executiva.',
        },
        {
          codigo: 'I',
          tituloCurto: 'I · Necessidade',
          etapa: 'I · Impacto e Necessidade',
          intensidade: 'Baixa',
          nivelNumerico: 1,
          objetivo: 'Escolher rapidamente um apoio leve que destrave o momento sem dramatizar.',
          pergunta_exemplo: 'O que deixaria os próximos 10 minutos mais leves: companhia, música ou dividir em 2 micro-passos?',
          perguntas_extras: [
            'Quem poderia fazer companhia silenciosa (body doubling) comigo por 20 minutos?',
            'Preciso primeiro de 5 minutos de pausa real antes de tentar focar?',
          ],
          evitar: 'Ficar preso em pensamentos catastróficos sobre atrasos passados.',
        },
        {
          codigo: 'N',
          tituloCurto: 'N · Combinado',
          etapa: 'N · Novo Combinado',
          intensidade: 'Alta',
          nivelNumerico: 3,
          objetivo: 'Criar um micro-acordo atrativo, curto e com recompensa definida logo após.',
          pergunta_exemplo: 'Qual passo de apenas 5 minutos eu topo fazer agora e qual pausa gostosa vou me dar logo depois?',
          perguntas_extras: [
            'Como posso deixar esse próximo passo visual e fácil de riscar?',
            'Que compromisso posso adiar ou recusar com gentileza para proteger minha semana?',
          ],
          evitar: 'Prometer a si mesmo uma maratona de horas seguidas sem pausas.',
        },
      ],
    },

    S: {
      key: 'S',
      colors: PROFILE_COLORS.S,
      letra: 'S',
      nomeCurto: 'Estabilidade',
      nomeCompleto: 'S — Estabilidade (Previsibilidade e Calma)',
      nomeSpin: 'Estabilidade (S)',
      eixo: 'Reflexivo / Pessoas',
      eixoCurto: 'Reflexivo · Pessoas',
      ritmo_geral: 'Sereno, constante e acolhedor',
      resumo:
        'Você rende melhor em ambientes seguros, previsíveis e sem pressa artificial. Mudanças bruscas, conflitos ou pressão para responder na hora podem drenar sua energia e te levar ao silêncio.',
      motivadores: ['Paz e segurança', 'Ritmo sustentável', 'Relações confiáveis'],
      estiloComunicacao:
        'Calmo, empático e ponderado. Você precisa de tempo para processar o que sente antes de colocar em palavras.',
      comoLidar:
        'Honre seu ritmo de processamento, crie rituais previsíveis de transição e pratique dizer “preciso de um tempo para pensar” sem culpa.',
      sinaisObservaveis: [
        'Sente ansiedade ou travamento quando planos mudam em cima da hora',
        'Tende a dizer “sim” para evitar conflito mesmo quando está sem energia',
        'Ganha confiança e consistência quando tem um passo a passo seguro e sem pressa',
      ],
      sobrecarga: {
        sinaisDeAlerta: [
          'Vontade forte de se desligar, dificuldade de falar ou sensação de “nevoeiro mental” (shutdown)',
          'Aperto no peito ou cansaço físico súbito após cobranças apressadas ou ambientes barulhentos',
          'Concordar no automático com tudo apenas para sair logo da situação',
        ],
        comoRegularNaHora: [
          'Saia para um espaço silencioso e de baixa luz por alguns minutos — sua pausa é legítima',
          'Use uma frase pronta para ganhar tempo: “Vou pensar com calma e te respondo mais tarde”',
          'Volte a uma âncora sensorial confortável (manta, chá morno, fone com ruído suave, respiração lenta)',
        ],
        oQueEvitarNaCrise:
          'Se forçar a decidir na hora sob pressão ou se culpar por precisar de silêncio e tempo de recuperação.',
      },
      lentes: {
        geral: {
          focoPrincipal: 'Proteger sua calma e seus limites sem se anular para manter a harmonia.',
          estrategiasPraticas: [
            'Deixe frases prontas para pedir tempo antes de responder convites ou demandas.',
            'Crie pequenas transições de 5 minutos entre uma atividade e outra para não se sentir atropelado.',
            'Construa mudanças de forma gradual, mantendo sempre partes familiares da sua rotina.',
          ],
          cuidadoEspecifico:
            'Evitar conflitos a qualquer custo acaba acumulando sobrecarga interna — limites gentis também protegem as relações.',
        },
        tea: {
          focoPrincipal: 'Valorizar sua necessidade de previsibilidade, tempo de processamento e conforto sensorial.',
          estrategiasPraticas: [
            'Peça informações por escrito sempre que possível para processar sem pressa auditiva.',
            'Antecipe roteiros de lugares novos ou reuniões para economizar energia de adaptação.',
            'Reconheça os primeiros sinais de shutdown para descansar antes de perder totalmente a fala ou energia.',
          ],
          cuidadoEspecifico:
            'Você tem direito de responder por mensagem ou depois de pensar; velocidade não é sinônimo de competência.',
        },
        tdah: {
          focoPrincipal: 'Usar rotinas gentis e âncoras visuais para sair da paralisia sem autocrítica.',
          estrategiasPraticas: [
            'Associe uma tarefa difícil a um ritual calmo que você já faz todo dia (empilhamento de hábitos).',
            'Comece pelo passo mais simples e familiar para gerar embalo suave.',
            'Proteja seu ambiente contra interrupções bruscas que quebram seu foco silencioso.',
          ],
          cuidadoEspecifico:
            'A paralisia diante de muitas demandas simultâneas não é apatia — reduza a lista visível para apenas 1 passo.',
        },
        audhd: {
          focoPrincipal: 'Criar uma rotina-base reconfortante que acolha dias de energia variável.',
          estrategiasPraticas: [
            'Tenha um plano de “dia tranquilo” (baixo esforço) já pronto para não precisar decidir quando estiver cansado.',
            'Use avisos suaves para transições e dê a si mesmo permissão real para descansar após socializar.',
            'Alterne pequenas novidades apenas quando sua base de sono e calma estiver preservada.',
          ],
          cuidadoEspecifico:
            'Respeite o tempo de transição interna: sair do descanso para a ação (ou vice-versa) exige uma ponte suave.',
        },
      },
      etapas: [
        {
          codigo: 'S',
          tituloCurto: 'S · Sinais',
          etapa: 'S · Sinais e Energia',
          intensidade: 'Alta',
          nivelNumerico: 3,
          objetivo: 'Escutar seu corpo e seu ritmo emocional com gentileza antes de agir.',
          pergunta_exemplo: 'Como está meu corpo e meu nível de calma agora — preciso desacelerar antes de seguir?',
          perguntas_extras: [
            'Tem algum estímulo (barulho, luz, pressa externa) me tirando da minha zona de segurança?',
            'O que hoje já está estável e me dá chão?',
          ],
          evitar: 'Se cobrar urgência imediata quando seu sistema nervoso está pedindo ritmo calmo.',
        },
        {
          codigo: 'P',
          tituloCurto: 'P · Fricção',
          etapa: 'P · Ponto de Fricção',
          intensidade: 'Média',
          nivelNumerico: 2,
          objetivo: 'Identificar o que quebrou sua previsibilidade ou gerou sobrecarga silenciosa.',
          pergunta_exemplo: 'Qual mudança, cobrança ou conversa pendente está pesando na minha tranquilidade hoje?',
          perguntas_extras: [
            'Eu disse “sim” para algo que na verdade está acima da minha energia atual?',
            'Qual parte da transição entre tarefas está parecendo brusca demais?',
          ],
          evitar: 'Engolir o desconforto achando que “vai passar sozinho”.',
        },
        {
          codigo: 'I',
          tituloCurto: 'I · Necessidade',
          etapa: 'I · Impacto e Necessidade',
          intensidade: 'Baixa',
          nivelNumerico: 1,
          objetivo: 'Definir um ajuste acolhedor sem alimentar preocupação excessiva.',
          pergunta_exemplo: 'Qual pequeno gesto de cuidado ou tempo extra me traria segurança agora?',
          perguntas_extras: [
            'Posso pedir prazo ou ajuda para alguém de confiança em vez de carregar tudo sozinho?',
            'Se eu diminuir o ritmo hoje, como isso protege minha semana inteira?',
          ],
          evitar: 'Ficar antecipando cenários negativos caso você diga “não” ou peça tempo.',
        },
        {
          codigo: 'N',
          tituloCurto: 'N · Combinado',
          etapa: 'N · Novo Combinado',
          intensidade: 'Alta',
          nivelNumerico: 3,
          objetivo: 'Combinar um passo suave, previsível e sustentável com você mesmo ou com o entorno.',
          pergunta_exemplo: 'Qual primeiro passo pequeno e seguro eu posso dar hoje, seguido de uma pausa combinada?',
          perguntas_extras: [
            'Que frase gentil posso enviar agora para pedir mais tempo ou ajustar um combinado?',
            'Qual ritual simples vai marcar o começo e o fim dessa atividade para mim?',
          ],
          evitar: 'Tentar mudar toda a rotina de uma vez só.',
        },
      ],
    },

    C: {
      key: 'C',
      colors: PROFILE_COLORS.C,
      letra: 'C',
      nomeCurto: 'Conformidade',
      nomeCompleto: 'C — Conformidade (Lógica e Clareza)',
      nomeSpin: 'Conformidade (C)',
      eixo: 'Reflexivo / Tarefas',
      eixoCurto: 'Reflexivo · Tarefas',
      ritmo_geral: 'Analítico, literal e estruturado',
      resumo:
        'Sua força está na clareza, profundidade, lógica e atenção aos detalhes. Ambiguidade, regras incoerentes e autocobrança perfeccionista são os maiores ladrões da sua energia.',
      motivadores: ['Clareza objetiva', 'Profundidade real', 'Coerência e ordem'],
      estiloComunicacao:
        'Preciso, cuidadoso e literal. Você prefere informações escritas, critérios explícitos e conversas sem subtextos confusos.',
      comoLidar:
        'Defina o critério de “suficiente” antes de começar, peça clareza por escrito e dê a si mesmo permissão para rascunhos imperfeitos.',
      sinaisObservaveis: [
        'Trava antes de começar quando não sabe exatamente o padrão esperado ou todos os detalhes',
        'Revê e corrige o mesmo trabalho várias vezes por medo de deixar um erro passar',
        'Fica exausto em ambientes desorganizados ou com expectativas ditas nas entrelinhas',
      ],
      sobrecarga: {
        sinaisDeAlerta: [
          'Paralisia por análise: pensar em 20 cenários sem conseguir dar o primeiro passo',
          'Exaustão mental por tentar decifrar entrelinhas, regras implícitas ou expectativas vagas',
          'Irritação intensa com desordem, ruído ou contradições lógicas no ambiente',
        ],
        comoRegularNaHora: [
          'Tire a complexidade da cabeça: escreva no papel apenas os 3 fatos objetivos do momento',
          'Reduza deliberadamente a régua de perfeição: “Vou fazer a versão 1 simples só para destravar”',
          'Afaste-se do excesso de informação/pesquisa por 15 minutos e descanse os olhos e a mente',
        ],
        oQueEvitarNaCrise:
          'Continuar pesquisando mais dados ou tentando montar o sistema perfeito quando a mente já está saturada.',
      },
      lentes: {
        geral: {
          focoPrincipal: 'Transformar clareza em movimento real, vencendo o perfeccionismo paralisante.',
          estrategiasPraticas: [
            'Antes de iniciar, escreva em 1 linha o que significa “bom o suficiente” para essa tarefa.',
            'Peça confirmação direta quando algo parecer vago — perguntar economiza horas de ansiedade.',
            'Defina um limite de tempo para pesquisa e revisão para não ficar em loop infinito.',
          ],
          cuidadoEspecifico:
            'Esperar ter 100% de certeza antes de agir costuma esgotar sua energia antes mesmo de começar.',
        },
        tea: {
          focoPrincipal: 'Usar comunicação direta, referências concretas e proteção contra ambiguidade social.',
          estrategiasPraticas: [
            'Prefira combinados por escrito (mensagens ou tópicos) para evitar desgastes com subtextos.',
            'Peça exemplos concretos sempre que receber uma orientação aberta demais.',
            'Proteja seu foco profundo com blocos fechados sem interrupções imprevistas.',
          ],
          cuidadoEspecifico:
            'Decodificar regras sociais não ditas consome muita energia — normalize pedir clareza literal.',
        },
        tdah: {
          focoPrincipal: 'Quebrar o ciclo de “planejamento perfeito sem execução” com passos mínimos.',
          estrategiasPraticas: [
            'Use a técnica do “rascunho feio de 5 minutos” para driblar o bloqueio perfeccionista.',
            'Escolha uma ferramenta simples de organização e evite trocar de aplicativo toda semana.',
            'Separe o momento de fazer do momento de revisar — nunca tente editar enquanto cria.',
          ],
          cuidadoEspecifico:
            'O medo de errar somado ao esforço executivo pode parecer procrastinação — diminua o tamanho do passo 1.',
        },
        audhd: {
          focoPrincipal: 'Criar sistemas leves que atendam seu senso de lógica sem exigir manutenção pesada.',
          estrategiasPraticas: [
            'Crie duas versões de rotina: “modo padrão” e “modo economia de bateria” (só 2 itens essenciais).',
            'Use checklists visíveis para aliviar a memória de trabalho sem depender de perfeição.',
            'Combine um alarme gentil para encerrar o hiperfoco em detalhes quando o essencial já estiver pronto.',
          ],
          cuidadoEspecifico:
            'O conflito entre querer estrutura impecável e cansar de mantê-la é real no AuDHD — simplifique o sistema.',
        },
      },
      etapas: [
        {
          codigo: 'S',
          tituloCurto: 'S · Sinais',
          etapa: 'S · Sinais e Energia',
          intensidade: 'Alta',
          nivelNumerico: 3,
          objetivo: 'Separar fatos objetivos de suposições e avaliar sua clareza atual.',
          pergunta_exemplo: 'Quais são os 3 fatos concretos desta situação e o que ainda está sem critério claro?',
          perguntas_extras: [
            'Estou cansado mentalmente de excesso de informação ou realmente faltam dados?',
            'Qual é a expectativa real aqui e o que é só exigência que eu mesmo criei?',
          ],
          evitar: 'Ficar rodando o problema só na cabeça sem colocar os pontos no papel.',
        },
        {
          codigo: 'P',
          tituloCurto: 'P · Fricção',
          etapa: 'P · Ponto de Fricção',
          intensidade: 'Alta',
          nivelNumerico: 3,
          objetivo: 'Localizar se o bloqueio vem de ambiguidade externa ou de perfeccionismo interno.',
          pergunta_exemplo: 'O que está me travando agora: instrução vaga demais ou medo de entregar algo imperfeito?',
          perguntas_extras: [
            'Qual detalhe secundário está consumindo energia que deveria ir para o essencial?',
            'Que pergunta objetiva eu posso fazer para eliminar essa dúvida de vez?',
          ],
          evitar: 'Tentar refinar um detalhe pequeno enquanto o passo principal ainda não começou.',
        },
        {
          codigo: 'I',
          tituloCurto: 'I · Necessidade',
          etapa: 'I · Impacto e Necessidade',
          intensidade: 'Média',
          nivelNumerico: 2,
          objetivo: 'Reconhecer de forma racional o ganho de baixar a régua para o “suficiente”.',
          pergunta_exemplo: 'Quanto de energia eu poupo se aceitar uma versão 1 simples hoje e revisar só depois?',
          perguntas_extras: [
            'Se eu pedir esclarecimento por escrito agora, quanto tempo de desgaste eu elimino?',
            'Qual critério mínimo já resolve 80% do que é realmente necessário?',
          ],
          evitar: 'Usar a lógica para se cobrar ainda mais rigidez.',
        },
        {
          codigo: 'N',
          tituloCurto: 'N · Combinado',
          etapa: 'N · Novo Combinado',
          intensidade: 'Média',
          nivelNumerico: 2,
          objetivo: 'Fechar um plano objetivo de 2 ou 3 itens com critério explícito de término.',
          pergunta_exemplo: 'Qual é o meu critério objetivo de “pronto” hoje (máximo 3 pontos) para encerrar sem culpa?',
          perguntas_extras: [
            'Que mensagem direta posso enviar para confirmar o critério antes de gastar mais energia?',
            'Qual será o meu tempo máximo de revisão antes de dar por concluído?',
          ],
          evitar: 'Deixar a tarefa sem critério claro de finalização.',
        },
      ],
    },
  },
};

export function getProfiles(audience: AudienceMode): Record<DiscKey, DiscProfileData> {
  return PROFILES_BY_AUDIENCE[audience];
}

// Default export kept for backward compatibility (e.g., firestoreService fallback helpers)
export const DISC_PROFILES = PROFILES_BY_AUDIENCE.parents;

export const DIAGNOSTIC_QUESTIONS_BY_AUDIENCE: Record<AudienceMode, DiagnosticQuestion[]> = {
  parents: [
    {
      id: 'q1',
      contexto: 'Mudança de rotina',
      pergunta: 'Quando um plano muda ou é hora de encerrar uma atividade, como a pessoa reage?',
      opcoes: [
        {
          id: 'q1_d',
          profile: 'D',
          label: 'Resiste rápido e quer negociar o controle',
          detail: 'Responde firme, contesta a regra ou exige escolher como e quando vai parar.',
          scores: { D: 1, I: 0, S: 0, C: 0 },
        },
        {
          id: 'q1_i',
          profile: 'I',
          label: 'Tenta puxar conversa ou mudar o assunto',
          detail: 'Mostra algo novo, negocia com entusiasmo ou se distrai facilmente no meio da transição.',
          scores: { D: 0, I: 1, S: 0, C: 0 },
        },
        {
          id: 'q1_s',
          profile: 'S',
          label: 'Fica insegura, quieta ou pede mais tempo',
          detail: 'Sente desconforto com o imprevisto e precisa de acolhimento e aviso gradual para se adaptar.',
          scores: { D: 0, I: 0, S: 1, C: 0 },
        },
        {
          id: 'q1_c',
          profile: 'C',
          label: 'Pergunta o porquê e cobra o combinado exato',
          detail: 'Questiona a lógica da mudança e quer saber exatamente como o novo plano vai funcionar.',
          scores: { D: 0, I: 0, S: 0, C: 1 },
        },
      ],
    },
    {
      id: 'q2',
      contexto: 'Início de tarefas',
      pergunta: 'O que mais ajuda na hora de começar uma tarefa difícil (lição, rotina ou organização)?',
      opcoes: [
        {
          id: 'q2_d',
          profile: 'D',
          label: 'Ter escolha entre 2 opções e um desafio curto',
          detail: 'Engaja melhor quando sente autonomia e vê começo e fim rápidos.',
          scores: { D: 1, I: 0, S: 0, C: 0 },
        },
        {
          id: 'q2_i',
          profile: 'I',
          label: 'Fazer junto de forma leve, lúdica ou com estímulo',
          detail: 'Precisa de conexão, música, conversa inicial ou uma recompensa divertida à vista.',
          scores: { D: 0, I: 1, S: 0, C: 0 },
        },
        {
          id: 'q2_s',
          profile: 'S',
          label: 'Ter apoio calmo e começar pelo passo mais familiar',
          detail: 'Se destrava quando alguém começa ao lado sem pressa nem tom de cobrança.',
          scores: { D: 0, I: 0, S: 1, C: 0 },
        },
        {
          id: 'q2_c',
          profile: 'C',
          label: 'Receber um passo a passo claro e um exemplo pronto',
          detail: 'Precisa entender exatamente o critério de como fazer e quando estará finalizado.',
          scores: { D: 0, I: 0, S: 0, C: 1 },
        },
      ],
    },
    {
      id: 'q3',
      contexto: 'Estilo de comunicação',
      pergunta: 'Como a pessoa costuma se comunicar no dia a dia?',
      opcoes: [
        {
          id: 'q3_d',
          profile: 'D',
          label: 'Direta, intensa e sem rodeios',
          detail: 'Vai logo ao ponto, corta explicações longas e quer respostas objetivas.',
          scores: { D: 1, I: 0, S: 0, C: 0 },
        },
        {
          id: 'q3_i',
          profile: 'I',
          label: 'Expressiva, falante e cheia de histórias',
          detail: 'Pula de ideia em ideia, compartilha interesses com empolgação e busca atenção afetiva.',
          scores: { D: 0, I: 1, S: 0, C: 0 },
        },
        {
          id: 'q3_s',
          profile: 'S',
          label: 'Pausada, gentil e precisa de tempo para responder',
          detail: 'Fala com mais calma, evita conflitos e pode ficar em silêncio quando pressionada.',
          scores: { D: 0, I: 0, S: 1, C: 0 },
        },
        {
          id: 'q3_c',
          profile: 'C',
          label: 'Literal, detalhista e cheia de perguntas lógicas',
          detail: 'Nota contradições rapidamente e precisa que as falas sejam precisas e literais.',
          scores: { D: 0, I: 0, S: 0, C: 1 },
        },
      ],
    },
    {
      id: 'q4',
      contexto: 'Gatilho de frustração',
      pergunta: 'O que costuma gerar mais estresse, resistência ou início de sobrecarga?',
      opcoes: [
        {
          id: 'q4_d',
          profile: 'D',
          label: 'Sentir que está sendo controlada ou impedida de agir',
          detail: 'Ordens rígidas sem escolha, lentidão ou obstáculos imediatos geram irritação rápida.',
          scores: { D: 1, I: 0, S: 0, C: 0 },
        },
        {
          id: 'q4_i',
          profile: 'I',
          label: 'Tédio intenso, crítica fria ou sensação de rejeição',
          detail: 'Fica agitada ou desanimada quando se sente ignorada, criticada ou presa em algo monótono.',
          scores: { D: 0, I: 1, S: 0, C: 0 },
        },
        {
          id: 'q4_s',
          profile: 'S',
          label: 'Pressa, tom elevado ou mudanças sem aviso prévio',
          detail: 'Ambiente tenso, gritos ou imprevistos fazem a pessoa travar, chorar ou se fechar.',
          scores: { D: 0, I: 0, S: 1, C: 0 },
        },
        {
          id: 'q4_c',
          profile: 'C',
          label: 'Instruções vagas, desordem ou medo de errar',
          detail: 'Trava quando não entende a regra exata ou sente que o resultado não vai ficar perfeito.',
          scores: { D: 0, I: 0, S: 0, C: 1 },
        },
      ],
    },
    {
      id: 'q5',
      contexto: 'Foco e energia',
      pergunta: 'Como o ritmo de energia e atenção costuma aparecer durante o dia?',
      opcoes: [
        {
          id: 'q5_d',
          profile: 'D',
          label: 'Acelerado e focado em resolver ou conquistar',
          detail: 'Alta energia para o que desafia, mas perde a paciência rápido com processos lentos.',
          scores: { D: 1, I: 0, S: 0, C: 0 },
        },
        {
          id: 'q5_i',
          profile: 'I',
          label: 'Ondas de entusiasmo alto alternadas com dispersão',
          detail: 'Fica muito animada com novidades e pessoas, mas dispersa fácil quando o estímulo cai.',
          scores: { D: 0, I: 1, S: 0, C: 0 },
        },
        {
          id: 'q5_s',
          profile: 'S',
          label: 'Constante e sereno quando está em ambiente familiar',
          detail: 'Sustenta bem a rotina conhecida, mas cansa rápido em lugares muito barulhentos ou agitados.',
          scores: { D: 0, I: 0, S: 1, C: 0 },
        },
        {
          id: 'q5_c',
          profile: 'C',
          label: 'Concentrado e profundo em detalhes ou interesses específicos',
          detail: 'Mergulha fundo em sistemas, coleções, regras ou temas de interesse quando há silêncio.',
          scores: { D: 0, I: 0, S: 0, C: 1 },
        },
      ],
    },
    {
      id: 'q6',
      contexto: 'O que traz cooperação',
      pergunta: 'Em qual situação os combinados costumam funcionar melhor?',
      opcoes: [
        {
          id: 'q6_d',
          profile: 'D',
          label: 'Quando pode escolher entre opções claras e ver resultado rápido',
          detail: 'Coopera quando sente respeito à sua autonomia dentro de limites objetivos.',
          scores: { D: 1, I: 0, S: 0, C: 0 },
        },
        {
          id: 'q6_i',
          profile: 'I',
          label: 'Quando há acolhimento, humor leve e celebração das vitórias',
          detail: 'Coopera quando o vínculo está positivo e o combinado tem elementos envolventes.',
          scores: { D: 0, I: 1, S: 0, C: 0 },
        },
        {
          id: 'q6_s',
          profile: 'S',
          label: 'Quando o combinado é previsível, calmo e acompanhado de perto',
          detail: 'Coopera quando sabe exatamente o que esperar e sente apoio constante.',
          scores: { D: 0, I: 0, S: 1, C: 0 },
        },
        {
          id: 'q6_c',
          profile: 'C',
          label: 'Quando as regras fazem sentido lógico e estão escritas ou visuais',
          detail: 'Coopera quando os critérios são transparentes, coerentes e sem surpresas.',
          scores: { D: 0, I: 0, S: 0, C: 1 },
        },
      ],
    },
  ],

  self: [
    {
      id: 'q1',
      contexto: 'Mudança de planos',
      pergunta: 'Quando um imprevisto muda sua rotina ou interrompe algo que você estava fazendo, o que você sente primeiro?',
      opcoes: [
        {
          id: 'q1_d',
          profile: 'D',
          label: 'Irritação rápida e vontade de retomar o controle',
          detail: 'Sinto incômodo imediato com a perda de tempo e quero decidir logo o novo rumo.',
          scores: { D: 1, I: 0, S: 0, C: 0 },
        },
        {
          id: 'q1_i',
          profile: 'I',
          label: 'Agitação mental e tendência a me dispersar',
          detail: 'Minha mente dispara várias ideias ou acabo mudando de assunto para aliviar a quebra.',
          scores: { D: 0, I: 1, S: 0, C: 0 },
        },
        {
          id: 'q1_s',
          profile: 'S',
          label: 'Desconforto silencioso e vontade de desacelerar',
          detail: 'Preciso de um tempo quieto para absorver a mudança antes de conseguir seguir.',
          scores: { D: 0, I: 0, S: 1, C: 0 },
        },
        {
          id: 'q1_c',
          profile: 'C',
          label: 'Necessidade de entender a lógica e reorganizar o plano',
          detail: 'Quero saber exatamente por que mudou e como ficam os novos critérios.',
          scores: { D: 0, I: 0, S: 0, C: 1 },
        },
      ],
    },
    {
      id: 'q2',
      contexto: 'Início de tarefas',
      pergunta: 'O que mais te ajuda a sair da inércia e começar uma tarefa difícil?',
      opcoes: [
        {
          id: 'q2_d',
          profile: 'D',
          label: 'Um prazo curto, um desafio claro e liberdade para fazer do meu jeito',
          detail: 'Quando tenho autonomia e meta objetiva, consigo acelerar e resolver.',
          scores: { D: 1, I: 0, S: 0, C: 0 },
        },
        {
          id: 'q2_i',
          profile: 'I',
          label: 'Companhia (body doubling), música ou tornar o momento estimulante',
          detail: 'Começo muito mais fácil quando não estou completamente isolado ou entediado.',
          scores: { D: 0, I: 1, S: 0, C: 0 },
        },
        {
          id: 'q2_s',
          profile: 'S',
          label: 'Ambiente calmo, sem pressa externa e um primeiro passo bem simples',
          detail: 'Quando ninguém está me apressando, consigo entrar no ritmo com constância.',
          scores: { D: 0, I: 0, S: 1, C: 0 },
        },
        {
          id: 'q2_c',
          profile: 'C',
          label: 'Ter o critério de “pronto” escrito e um passo a passo lógico',
          detail: 'Quando elimino a ambiguidade, paro de travar e consigo executar com precisão.',
          scores: { D: 0, I: 0, S: 0, C: 1 },
        },
      ],
    },
    {
      id: 'q3',
      contexto: 'Comunicação',
      pergunta: 'Qual estilo de conversa funciona melhor para você no trabalho, estudo ou em casa?',
      opcoes: [
        {
          id: 'q3_d',
          profile: 'D',
          label: 'Direta ao ponto, sem rodeios e orientada a ação',
          detail: 'Prefiro mensagens objetivas com opções claras do que longas explicações.',
          scores: { D: 1, I: 0, S: 0, C: 0 },
        },
        {
          id: 'q3_i',
          profile: 'I',
          label: 'Espontânea, acolhedora e com espaço para trocar ideias',
          detail: 'Penso melhor conversando e me sinto bem quando o clima é leve e receptivo.',
          scores: { D: 0, I: 1, S: 0, C: 0 },
        },
        {
          id: 'q3_s',
          profile: 'S',
          label: 'Calma, respeitosa e com tempo para responder depois se precisar',
          detail: 'Prefiro não ser colocado contra a parede; elaboro melhor com tranquilidade.',
          scores: { D: 0, I: 0, S: 1, C: 0 },
        },
        {
          id: 'q3_c',
          profile: 'C',
          label: 'Literal, específica e de preferência por escrito',
          detail: 'Subtextos e frases vagas me cansam muito; prefiro clareza exata.',
          scores: { D: 0, I: 0, S: 0, C: 1 },
        },
      ],
    },
    {
      id: 'q4',
      contexto: 'Sinal de sobrecarga',
      pergunta: 'O que mais rapidamente drena sua bateria mental ou sensorial?',
      opcoes: [
        {
          id: 'q4_d',
          profile: 'D',
          label: 'Microgerenciamento, burocracia lenta ou sensação de impotência',
          detail: 'Fico tenso e impaciente quando tentam controlar cada detalhe do que faço.',
          scores: { D: 1, I: 0, S: 0, C: 0 },
        },
        {
          id: 'q4_i',
          profile: 'I',
          label: 'Rotina monótona demais ou sentir que desagradei / fui rejeitado',
          detail: 'Críticas frias ou falta de estímulo derrubam meu ânimo e foco muito rápido.',
          scores: { D: 0, I: 1, S: 0, C: 0 },
        },
        {
          id: 'q4_s',
          profile: 'S',
          label: 'Pressa constante, conflitos ou excesso de estímulo sem pausa',
          detail: 'Quando tudo fica agitado demais, sinto vontade de me calar e me afastar.',
          scores: { D: 0, I: 0, S: 1, C: 0 },
        },
        {
          id: 'q4_c',
          profile: 'C',
          label: 'Expectativas vagas, desorganização ou pressão para decidir sem dados',
          detail: 'Fico em paralisia por análise ou exaustão tentando evitar qualquer erro.',
          scores: { D: 0, I: 0, S: 0, C: 1 },
        },
      ],
    },
    {
      id: 'q5',
      contexto: 'Ritmo de energia',
      pergunta: 'Como você percebe seu próprio ritmo de foco e energia ao longo do dia?',
      opcoes: [
        {
          id: 'q5_d',
          profile: 'D',
          label: 'Intenso e focado em resolver metas concretas',
          detail: 'Vou com muita força até concluir, mas às vezes só noto o cansaço quando já passei do limite.',
          scores: { D: 1, I: 0, S: 0, C: 0 },
        },
        {
          id: 'q5_i',
          profile: 'I',
          label: 'Em ondas: picos altos de criatividade seguidos de queda de energia',
          detail: 'Quando algo me interessa, mergulho com tudo; quando esfria, fica muito difícil sustentar.',
          scores: { D: 0, I: 1, S: 0, C: 0 },
        },
        {
          id: 'q5_s',
          profile: 'S',
          label: 'Mais estável quando tenho rotina segura e pausas silenciosas',
          detail: 'Sustento bem meu ritmo em paz, mas interrupções bruscas me desgastam bastante.',
          scores: { D: 0, I: 0, S: 1, C: 0 },
        },
        {
          id: 'q5_c',
          profile: 'C',
          label: 'Foco profundo e analítico quando o ambiente está organizado',
          detail: 'Consigo mergulhar em detalhes complexos por horas quando tenho silêncio e clareza.',
          scores: { D: 0, I: 0, S: 0, C: 1 },
        },
      ],
    },
    {
      id: 'q6',
      contexto: 'Autocuidado e acordos',
      pergunta: 'Qual tipo de combinado funciona melhor para você sustentar no dia a dia?',
      opcoes: [
        {
          id: 'q6_d',
          profile: 'D',
          label: 'Metas curtas e objetivas em que eu decido a ordem',
          detail: 'Funciono melhor com poucas prioridades claras e autonomia na execução.',
          scores: { D: 1, I: 0, S: 0, C: 0 },
        },
        {
          id: 'q6_i',
          profile: 'I',
          label: 'Micro-passos flexíveis com recompensas leves e apoios visuais',
          detail: 'Preciso de variedade segura e pequenas vitórias para manter o engajamento.',
          scores: { D: 0, I: 1, S: 0, C: 0 },
        },
        {
          id: 'q6_s',
          profile: 'S',
          label: 'Rotinas gentis, previsíveis e com pausas de recuperação garantidas',
          detail: 'Me sinto bem quando o plano cabe na minha energia real sem pressa.',
          scores: { D: 0, I: 0, S: 1, C: 0 },
        },
        {
          id: 'q6_c',
          profile: 'C',
          label: 'Checklists objetivos com versão normal e versão “dia cansado”',
          detail: 'Funciono muito melhor quando sei exatamente o critério mínimo para considerar pronto.',
          scores: { D: 0, I: 0, S: 0, C: 1 },
        },
      ],
    },
  ],
};

export function getDiagnosticQuestions(audience: AudienceMode): DiagnosticQuestion[] {
  return DIAGNOSTIC_QUESTIONS_BY_AUDIENCE[audience];
}

// Default export kept for backward compatibility (option IDs q1_d..q6_c are identical across both audiences)
export const DIAGNOSTIC_QUESTIONS = DIAGNOSTIC_QUESTIONS_BY_AUDIENCE.parents;
