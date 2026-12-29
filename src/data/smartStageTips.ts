import { getProfiles } from './discSpinData';
import {
  AudienceMode,
  ContextualSmartTip,
  DiscKey,
  NeuroLens,
  SmartStageTip,
  SpinCode,
} from '../types';

export const SMART_STAGE_TIPS_BY_AUDIENCE: Record<
  AudienceMode,
  Record<DiscKey, Record<SpinCode, SmartStageTip>>
> = {
  parents: {
    D: {
      S: {
        tomDeVoz:
          'Calmo, breve e objetivo. Mostre respeito ao que a pessoa está fazendo antes de propor qualquer transição.',
        aberturaSugerida:
          '{{saudacao}}vi que você está focado aqui ({{contexto}}). Quero só confirmar em 1 minuto como está sua energia para o próximo combinado.',
        trocaDeLinguagem: {
          evitarFrase: 'Para tudo agora e vem fazer o que eu estou mandando!',
          usarFrase: 'Em 5 minutos vamos trocar de atividade. Você prefere encerrar agora ou quando o timer tocar?',
        },
        palavrasChave: ['escolha', 'combinado', 'autonomia', 'claro'],
        sinalDeAjuste:
          'Se houver tensão corporal ou resposta atravessada, reduza ainda mais a fala e passe direto para uma escolha simples.',
      },
      P: {
        tomDeVoz:
          'Firme e colaborativo, focado no obstáculo prático e nunca em julgar o caráter ou rotular como birra.',
        aberturaSugerida:
          '{{saudacao}}quero resolver isso junto com você no {{contexto}}: qual parte exata está te travando agora?',
        trocaDeLinguagem: {
          evitarFrase: 'Por que você sempre faz drama e nunca colabora?',
          usarFrase: 'Qual pedaço dessa tarefa está te irritando mais agora para a gente destravar primeiro?',
        },
        palavrasChave: ['obstáculo', 'resolver juntos', 'objetivo', 'justo'],
        sinalDeAjuste:
          'Quando a pessoa nomear o incômodo concreto (ex.: barulho, tempo ou cansaço), valide imediatamente antes de propor solução.',
      },
      I: {
        tomDeVoz:
          'Sereno e respeitoso, mostrando que o ajuste devolve controle e tempo livre mais rápido.',
        aberturaSugerida:
          'Se a gente ajustar isso agora no {{contexto}}, você ganha tempo livre mais cedo e sem discussão — o que você precisa para começar?',
        trocaDeLinguagem: {
          evitarFrase: 'Se você não fizer agora, vai ficar sem nada e vai se arrepender!',
          usarFrase: 'O que te ajuda a retomar o controle agora: 5 minutos de pausa ou ajuda só no primeiro passo?',
        },
        palavrasChave: ['controle', 'espaço', 'tempo livre', 'respeito'],
        sinalDeAjuste:
          'Evite ameaças ou disputas de poder; assim que a pessoa aceitar um ponto de apoio, avance para o combinado.',
      },
      N: {
        tomDeVoz:
          'Claro e resolutivo, fechando o combinado com 2 opções reais dentro do limite combinado.',
        aberturaSugerida:
          'Combinado direto para {{contexto}}: você prefere começar pela parte 1 agora ou logo depois de beber água?',
        trocaDeLinguagem: {
          evitarFrase: 'Faz tudo do jeito que eu falei e sem reclamar.',
          usarFrase: 'Você escolhe a ordem dessas duas partes e eu só aviso quando faltarem 2 minutos — fechado?',
        },
        palavrasChave: ['opção A ou B', 'fechado', 'primeiro passo', 'prazo visual'],
        sinalDeAjuste:
          'Depois de fechar o acordo, cumpra exatamente a sua parte (sem acrescentar cobranças extras no meio).',
      },
    },

    I: {
      S: {
        tomDeVoz:
          'Caloroso, interessado e leve. Crie conexão primeiro antes de introduzir a demanda.',
        aberturaSugerida:
          '{{saudacao}}me conta rapidinho o que mais chamou sua atenção hoje antes de a gente organizar {{contexto}}.',
        trocaDeLinguagem: {
          evitarFrase: 'Para de falar disso e presta atenção na lista de obrigações!',
          usarFrase: 'Adorei saber disso! Vamos pausar aqui e dar um passo rapidinho juntos no nosso combinado?',
        },
        palavrasChave: ['juntos', 'ideia', 'energia', 'leve'],
        sinalDeAjuste:
          'Use um gancho do que a pessoa acabou de contar para fazer uma ponte gentil até a atividade, sem cortes frios.',
      },
      P: {
        tomDeVoz:
          'Empático e construtivo, enquadrando o travamento como cansaço ou excesso de estímulo — nunca como defeito pessoal.',
        aberturaSugerida:
          'Aqui no {{contexto}}, qual pedacinho está parecendo mais chato ou puxando sua atenção para longe?',
        trocaDeLinguagem: {
          evitarFrase: 'Você vive no mundo da lua e nunca termina nada!',
          usarFrase: 'Essa parte está grande demais de uma vez — qual pedacinho pequeno fica mais leve para começar?',
        },
        palavrasChave: ['pedacinho', 'atenção', 'leveza', 'apoio'],
        sinalDeAjuste:
          'Se notar chateação ou sensação de rejeição, reforce o afeto na hora e tire o foco de erros passados.',
      },
      I: {
        tomDeVoz:
          'Breve e encorajador. Mostre apoio prático sem estender cobranças ou previsões negativas.',
        aberturaSugerida:
          'Para deixar {{contexto}} mais tranquilo, ajuda se eu ficar do seu lado nos primeiros 5 minutos?',
        trocaDeLinguagem: {
          evitarFrase: 'Se você continuar se distraindo assim, vai dar tudo errado depois.',
          usarFrase: 'Com companhia ou uma música leve, fica mais fácil destravar esse comecinho?',
        },
        palavrasChave: ['companhia', 'destravar', 'ritmo leve', 'apoio'],
        sinalDeAjuste:
          'Mantenha esta conversa curta (1 pergunta gentil) e migre rapidamente para um combinado visual e estimulante.',
      },
      N: {
        tomDeVoz:
          'Animado e concreto, combinando um micro-bloco curto com celebração ou atividade legal logo depois.',
        aberturaSugerida:
          'Que tal a gente fazer só esse bloco de 10 minutos no {{contexto}} e depois você escolhe a próxima atividade?',
        trocaDeLinguagem: {
          evitarFrase: 'Só sai daqui quando terminar tudo perfeito.',
          usarFrase: 'Vamos marcar esses 2 primeiros itens no checklist agora e comemorar quando acabar esse bloco?',
        },
        palavrasChave: ['bloco curto', 'checklist', 'vitória', 'próximo passo'],
        sinalDeAjuste:
          'Reconheça na hora cada pequeno avanço — o reforço positivo imediato sustenta o engajamento.',
      },
    },

    S: {
      S: {
        tomDeVoz:
          'Baixo, acolhedor e sem pressa. Dê tempo de silêncio para a pessoa processar antes de responder.',
        aberturaSugerida:
          '{{saudacao}}sem pressa nenhuma — como você está se sentindo agora no {{contexto}}?',
        trocaDeLinguagem: {
          evitarFrase: 'Anda logo, estamos atrasados, responde rápido!',
          usarFrase: 'Estou aqui com você com calma. O ambiente está confortável ou tem algo incomodando?',
        },
        palavrasChave: ['calma', 'sem pressa', 'seguro', 'conforto'],
        sinalDeAjuste:
          'Se a pessoa ficar em silêncio ou abaixar o olhar, aguarde 5 a 10 segundos sem repetir a pergunta com urgência.',
      },
      P: {
        tomDeVoz:
          'Delicado e seguro, deixando claro que pedir ajuda ou sentir medo de errar é totalmente bem-vindo.',
        aberturaSugerida:
          'Olhando para {{contexto}}, tem alguma mudança ou parte que está deixando você inseguro?',
        trocaDeLinguagem: {
          evitarFrase: 'Não tem motivo para ter medo disso, todo mundo faz!',
          usarFrase: 'Se quiser, pode só apontar qual parte está mais difícil hoje — a gente olha juntos.',
        },
        palavrasChave: ['insegurança', 'passo a passo', 'juntos', 'cuidado'],
        sinalDeAjuste:
          'Se houver sinais de fechamento (shutdown), não force explicações verbais — ofereça opções simples de apontar ou sinalizar.',
      },
      I: {
        tomDeVoz:
          'Tranquilizador e previsível, garantindo apoio constante sem gerar alarme.',
        aberturaSugerida:
          'Para você se sentir tranquilo no {{contexto}}, prefere que eu faça o primeiro passo junto com você?',
        trocaDeLinguagem: {
          evitarFrase: 'Você precisa se virar sozinho de uma vez para aprender.',
          usarFrase: 'Se a gente olhar o roteiro antes e eu ficar por perto no começo, fica mais seguro?',
        },
        palavrasChave: ['apoio', 'previsível', 'ao seu lado', 'tranquilidade'],
        sinalDeAjuste:
          'Confirme o que permanece igual na rotina — previsibilidade reduz rapidamente a ansiedade.',
      },
      N: {
        tomDeVoz:
          'Sereno e estruturado em pequenos passos previsíveis (“primeiro isso, depois descanso”).',
        aberturaSugerida:
          'Combinado calmo para {{contexto}}: primeiro fazemos a parte 1 juntos e depois você tem 10 minutos de pausa tranquila.',
        trocaDeLinguagem: {
          evitarFrase: 'Depois a gente vê como faz o resto.',
          usarFrase: 'Vamos anotar “primeiro X, depois Y” para ficar bem previsível e sem surpresas?',
        },
        palavrasChave: ['primeiro / depois', 'pausa garantida', 'previsibilidade', 'constância'],
        sinalDeAjuste:
          'Mantenha o combinado estável e avise com antecedência gentil quando faltar pouco para a transição.',
      },
    },

    C: {
      S: {
        tomDeVoz:
          'Claro, literal e organizado. Evite metáforas, ironias ou perguntas abertas demais.',
        aberturaSugerida:
          '{{saudacao}}vamos olhar com clareza o {{contexto}}: o que já está definido e qual instrução ainda está confusa?',
        trocaDeLinguagem: {
          evitarFrase: 'Dá um jeito nisso aí e faz direito.',
          usarFrase: 'Os 3 itens de hoje são estes aqui. Qual deles ainda precisa de uma explicação mais clara?',
        },
        palavrasChave: ['clareza', 'critério', 'passo a passo', 'lógica'],
        sinalDeAjuste:
          'Sempre que possível, apoie a fala com algo visual (papel, lista curta ou exemplo concreto).',
      },
      P: {
        tomDeVoz:
          'Respeitoso e lógico, investigando se o bloqueio é falta de regra clara ou perfeccionismo.',
        aberturaSugerida:
          'Aqui no {{contexto}}, você travou porque faltou um critério exato ou porque parece que precisa ficar perfeito?',
        trocaDeLinguagem: {
          evitarFrase: 'Isso é besteira, faz de qualquer jeito logo!',
          usarFrase: 'Entendi sua dúvida. Qual regra ou detalhe específico não está fazendo sentido agora?',
        },
        palavrasChave: ['detalhe', 'critério', 'regra', 'suficiente'],
        sinalDeAjuste:
          'Nunca responda “porque eu mandei”; uma justificativa lógica de 1 frase reduz enormemente o atrito.',
      },
      I: {
        tomDeVoz:
          'Objetivo e aliviador, mostrando logicamente por que uma versão simples preserva energia.',
        aberturaSugerida:
          'Se a gente combinar que hoje o critério de sucesso no {{contexto}} é só a versão simples, economizamos bastante cansaço — concorda?',
        trocaDeLinguagem: {
          evitarFrase: 'Você demora demais por causa desse perfeccionismo.',
          usarFrase: 'Definindo 3 critérios simples de conclusão, fica mais claro quando já está pronto?',
        },
        palavrasChave: ['versão simples', 'economia de energia', 'objetivo', 'conclusão'],
        sinalDeAjuste:
          'Validar a precisão da pessoa antes de simplificar a tarefa evita defensividade.',
      },
      N: {
        tomDeVoz:
          'Preciso e verificável, deixando explícito o começo, os critérios e o sinal de término.',
        aberturaSugerida:
          'Plano objetivo para {{contexto}}: fazemos estes 3 itens em rascunho e encerramos assim que o item 3 acabar.',
        trocaDeLinguagem: {
          evitarFrase: 'Vai fazendo aí que depois eu vejo se está bom.',
          usarFrase: 'Combinado verificável: quando esses 2 pontos estiverem feitos, a tarefa está 100% concluída.',
        },
        palavrasChave: ['critério de pronto', 'lista curta', 'previsível', 'coerência'],
        sinalDeAjuste:
          'Respeite o critério combinado ao final — mudar a régua depois quebra a confiança.',
      },
    },
  },

  self: {
    D: {
      S: {
        tomDeVoz:
          'Direto e honesto consigo mesmo. Cheque fatos e energia em 30 segundos sem se cobrar perfeição.',
        aberturaSugerida:
          'Check rápido para {{contexto}}: de 0 a 10, quanto de bateria real eu tenho agora e qual é a única prioridade?',
        trocaDeLinguagem: {
          evitarFrase: 'Tenho que dar conta de tudo hoje custe o que custar.',
          usarFrase: 'Qual é a única entrega que realmente destrava meu dia hoje e o que pode esperar?',
        },
        palavrasChave: ['prioridade única', 'bateria real', 'autonomia', 'foco'],
        sinalDeAjuste:
          'Se notar tensão física ou impaciência alta, faça uma pausa curta de 5 minutos antes de responder mensagens ou decidir.',
      },
      P: {
        tomDeVoz:
          'Objetivo e sem autocrítica destrutiva: foque no gargalo do ambiente ou da tarefa.',
        aberturaSugerida:
          'O que exatamente está travando {{contexto}} agora: excesso de demanda, barulho ou falta de clareza?',
        trocaDeLinguagem: {
          evitarFrase: 'Estou irritado porque ninguém faz nada direito.',
          usarFrase: 'O que exatamente está consumindo minha paciência agora e está sob meu controle ajustar?',
        },
        palavrasChave: ['gargalo', 'limite', 'clareza', 'ajuste'],
        sinalDeAjuste:
          'Separe o problema prático da sensação de urgência — nem tudo precisa ser resolvido neste minuto.',
      },
      I: {
        tomDeVoz:
          'Estratégico e protetor da sua energia: negociar limite agora evita burnout depois.',
        aberturaSugerida:
          'Se eu não ajustar esse limite em {{contexto}} agora, vou chegar esgotado no fim do dia — qual ajuste protege minha energia?',
        trocaDeLinguagem: {
          evitarFrase: 'Vou engolir isso e forçar até acabar tudo.',
          usarFrase: 'Preciso de 10 minutos para me reorganizar e já retorno com uma posição objetiva.',
        },
        palavrasChave: ['limite saudável', 'proteção de energia', 'decisão consciente'],
        sinalDeAjuste:
          'Trate a pausa estratégica como parte do seu resultado, não como perda de tempo.',
      },
      N: {
        tomDeVoz:
          'Curto, executável e com autonomia preservada.',
        aberturaSugerida:
          'Meu combinado prático para {{contexto}}: 1 sprint curto de 15 minutos na prioridade 1 e depois pausa obrigatória.',
        trocaDeLinguagem: {
          evitarFrase: 'Vou zerar toda a minha lista hoje sem parar.',
          usarFrase: 'Vou concluir só este primeiro bloco agora e reavaliar minha energia ao terminar.',
        },
        palavrasChave: ['sprint curto', 'decisão', 'pausa prevista', 'essencial'],
        sinalDeAjuste:
          'Se o ritmo acelerar demais, corte uma tarefa secundária imediatamente para manter o controle.',
      },
    },

    I: {
      S: {
        tomDeVoz:
          'Gentil e curioso, observando se sua mente precisa de estímulo ou de silêncio.',
        aberturaSugerida:
          'Check leve para {{contexto}}: minha cabeça precisa de estímulo para engrenar ou de silêncio para fechar abas?',
        trocaDeLinguagem: {
          evitarFrase: 'Já perdi tempo demais hoje, sou muito desorganizado.',
          usarFrase: 'Minha mente está cheia de ideias agora — vou anotar tudo num papel para escolher só 1 passo.',
        },
        palavrasChave: ['curiosidade', 'leveza', 'despejo mental', 'ritmo'],
        sinalDeAjuste:
          'Se estiver vindo autocrítica pesada, respire e lembre que função executiva oscila com energia e estímulo.',
      },
      P: {
        tomDeVoz:
          'Acolhedor e prático, enxergando a barreira de início como fricção executiva (não preguiça).',
        aberturaSugerida:
          'Qual parte de {{contexto}} está parecendo chata, solitária ou grande demais para dar o primeiro passo?',
        trocaDeLinguagem: {
          evitarFrase: 'Por que eu não consigo fazer coisas simples como todo mundo?',
          usarFrase: 'Qual atrito está me travando no começo e que apoio externo torna isso mais leve?',
        },
        palavrasChave: ['inércia', 'apoio externo', 'micro-passo', 'sem culpa'],
        sinalDeAjuste:
          'Se o peso vier de medo de crítica ou rejeição, valide seu valor antes de voltar para a tarefa.',
      },
      I: {
        tomDeVoz:
          'Leve e voltado para alívio imediato, sem remoer atrasos.',
        aberturaSugerida:
          'O que deixa {{contexto}} mais possível agora: body doubling, uma playlist ou dividir em 5 minutos?',
        trocaDeLinguagem: {
          evitarFrase: 'Se eu não resolver tudo agora, vai virar uma bola de neve horrível.',
          usarFrase: 'Cinco minutos de movimento leve já quebram a paralisia — qual apoio vou usar?',
        },
        palavrasChave: ['body doubling', 'estímulo positivo', '5 minutos', 'alívio'],
        sinalDeAjuste:
          'Não prolongue o diagnóstico do problema; escolha 1 recurso prazeroso de apoio e teste na hora.',
      },
      N: {
        tomDeVoz:
          'Encorajador e visual, conectando o micro-passo a uma pequena recompensa real.',
        aberturaSugerida:
          'Combinado comigo para {{contexto}}: faço só 10 minutos com timer visível e depois me dou uma pausa gostosa.',
        trocaDeLinguagem: {
          evitarFrase: 'Só posso descansar quando terminar tudo.',
          usarFrase: 'Vou riscar apenas esses 2 micro-itens agora e celebrar esse avanço.',
        },
        palavrasChave: ['recompensa', 'timer visual', 'vitória pequena', 'gentileza'],
        sinalDeAjuste:
          'Antes de aceitar novos convites ou tarefas de terceiros, combine consigo mesmo esperar algumas horas para responder.',
      },
    },

    S: {
      S: {
        tomDeVoz:
          'Sereno, paciente e respeitoso com seus sinais físicos e sensoriais.',
        aberturaSugerida:
          'Pausa de cuidado em {{contexto}}: meu corpo está tranquilo ou precisando reduzir luz, som e pressa?',
        trocaDeLinguagem: {
          evitarFrase: 'Eu deveria aguentar o ritmo dos outros sem reclamar.',
          usarFrase: 'Meu sistema nervoso funciona melhor com calma — o que preciso ajustar no ambiente agora?',
        },
        palavrasChave: ['calma', 'conforto sensorial', 'tempo', 'chão'],
        sinalDeAjuste:
          'Se sentir nevoeiro mental ou vontade de se calar, priorize descanso sensorial antes de qualquer decisão.',
      },
      P: {
        tomDeVoz:
          'Acolhedor e claro, reconhecendo onde sua previsibilidade foi quebrada.',
        aberturaSugerida:
          'Em {{contexto}}, qual mudança brusca ou expectativa externa está pesando no meu bem-estar agora?',
        trocaDeLinguagem: {
          evitarFrase: 'Vou dizer sim logo para evitar qualquer desconforto.',
          usarFrase: 'Isso está acima da minha energia hoje — como posso comunicar meu limite com gentileza?',
        },
        palavrasChave: ['previsibilidade', 'limite gentil', 'transição', 'segurança'],
        sinalDeAjuste:
          'Respeite seu direito de não responder na hora — pedir tempo não é falta de educação.',
      },
      I: {
        tomDeVoz:
          'Calmante e prático, focando no que devolve estabilidade sem gerar medo.',
        aberturaSugerida:
          'Qual ajuste suave em {{contexto}} me devolve paz para seguir no meu ritmo?',
        trocaDeLinguagem: {
          evitarFrase: 'Se eu pedir prazo ou ajuda, vão ficar chateados comigo.',
          usarFrase: 'Pedir tempo agora me permite entregar com qualidade e preservar minha saúde.',
        },
        palavrasChave: ['ritmo sustentável', 'apoio seguro', 'pausa legítima'],
        sinalDeAjuste:
          'Retome uma âncora conhecida da sua rotina para sinalizar segurança ao corpo.',
      },
      N: {
        tomDeVoz:
          'Suave e previsível, com início e fim claros.',
        aberturaSugerida:
          'Combinado gentil para {{contexto}}: faço apenas o passo 1 no meu tempo e garanto 15 minutos de silêncio depois.',
        trocaDeLinguagem: {
          evitarFrase: 'Vou tentar mudar tudo de uma vez amanhã.',
          usarFrase: 'Vou enviar esta mensagem calma pedindo prazo: “Vou avaliar com cuidado e te retorno amanhã.”',
        },
        palavrasChave: ['passo 1', 'pausa garantida', 'mensagem pronta', 'constância'],
        sinalDeAjuste:
          'Proteja a transição ao encerrar a tarefa com um ritual pequeno que sinalize descanso.',
      },
    },

    C: {
      S: {
        tomDeVoz:
          'Claro, estruturado e livre de ruído. Coloque os fatos fora da cabeça.',
        aberturaSugerida:
          'Mapeamento objetivo de {{contexto}}: quais são os 3 fatos concretos e o que ainda está ambíguo?',
        trocaDeLinguagem: {
          evitarFrase: 'Preciso analisar todos os cenários possíveis antes de começar.',
          usarFrase: 'O que eu já sei de concreto agora e qual é a única dúvida que realmente precisa ser esclarecida?',
        },
        palavrasChave: ['fatos', 'critério claro', 'por escrito', 'essencial'],
        sinalDeAjuste:
          'Se perceber pensamento em loop, passe imediatamente para uma lista de no máximo 3 linhas no papel.',
      },
      P: {
        tomDeVoz:
          'Analítico e compassivo, distinguindo falta de informação real de perfeccionismo.',
        aberturaSugerida:
          'Em {{contexto}}, estou travado por falta de instrução objetiva ou porque subi demais a régua de perfeição?',
        trocaDeLinguagem: {
          evitarFrase: 'Se não ficar impecável, nem vale a pena começar.',
          usarFrase: 'Qual é a versão mínima funcional que já resolve o objetivo principal hoje?',
        },
        palavrasChave: ['versão 1', 'perfeccionismo', 'clareza', 'objetivo'],
        sinalDeAjuste:
          'Quando uma instrução externa estiver vaga, escreva 1 pergunta direta para confirmar o critério.',
      },
      I: {
        tomDeVoz:
          'Lógico e tranquilizador, mostrando o ganho real de proteger sua energia mental.',
        aberturaSugerida:
          'Quanto desgaste eu elimino em {{contexto}} se aceitar o “bom o suficiente” hoje e revisar só o essencial?',
        trocaDeLinguagem: {
          evitarFrase: 'Preciso revisar mais uma vez só para ter 100% de certeza.',
          usarFrase: 'Esses 3 critérios já cobrem o essencial — continuar refinando agora só drena minha bateria.',
        },
        palavrasChave: ['suficiente', 'energia mental', 'custo-benefício', 'foco'],
        sinalDeAjuste:
          'Defina um limite claro de tempo para pesquisa ou revisão antes de começar.',
      },
      N: {
        tomDeVoz:
          'Objetivo, verificável e com critério explícito de conclusão.',
        aberturaSugerida:
          'Combinado verificável para {{contexto}}: faço o rascunho em 3 tópicos e dou por concluído ao terminar o 3º.',
        trocaDeLinguagem: {
          evitarFrase: 'Vou trabalhar nisso até achar que está perfeito.',
          usarFrase: 'Critério de pronto de hoje: 2 itens essenciais entregues no modo economia de bateria.',
        },
        palavrasChave: ['critério de pronto', 'rascunho', '3 pontos', 'encerramento'],
        sinalDeAjuste:
          'Ao atingir o critério combinado, feche a atividade imediatamente para treinar o senso de conclusão.',
      },
    },
  },
};

interface ContextualTipParams {
  audienceMode: AudienceMode;
  neuroLens: NeuroLens;
  profileKey: DiscKey;
  stageCode: SpinCode;
  personName: string;
  contextLabel: string;
  selectedQuestionsCount: number;
  hasCustomQuestion: boolean;
}

export function getContextualSmartTip({
  audienceMode,
  neuroLens,
  profileKey,
  stageCode,
  personName,
  contextLabel,
  selectedQuestionsCount,
  hasCustomQuestion,
}: ContextualTipParams): ContextualSmartTip {
  const base = SMART_STAGE_TIPS_BY_AUDIENCE[audienceMode][profileKey][stageCode];
  const profile = getProfiles(audienceMode)[profileKey];
  const stageMeta = profile.etapas.find((e) => e.codigo === stageCode);
  const lensInfo = profile.lentes[neuroLens];

  const cleanName = personName.trim();
  const cleanContext = contextLabel.trim();

  const saudacao = cleanName ? `${cleanName}, ` : '';
  const contextoText =
    cleanContext ||
    (audienceMode === 'parents' ? 'neste momento da rotina' : 'nesta atividade');

  const aberturaSugerida = base.aberturaSugerida
    .replaceAll('{{saudacao}}', saudacao)
    .replaceAll('{{contexto}}', contextoText);

  let alertaContexto: string | null = null;
  if (selectedQuestionsCount === 0 && !hasCustomQuestion) {
    alertaContexto =
      'Nenhuma pergunta ou fala selecionada nesta etapa. Marque ao menos 1 sugestão ou copie a frase recomendada abaixo.';
  } else if (stageMeta && stageMeta.nivelNumerico === 1 && selectedQuestionsCount >= 3) {
    alertaContexto = `Para o perfil ${profile.nomeCurto}, esta etapa pede intensidade baixa (${selectedQuestionsCount} itens marcados). Mantenha curto para evitar sobrecarga ou cansaço.`;
  } else if (neuroLens !== 'geral') {
    alertaContexto = `Lente ${neuroLens.toUpperCase()}: ${lensInfo.focoPrincipal}`;
  }

  return {
    ...base,
    aberturaSugerida,
    alertaContexto,
  };
}
