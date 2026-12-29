
'use strict';
const sources={"idle_loop":"/clara/studio-idle_loop.webm","welcome_in":"/clara/studio-welcome_in.webm","welcome_out":"/clara/studio-welcome_out.webm","listening_in":"/clara/studio-listening_in.webm","listening_loop":"/clara/studio-listening_loop.webm","listening_out":"/clara/studio-listening_out.webm","explaining_in":"/clara/studio-explaining_in.webm","explaining_loop":"/clara/studio-explaining_loop.webm","explaining_out":"/clara/studio-explaining_out.webm"};
const calibration={
  "fps": 24,
  "crossfade": {
    "enabled": true,
    "fadeIn": 500,
    "fadeOut": 500,
    "fadeHold": 0,
    "fadeLoop": 0,
    "fadeListenIn": 500,
    "fadeListenLoop": 0,
    "fadeListenRepeat": 0,
    "fadeListenReturn": 0,
    "fadeListenOut": 500,
    "fadeExplainIn": 500,
    "fadeExplainLoop": 0,
    "fadeExplainRepeat": 0,
    "fadeExplainReturn": 0,
    "fadeExplainOut": 500
  },
  "linked": true,
  "clips": {
    "idle_loop": {
      "first_frame": 0,
      "last_frame_inclusive": 144,
      "start_seconds": 0,
      "end_seconds_exclusive": 6.041666666666667,
      "geometry": {
        "z": 116,
        "x": 0,
        "y": 48
      }
    },
    "welcome_in": {
      "first_frame": 2,
      "last_frame_inclusive": 72,
      "start_seconds": 0.08333333333333333,
      "end_seconds_exclusive": 3.0416666666666665,
      "geometry": {
        "z": 100,
        "x": 0,
        "y": 0
      }
    },
    "welcome_out": {
      "first_frame": 0,
      "last_frame_inclusive": 70,
      "start_seconds": 0,
      "end_seconds_exclusive": 2.9583333333333335,
      "geometry": {
        "z": 100,
        "x": 0,
        "y": 0
      }
    },
    "listening_in": {
      "first_frame": 18,
      "last_frame_inclusive": 72,
      "start_seconds": 0.75,
      "end_seconds_exclusive": 3.0416666666666665,
      "geometry": {
        "z": 116,
        "x": 0,
        "y": 48
      }
    },
    "listening_loop": {
      "first_frame": 0,
      "last_frame_inclusive": 144,
      "start_seconds": 0,
      "end_seconds_exclusive": 6.041666666666667,
      "geometry": {
        "z": 116,
        "x": 0,
        "y": 48
      }
    },
    "listening_out": {
      "first_frame": 0,
      "last_frame_inclusive": 54,
      "start_seconds": 0,
      "end_seconds_exclusive": 2.2916666666666665,
      "geometry": {
        "z": 116,
        "x": 0,
        "y": 48
      }
    },
    "explaining_in": {
      "first_frame": 16,
      "last_frame_inclusive": 72,
      "start_seconds": 0.6666666666666666,
      "end_seconds_exclusive": 3.0416666666666665,
      "geometry": {
        "z": 100.5,
        "x": 0,
        "y": 0
      }
    },
    "explaining_loop": {
      "first_frame": 0,
      "last_frame_inclusive": 144,
      "start_seconds": 0,
      "end_seconds_exclusive": 6.041666666666667,
      "geometry": {
        "z": 100,
        "x": 0,
        "y": 0
      }
    },
    "explaining_out": {
      "first_frame": 0,
      "last_frame_inclusive": 56,
      "start_seconds": 0,
      "end_seconds_exclusive": 2.375,
      "geometry": {
        "z": 100,
        "x": 0,
        "y": 0
      }
    }
  }
};
const $=id=>document.getElementById(id);
const ui={
pt:{local:'Simulação local',eyebrow:'Consultoria de aplicações',title:'Converse com a Clara.',subtitle:'Explore a tecnologia ConnSensy e encontre a solução para sua aplicação.',reset:'↻  Nova conversa',role:'Consultora virtual ConnSensy',identity:'Tecnologia de vento, com orientação humana.',virtual:'Personagem virtual · respostas simuladas',pause:'Pausar animação',resume:'Ativar animação',chat:'Conversa com a Clara',chatSub:'Consultora de aplicações e tecnologia',contact:'Falar com a equipe',typing:'Clara está preparando a resposta…',notice:'Modo demonstração · somente dados fictícios',enter:'Enter para enviar',animationTest:'Teste de comportamento',calibration:'Calibração Rev. 4.0',idle:'Idle',welcome:'Welcome',listen:'Listening',explain:'Explaining',lead:'Resumo do potencial lead',export:'Exportar lead (JSON)',leadNote:'Apenas em memória; nada enviado.',footer:'ConnSensy · Clara Studio V27.0 · Ambiente de desenvolvimento, não conectado ao site público.',contactTitle:'Vamos conversar sobre seu projeto?',contactCopy:'Se desejar, registre seus dados para simular o encaminhamento à equipe ConnSensy. Use dados de teste; nada será enviado.',name:'Nome',company:'Empresa (opcional)',email:'E-mail',consent:'Concordo em registrar estes dados nesta simulação local.',cancel:'Cancelar',save:'Registrar lead de teste',placeholder:'Conte-me sobre sua aplicação…',visitor:'Você',greeting:'Olá! Sou a Clara, consultora virtual da ConnSensy.\n\nPosso ajudar você a conhecer nosso anemômetro ultrassônico e explorar como medir o vento na sua operação. O que gostaria de saber?',idleLabel:'À disposição',welcomeLabel:'Boas-vindas',listeningLabel:'Ouvindo você',explainingLabel:'Explicando',paused:'Animação pausada',loading:'Preparando…',videoError:'Vídeo indisponível',queue:'Próximo:',application:'Aplicação',need:'Necessidade',interface:'Interface',quantity:'Quantidade / escala',leadContact:'Contato',leadCompany:'Empresa',initial:'Sem dados',identified:'Em qualificação',registered:'Lead de teste registrado',none:'—',saved:'O contato de teste foi registrado nesta sessão. Em uma versão integrada, a equipe poderia receber o contexto do seu projeto. Por enquanto, nada foi enviado. Quer explorar mais algum aspecto?',contactAsk:'Posso registrar um contato de teste para a equipe avaliar sua aplicação. Não há transmissão de dados nesta revisão.',skip:'Continuar sem contato',product:'Conhecer o anemômetro',applications:'Ver aplicações',tech:'Especificações técnicas',partner:'Parcerias / OEM',team:'Contato técnico',more:'Quero saber mais',crane:'Guindastes / construção',agro:'Pulverização agrícola',port:'Portos / terminais',wind:'Parques eólicos',other:'Outra aplicação',safe:'Segurança operacional',data:'Monitoramento de dados',integrate:'Integração OEM',research:'Pesquisa / avaliação',rs:'RS-485',can:'CAN',define:'A definir',pilot:'Piloto (1–5)',series:'Série (6–50)',scale:'Escala (mais de 50)',later:'Ainda não definido'},
en:{local:'Local simulation',eyebrow:'Application consulting',title:'Talk to Clara.',subtitle:'Explore ConnSensy technology and find a solution for your application.',reset:'↻  New conversation',role:'ConnSensy virtual consultant',identity:'Wind technology, with a human touch.',virtual:'Virtual character · simulated responses',pause:'Pause animation',resume:'Enable animation',chat:'Talk with Clara',chatSub:'Applications and technology consultant',contact:'Talk to our team',typing:'Clara is preparing a response…',notice:'Demo mode · no data transmission',enter:'Enter to send',animationTest:'Behavior test',calibration:'Calibration Rev. 4.0',idle:'Idle',welcome:'Welcome',listen:'Listening',explain:'Explaining',lead:'Potential lead summary',export:'Export lead (JSON)',leadNote:'In memory only; nothing sent.',footer:'ConnSensy · Clara Studio V27.0 · Development environment, not connected to the public website.',contactTitle:'Let’s talk about your project?',contactCopy:'If you wish, enter contact details to simulate a handoff to the ConnSensy team. Use test data; nothing is sent.',name:'Name',company:'Company (optional)',email:'Email',consent:'I agree to record these details in this local simulation.',cancel:'Cancel',save:'Record test lead',placeholder:'Tell me about your application…',visitor:'You',greeting:'Hello! I’m Clara, ConnSensy’s virtual consultant.\n\nI can help you explore our ultrasonic anemometer and how wind measurement could support your operation. What would you like to know?',idleLabel:'Ready to help',welcomeLabel:'Welcome',listeningLabel:'Listening',explainingLabel:'Explaining',paused:'Animation paused',loading:'Preparing…',videoError:'Video unavailable',queue:'Next:',application:'Application',need:'Need',interface:'Interface',quantity:'Quantity / scale',leadContact:'Contact',leadCompany:'Company',initial:'No details',identified:'Qualifying',registered:'Test lead recorded',none:'—',saved:'Your test contact has been recorded in this session. In an integrated version, our team could receive the context of your project. Nothing has been sent here. Is there anything else you would like to explore?',contactAsk:'I can record a test contact for the team to evaluate your application. No data is transmitted in this revision.',skip:'Continue without contact',product:'Explore the anemometer',applications:'Explore applications',tech:'Technical specifications',partner:'Partnerships / OEM',team:'Technical contact',more:'Tell me more',crane:'Cranes / construction',agro:'Agricultural spraying',port:'Ports / terminals',wind:'Wind farms',other:'Other application',safe:'Operational safety',data:'Data monitoring',integrate:'OEM integration',research:'Research / evaluation',rs:'RS-485',can:'CAN',define:'To be defined',pilot:'Pilot (1–5)',series:'Series (6–50)',scale:'Scale (more than 50)',later:'Not defined yet'}
};
let lang=new URLSearchParams(location.search).get('lang')==='en'?'en':'pt';const t=k=>ui[lang][k]||k;const bi=(pt,en)=>lang==='pt'?pt:en;
let lead={},messages=[],suggestions=[],pending=false,session=0,questionTimer=null,step=null;
const $messages=$('messages');
function add(role,content,key=null,source=null){messages.push({role,content,key,source,at:new Date().toISOString()});renderMessages()}
function renderMessages(){const frag=document.createDocumentFragment();for(const m of messages){const item=document.createElement('article');item.className='message '+(m.role==='user'?'user':'assistant');if(m.role!=='user'){const icon=document.createElement('div');icon.className='mini';icon.textContent='C';icon.setAttribute('aria-hidden','true');item.append(icon)}const wrap=document.createElement('div');wrap.className='bubble-wrap';const sender=document.createElement('p');sender.className='sender';sender.textContent=m.role==='user'?(m.source==='error'?bi('Você · sem resposta','You · unanswered'):t('visitor')):m.source==='gemini'?'Clara · Gemini':m.source==='local'?bi('Clara · ação local','Clara · local action'):'Clara';const bubble=document.createElement('div');bubble.className='bubble';bubble.textContent=m.key?t(m.key):m.content;wrap.append(sender,bubble);item.append(wrap);frag.append(item)}$messages.replaceChildren(frag,$('typing'));requestAnimationFrame(()=>{$messages.scrollTop=$messages.scrollHeight})}
function setSuggestions(keys){suggestions=keys;const root=$('shortcuts');root.replaceChildren();for(const key of keys){const b=document.createElement('button');b.className='chip';b.dataset.key=key;b.type='button';b.textContent=t(key);b.disabled=pending||stageBusy||!aiStatus?.configured;b.addEventListener('click',()=>send(t(key),key));root.append(b)}}
// Conversational layer, independent of the calibrated animation engine.
const extra={
pt:{
  greeting:'Olá! Sou a Clara, consultora virtual da ConnSensy.\n\nTrabalhamos com tecnologia ultrassônica para medir o vento, pensando em aplicações que precisam de dados confiáveis para tomar decisões.\n\nVocê tem um desafio específico ou gostaria de conhecer nossa tecnologia?',
  discover:'Tenho uma aplicação',partner:'Sou fabricante ou integrador',businessPartner:'Explorar parcerias',partnerType:'Tipo de parceria',purposePartner:'Parceria estratégica',fieldPartner:'Validação em campo',industrialPartner:'Industrialização',commercialPartner:'Comercialização e integração',investPartner:'Investimento e escala',product:'Conhecer o anemômetro',team:'Conversar com a equipe',tech:'Ver detalhes técnicos',applications:'Explorar aplicações',more:'Explorar outro assunto',
  crane:'Guindastes e construção',agro:'Pulverização agrícola',port:'Portos e terminais',wind:'Parques eólicos',weather:'Meteorologia',mining:'Mineração',other:'Outra aplicação',
  safe:'Segurança operacional',drift:'Reduzir deriva',data:'Monitorar velocidade, direção e rajadas',integrate:'Integrar a um equipamento',research:'Pesquisa e validação',otherNeed:'Outro objetivo',
  existing:'Já usamos um sensor',newProject:'Novo projeto',pilotProject:'Validação / piloto',replace:'Substituição de sensor',unknown:'Ainda estou avaliando',
  rs:'RS-485',can:'CAN',define:'Ainda não definido',
  pilot:'1 a 5 unidades',series:'6 a 50 unidades',scale:'Mais de 50 unidades',later:'Ainda não sei',soon:'Em até 3 meses',medium:'De 3 a 12 meses',future:'Sem prazo definido',
  skipQuestion:'Pular pergunta',skip:'Prefiro continuar explorando',yesContact:'Sim, conversar com a equipe',price:'Preço e disponibilidade',roadmap:'Soluções conectadas',status:'Fase atual do produto',
  viewVisitor:'Visão do visitante',viewStudio:'Voltar ao Studio',lead:'Qualificação comercial',leadNote:'Somente nesta sessão. Não foi enviado.',leadContact:'Nome',leadCompany:'Empresa',leadEmail:'E-mail',intent:'Interesse',project:'Contexto do projeto',timeline:'Prazo',detail:'Detalhes informados',
  stageExplore:'Explorando',stageUnderstand:'Aplicação identificada',stageQualified:'Contexto mapeado',stageOffered:'Convite apresentado',stageCaptured:'Contato autorizado (teste)',stageDeclined:'Sem contato por enquanto',
  purposeApp:'Aplicação técnica',purposeOEM:'Parceria / OEM',purposeInfo:'Conhecer a tecnologia',purposeContact:'Contato direto',
  previewLabel:'Contexto que seria encaminhado',contactTitle:'Vamos avançar com seu projeto?',contactCopy:'Deixe um contato para simular o encaminhamento do contexto à equipe ConnSensy. Use dados fictícios: nenhuma mensagem será enviada.',
  consent:'Autorizo o registro de meus dados e do contexto desta conversa nesta simulação local.',save:'Registrar interesse (teste)',name:'Nome',company:'Empresa (opcional)',notes:'Observações adicionais (opcional)',contactPreference:'Como gostaria de continuar?',byEmail:'Retorno por e-mail',byMeeting:'Agendar conversa técnica',byPilot:'Avaliar uma validação / piloto',
  saved:'Obrigada! O registro de teste ficou pronto com o contexto que conversamos. Em uma futura versão integrada, Daniel e Gabriel poderiam receber essas informações para dar continuidade. Nesta revisão, nada foi enviado. Posso ajudar com mais alguma dúvida?',
  notice:'Demonstração local · respostas pré-programadas',virtual:'Consultora virtual · demonstração',identity:'Vamos entender sua aplicação.',typing:'Clara está preparando a resposta…',
  editLead:'Revisar contato',summaryEmpty:'Ainda não há informações sobre a aplicação. Você pode informar seu objetivo nas observações.',summaryCount:'campos úteis identificados',contact:'Falar com a equipe'
},
en:{
  greeting:'Hello! I’m Clara, ConnSensy’s virtual consultant.\n\nWe develop ultrasonic wind measurement technology for applications that need reliable data to make decisions.\n\nDo you have a specific challenge, or would you like to explore our technology?',
  discover:'I have an application',partner:'I am a manufacturer or integrator',businessPartner:'Explore partnerships',partnerType:'Partnership type',purposePartner:'Strategic partnership',fieldPartner:'Field validation',industrialPartner:'Industrialization',commercialPartner:'Commercialization and integration',investPartner:'Investment and scale',product:'Explore the anemometer',team:'Talk to the team',tech:'Technical details',applications:'Explore applications',more:'Explore another topic',
  crane:'Cranes and construction',agro:'Agricultural spraying',port:'Ports and terminals',wind:'Wind farms',weather:'Meteorology',mining:'Mining',other:'Other application',
  safe:'Operational safety',drift:'Reduce spray drift',data:'Monitor speed, direction and gusts',integrate:'Integrate into equipment',research:'Research and validation',otherNeed:'Another objective',
  existing:'We already use a sensor',newProject:'New project',pilotProject:'Validation / pilot',replace:'Sensor replacement',unknown:'Still evaluating',
  rs:'RS-485',can:'CAN',define:'Not yet defined',
  pilot:'1 to 5 units',series:'6 to 50 units',scale:'More than 50 units',later:'I don’t know yet',soon:'Within 3 months',medium:'3 to 12 months',future:'No defined timeline',
  skipQuestion:'Skip this question',skip:'Keep exploring instead',yesContact:'Yes, talk to the team',price:'Pricing and availability',roadmap:'Connected solutions',status:'Current product stage',
  viewVisitor:'Visitor view',viewStudio:'Back to Studio',lead:'Commercial qualification',leadNote:'This session only. Nothing sent.',leadContact:'Name',leadCompany:'Company',leadEmail:'Email',intent:'Interest',project:'Project context',timeline:'Timeline',detail:'Details provided',
  stageExplore:'Exploring',stageUnderstand:'Application identified',stageQualified:'Context mapped',stageOffered:'Invitation offered',stageCaptured:'Contact authorized (test)',stageDeclined:'No contact for now',
  purposeApp:'Technical application',purposeOEM:'Partnership / OEM',purposeInfo:'Explore technology',purposeContact:'Direct contact',
  previewLabel:'Context that would be forwarded',contactTitle:'Let’s discuss your project?',contactCopy:'Leave test contact details to simulate a handoff to the ConnSensy team. Use fictional data: no message is sent.',
  consent:'I authorize recording my details and conversation context in this local simulation.',save:'Record interest (test)',name:'Name',company:'Company (optional)',notes:'Additional notes (optional)',contactPreference:'How would you like to continue?',byEmail:'Email follow-up',byMeeting:'Technical discussion',byPilot:'Evaluate a validation / pilot',
  saved:'Thank you! The test record now contains the context we discussed. In a future integrated version, Daniel and Gabriel could receive this information to follow up. Nothing has been sent in this revision. Can I help with anything else?',
  notice:'Local demonstration · scripted responses',virtual:'Virtual consultant · demonstration',identity:'Let’s understand your application.',typing:'Clara is preparing a response…',
  editLead:'Review contact',summaryEmpty:'No application details yet. You can describe your goal in the notes.',summaryCount:'useful fields identified',contact:'Talk to the team'
}};
Object.assign(ui.pt,extra.pt);Object.assign(ui.en,extra.en);
const home=['discover','product','partner','businessPartner','team'];
const markets=['crane','agro','port','wind','weather','mining','other'];
const needs=['safe','drift','data','integrate','research','otherNeed'];
const projects=['existing','newProject','pilotProject','replace','unknown'];
const interfaces=['rs','can','define'];const volumes=['pilot','series','scale','later'];const timelines=['soon','medium','future'];
const purposeKeys=['purposeApp','purposeOEM','purposeInfo','purposeContact','purposePartner'];
const partnerTypes=['fieldPartner','industrialPartner','commercialPartner','investPartner'];
const canon=new Set([...home,...markets,...needs,...projects,...interfaces,...volumes,...timelines,...purposeKeys,...partnerTypes,'byEmail','byMeeting','byPilot','byPhone']);
const fields=[['intent','intent'],['partnerType','partnerType'],['application','application'],['need','need'],['project','project'],['interface','interface'],['quantity','quantity'],['timeline','timeline'],['leadContact','name'],['leadCompany','company'],['leadChannel','preference'],['leadEmail','email'],['leadPhone','phone']];
let asked=new Set(),declined=false,offered=false,visitorView=false;
let typingTimer=null;
const normalize=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const leadVal=v=>!v?t('none'):canon.has(v)?t(v):String(v);
const usefulFields=()=>['partnerType','application','need','project','interface','quantity','timeline'].filter(f=>lead[f]&&!['unknown','define','later','future','other','otherNeed'].includes(lead[f]));
function leadStage(){
 if(captureStep)return'captureStage';
 if(hasContact())return'stageCaptured';
 if(declined)return'stageDeclined';
 if(offered)return'stageOffered';
 if(lead.partnerType||lead.application&&lead.need&&usefulFields().length>=3)return'stageQualified';
 if(lead.application)return'stageUnderstand';
 return'stageExplore';
}
function renderLead(){ $('contact').textContent=bi('Falar com a equipe','Talk to our team');renderLeadSync(); }
function marketOf(n){if(/guindast|\bcranes?\b|construc|icamento|lifting/.test(n))return'crane';if(/agric|pulver|spray|agro|trator|tractor|deriva/.test(n))return'agro';if(/\bportos?\b|\bports?\b|terminal|container/.test(n))return'port';if(/eolic|wind farm|turbina|turbine/.test(n))return'wind';if(/meteorolog|weather station|estacao meteor/.test(n))return'weather';if(/minerac|mining|mina\b|poeira|dust/.test(n))return'mining';return null}
function needOf(n){if(/deriva|\bdrift\b/.test(n))return'drift';if(/seguranc|\bsafety\b|parada|\balarmes?\b|alarms?|limite de vento|wind threshold/.test(n))return'safe';if(/\boem\b|integrac|integration|integrar|integrate/.test(n))return'integrate';if(/monitor|\bdados\b|\bdata\b|rajad|gust|velocidade|speed|direcao|direction/.test(n))return'data';if(/pesquis|research|validac|validation|\bteste\b|\btesting\b/.test(n))return'research';return null}
function projectOf(n){if(/substitu|replace|trocar/.test(n))return'replace';if(/\bpiloto\b|\bpilot\b|validac|validation|prototipo|prototype/.test(n))return'pilotProject';if(/novo projeto|new project|desenvolvendo|developing/.test(n))return'newProject';if(/ja usamos|ja temos|sensor atual|already use|existing sensor|ja existe/.test(n))return'existing';return null}
function interfaceOf(n){if(/\brs[- ]?485\b/.test(n)&&/\bcan\b/.test(n))return'RS-485 / CAN';if(/\brs[- ]?485\b/.test(n))return'rs';if(/modbus/.test(n))return'Modbus (interface a confirmar / interface to be confirmed)';if(/\bcan(?:\s+bus)?\b/.test(n)&&!/(?:we|you|i|they|it) can\b/.test(n))return'can';return null}
function timelineOf(n){if(/sem prazo|no (?:defined )?timeline|sem previsao/.test(n))return'future';if(/ate 3 meses|within 3 months|este mes|this month|urgente|urgent/.test(n))return'soon';if(/3 a 12 meses|3 to 12 months|proximo ano|next year/.test(n))return'medium';const m=n.match(/\b(\d{1,2})\s*(?:meses|months)\b/);return m?(+m[1]<=3?'soon':+m[1]<=12?'medium':n):null}
function describeMarket(k){return ({
 crane:bi('Em operações com guindastes, medir o vento local pode ajudar a acompanhar condições de movimentação de cargas e registrar rajadas. A definição de limites e paradas é responsabilidade da operação e depende do equipamento.','For cranes, local wind measurements can help monitor lifting conditions and record gusts. Operating limits and shutdown procedures depend on the equipment and must be defined by the operator.'),
 agro:bi('Em pulverizadores, velocidade e direção do vento ajudam a avaliar a deriva e a janela de aplicação, em conjunto com outras condições agronômicas. Um sensor na máquina pode levar esses dados ao sistema de decisão.','On sprayers, wind speed and direction help assess drift and application windows, alongside other agronomic conditions. An onboard sensor can provide data to the decision system.'),
 port:bi('Em terminais portuários, o vento pode variar entre pontos da operação. Dados locais de velocidade, direção e rajadas podem apoiar a movimentação de cargas e a integração aos sistemas de monitoramento.','At port terminals, wind can vary across operating points. Local speed, direction and gust measurements can support cargo handling and integration with monitoring systems.'),
 wind:bi('Em parques eólicos, a medição ultrassônica pode apoiar monitoramento complementar, testes e integração a sistemas de aquisição. Precisamos avaliar a instalação e os requisitos específicos antes de indicar uma solução.','At wind farms, ultrasonic measurement can support complementary monitoring, testing and data acquisition integration. Installation and specific requirements must be evaluated before recommending a solution.'),
 weather:bi('Em estações meteorológicas e projetos de pesquisa, o sensor pode fornecer velocidade e direção do vento sem partes móveis. A adequação depende da implantação e dos requisitos de medição.','In weather stations and research projects, the sensor can provide wind speed and direction without moving parts. Suitability depends on installation and measurement requirements.'),
 mining:bi('Em mineração, dados de vento podem auxiliar o acompanhamento de dispersão de poeira e condições operacionais. A posição de instalação e a integração devem ser avaliadas.','In mining, wind data can support dust dispersion monitoring and operational assessment. Installation location and integration need evaluation.'),
 other:bi('Podemos explorar a medição de vento para instrumentação, operações industriais ou outros ambientes. A aplicação é importante para avaliar a adequação do sensor.','We can explore wind measurement for instrumentation, industrial operations or other environments. The application matters when evaluating sensor suitability.')
 })[k]||bi('Entendi o contexto. Precisamos conhecer o ambiente e o objetivo para avaliar como a medição de vento poderia ajudar.','I understand the context. We need to know the environment and objective to assess how wind measurement could help.')}
function describeNeed(k){return ({
 safe:bi('A medição de vento pode apoiar a avaliação operacional, mas não substitui os sistemas de segurança e critérios definidos para a operação.','Wind measurement can support operational assessment, but does not replace required safety systems or operating criteria.'),
 drift:bi('O vento é uma das variáveis que influenciam a deriva. A medição pode complementar os critérios agronômicos de aplicação.','Wind is one variable affecting drift. Measurement can complement agronomic application criteria.'),
 data:bi('Velocidade e direção do vento são o foco do nosso sensor. A forma de registrar rajadas e integrar os dados deve ser definida com o sistema receptor.','Wind speed and direction are our sensor’s focus. Gust recording and data integration should be defined with the receiving system.'),
 integrate:bi('Para integração, o hardware prevê RS-485 ou CAN. Os requisitos de comunicação e de montagem podem ser discutidos com a equipe.','For integration, the hardware provides for RS-485 or CAN. Communication and mounting requirements can be discussed with the team.'),
 research:bi('Uma avaliação em campo é um bom caminho para conhecer o comportamento do sensor no ambiente real.','Field evaluation is a useful way to understand sensor behavior in the real environment.')
 })[k]||bi('Entendi. Podemos levar esse objetivo em conta durante a avaliação da aplicação.','Understood. We can consider that objective during application evaluation.')}
function markIntent(k){if(!lead.intent||lead.intent==='purposeInfo'||k==='purposeOEM'||k==='purposePartner')lead.intent=k}
// Observe visitor quantities locally, independently of model output or contact handoff.
// Keep the visitor's wording (including number separators, unit and period).
function quantityMatches(raw,expectQuantity=false){
 const text=String(raw||'').normalize('NFC'), n=normalize(text);
 if(!n)return [];
 const num=String.raw`(?:\d{1,3}(?:[., ]\d{3})+|\d{1,7})(?:[.,]\d+)?(?:\s+(?:mil|thousand|milhao|milhoes|million))?`;
 const amount=num+String.raw`(?:\s*(?:a|ate|to|[-–])\s*`+num+String.raw`)?`;
 const qualifier=String.raw`(?:(?:cerca de|aproximadamente|em torno de|mais de|pelo menos|ate|about|around|at least|up to|more than)\s+)?`;
 const units=String.raw`(?:unidades?|pecas?|sensores?|anemometros?|equipamentos?|dispositivos?|instrumentos?|units?|pieces?|sensors?|anemometers?|devices?|instruments?|pcs)\b`;
 const period=String.raw`(?:(?:\s*(?:/\s*|por\s+|ao\s+|a cada\s+|per\s+|a\s+|each\s+)(?:ano|mes|semana|dia|lote|year|month|week|day|batch)\b)|(?:\s+(?:anual(?:mente|is)?|anuais|mensal(?:mente|is)?|mensais|semanais|diarias?|diarios?|annually|yearly|monthly|weekly|daily)\b))`;
 const re=new RegExp(String.raw`(?<![\w.,/+-])`+qualifier+amount+String.raw`\s*`+units+String.raw`(?:`+period+String.raw`)?`,'gi');
 const result=[];
 for(const m of n.matchAll(re)){
   const start=m.index, end=start+m[0].length;
   const left=n.slice(0,start).split(/[;!?\n]|\.\s/).pop()||'';
   const right=n.slice(end).split(/[;!\n]|\.\s/)[0]||'';
   if(/\b(?:nao (?:precisamos|queremos|serao|somos|temos)|not need|do not need|don.t need|instead of|em vez de)\b/.test(left))continue;
   const question=/\?/.test(right)||/^(?:qual|quanto|quantas|quantos|what|how|can|could|do you|voces (?:vendem|fornecem|fabricam|conseguem))\b/.test(left.trim());
   const assertion=/\b(?:precisamos|preciso|queremos|quero|estimamos|estimo|demanda|volume|consumo|previsao|necessitamos|vamos|serao|seriam|nosso|nossa|we need|we expect|we estimate|our demand|our volume|we plan|we require|we want)\b/.test(left);
   if(question&&!assertion)continue;
   if(/\b(?:se (?:precisarmos|quisermos)|if we (?:need|want|order))\b/.test(left))continue;
   let value=text.trim().slice(start,end).trim();
   if(!new RegExp(period,'i').test(m[0])){
     const prefix=left.match(/\b(?:demanda|volume|consumo|previsao|estimativa|demand|volume|estimate)\s+(anual|mensal|annual|monthly)\s+(?:e\s+)?(?:de\s+|of\s+)?$/);
     if(prefix)value+=' '+(prefix[1]==='anual'?'(anual)':prefix[1]==='mensal'?'(mensal)':'('+prefix[1]+')');
     else {const prefixEn=left.match(/\b(annual|monthly)\s+(?:demand|volume|estimate)\s+(?:is\s+)?(?:of\s+)?$/);if(prefixEn)value+=' ('+prefixEn[1]+')';}
   }
   const purpose=right.match(/^\s+(?:para (?:o )?|for (?:the )?)(piloto|pilot|prototipos?|prototypes?)\b/);
   if(purpose)value+=' '+text.trim().slice(end,end+purpose[0].length).trim();
   result.push(value);
 }
 // A short number or number/period is meaningful only as an answer to a quantity question,
 // or as a following volume separated by an explicit period.
 const bare=new RegExp('^'+qualifier+amount+'(?:'+period+')?'+String.raw`[.!]?$`,'i');
 if(expectQuantity&&!looksLikeContact(text)&&bare.test(n))result.push(text.trim().replace(/[.!]$/,''));
 const periodOnly=new RegExp(String.raw`(?<![\w.,/+-])`+qualifier+amount+period,'gi');
 if((result.length||/\b(?:demanda|volume|consumo|estimamos|estimativa|previsao|precisamos|preciso|we need|we estimate|demand|annual volume|our volume)\b/.test(n))&&!n.includes('?'))for(const m of n.matchAll(periodOnly)){
   const value=text.trim().slice(m.index,m.index+m[0].length).trim();
   if(!result.includes(value))result.push(value);
 }
 return [...new Set(result)].filter(Boolean);
}
function observeQuantity(s,key){
 if(captureStep||key&& !volumes.includes(key))return false;
 if(volumes.includes(key)){if(!lead.quantityEvidence)setFact('quantity',key);return true}
 const found=quantityMatches(s,step==='quantity');
 if(!found.length)return false;
 const correcting=/\b(?:na verdade|corrigindo|correcao|retificando|nao,? (?:sao|serao)|actually|correction|correcting|rather)\b/.test(normalize(s));
 const old=lead.quantityEvidence&&!correcting?String(lead.quantity||'').split('; '):[];
 const values=[...old];for(const q of found)if(!values.some(v=>normalize(v)===normalize(q)))values.push(q);
 lead.quantity=values.join('; ');lead.quantityEvidence=true;asked.delete('quantity');
 return true;
}
function setFact(k,value){
 if(value===null||value===undefined||!String(value).trim())return;
 value=String(value).trim();
 // A model category, incomplete numeric extraction or generic answer must never erase a visitor volume.
 if(k==='quantity'&&lead.quantityEvidence)return;
 if(['unknown','define','later','other','otherNeed'].includes(value)&&lead[k]&&!['unknown','define','later','other','otherNeed'].includes(lead[k]))return;
 lead[k]=value.slice(0,300);asked.delete(k);
}
function observeProfile(s,key){
 if(captureStep||key||looksLikeContact(s))return;
 const n=normalize(s);
 const patterns=[
 ['OEM',/\b(?:somos fabricantes?|somos (?:um|uma) fabricante|fabricamos|we (?:are (?:an? )?manufacturer|manufacture)|somos oem)\b/],
 ['integrator',/\b(?:somos integradores?|atuamos como integrador|we are (?:an? )?integrators?)\b/],
 ['distributor',/\b(?:somos distribuidores?|distribuimos|we are (?:an? )?distributors?)\b/]
 ];
 for(const [profile,re] of patterns)if(re.test(n)){lead.profileDetail=profile;markIntent('purposeOEM');break}
}
function qualification(){
 const known=k=>lead[k]&&!['unknown','define','later','other','otherNeed','future'].includes(lead[k]);
 const partner=lead.intent==='purposePartner'||known('partnerType');
 const explicitQty=Boolean(lead.quantityEvidence&&/\d/.test(lead.quantity||''));
 const concreteTimeline=known('timeline');
 const profile=lead.profileDetail==='OEM'?bi('OEM / fabricante','OEM / manufacturer'):lead.profileDetail==='integrator'?bi('Integrador','Integrator'):lead.profileDetail==='distributor'?bi('Distribuidor','Distributor'):partner?bi('Parceria / investimento','Partnership / investment'):lead.intent==='purposeOEM'?bi('OEM / integração (a confirmar)','OEM / integration (to confirm)'):lead.intent==='purposeApp'?bi('Aplicação / cliente potencial','Application / prospective customer'):lead.intent==='purposeInfo'?bi('Informação / pesquisa','Information / research'):bi('A identificar','To identify');
 const high=partner?Boolean(known('partnerType')&&known('need')&&(known('project')||concreteTimeline)):Boolean(known('application')&&known('need')&&(explicitQty||concreteTimeline||known('project'))&&(known('interface')||known('project')||concreteTimeline));
 const medium=Boolean(known('application')||known('need')||known('partnerType')||explicitQty||lead.intent==='purposeOEM');
 const priority=high?bi('Alta','High'):medium?bi('Média','Medium'):bi('A qualificar','To qualify');
 const summary= [['application','application'],['need','need'],['project','project'],['interface','interface'],['quantity','quantity'],['timeline','timeline'],['partnerType','partnerType']].map(([k,label])=>known(k)?t(k==='application'?'application':label)+': '+leadVal(lead[k]):'').filter(Boolean).join(' | ');
 const next=partner?bi('Avaliar objetivo da parceria com os fundadores.','Review partnership objective with the founders.'):!known('application')?bi('Confirmar aplicação e requisitos.','Confirm application and requirements.'):!known('need')?bi('Confirmar necessidade e contexto técnico.','Confirm need and technical context.'):!known('interface')?bi('Validar requisitos de integração.','Validate integration requirements.'):!explicitQty&&!known('quantity')?bi('Confirmar volume estimado e estágio do projeto.','Confirm estimated volume and project stage.'):bi('Revisar viabilidade técnica e próximos passos com a equipe.','Review technical feasibility and next steps with the team.');
 return {profile_detail:profile,priority,summary,next_action:next};
}
function result(text,chips=home,next=null,action=null){step=next;return {text,chips,action}}
function choicesFor(s){return ({
 partnerType:partnerTypes,application:markets,need:lead.application==='agro'?['drift','data','integrate','research','otherNeed']:['safe','data','integrate','research','otherNeed'],
 project:projects,interface:interfaces,quantity:volumes,timeline:timelines,offer:['yesContact','skip','tech']
 })[s]||home}
function question(s){return ({
 partnerType:bi('Qual caminho de parceria você gostaria de explorar?','Which partnership direction would you like to explore?'),
 application:bi('Onde você pretende medir o vento?','Where do you plan to measure wind?'),
 need:lead.application==='agro'?bi('O seu objetivo principal é avaliar a deriva, monitorar o vento ou integrar os dados ao pulverizador?','Is your main goal drift assessment, wind monitoring or integration into the sprayer?'):bi('O que você precisa resolver nessa operação?','What do you need to solve in that operation?'),
 project:bi('Em que fase está o seu projeto? Vocês já utilizam algum sensor de vento ou ainda estão avaliando a solução?','What stage is your project at? Are you already using a wind sensor or still evaluating a solution?'),
 interface:bi('Qual interface seria mais adequada para integrar o sensor ao seu sistema?','Which interface would be more suitable for integrating the sensor into your system?'),
 quantity:bi('Você já tem uma estimativa de quantidade de sensores?','Do you have an approximate sensor quantity in mind?'),
 timeline:bi('Existe algum prazo ou previsão para o projeto?','Do you have a project timeline in mind?')
 })[s]}
function ask(s,pre=''){return result((pre?pre+'\n\n':'')+question(s),[...choicesFor(s),'skipQuestion'],s)}
function continuation(pre='',allowOffer=true){
 const missing=k=>!lead[k]&&!asked.has(k);
 if(missing('application'))return ask('application',pre);
 if(missing('need'))return ask('need',pre);
 if(missing('project'))return ask('project',pre);
 if((lead.intent==='purposeOEM'||lead.need==='integrate')&&missing('interface'))return ask('interface',pre);
 if((lead.intent==='purposeOEM'||lead.project==='pilotProject'||lead.project==='newProject')&&missing('quantity'))return ask('quantity',pre);
 if(missing('timeline'))return ask('timeline',pre);
 if(!allowOffer||declined||lead.consent||!lead.application&&!lead.need)return result(pre||bi('Podemos explorar mais aspectos da tecnologia ou voltar a conversar sobre o projeto.','We can explore other aspects of the technology or return to your project.'),['tech','roadmap','price','team','more']);
 offered=true;
 return result((pre?pre+'\n\n':'')+bi('Já temos um panorama inicial. Como estamos na fase de MVP e validação, nossa equipe pode discutir a aplicação e avaliar os próximos passos com você. Gostaria de conversar com Daniel e Gabriel?','We have an initial picture of your application. As we are at the MVP and validation stage, our team can discuss your application and assess next steps with you. Would you like to talk to Daniel and Gabriel?'),choicesFor('offer'),'offer');
}
function preserve(pre){if(step&&step!=='offer')return ask(step,pre);if(step==='offer')return result(pre+'\n\n'+bi('Se fizer sentido, podemos também conversar sobre o seu projeto.','If useful, we can also discuss your project.'),choicesFor('offer'),'offer');if(lead.application||lead.need)return continuation(pre,false);return result(pre,['discover','applications','tech','partner','businessPartner','team'])}
function captureFacts(s,n,key){
 const explicitMarket=markets.includes(key)?key:marketOf(n);
 const explicitNeed=needs.includes(key)?key:needOf(n);
 const explicitProject=projects.includes(key)?key:projectOf(n);
 const explicitInterface=interfaces.includes(key)?key:interfaceOf(n);
 const qty=observeQuantity(s,key)?lead.quantity:null;
 const time=timelines.includes(key)?key:timelineOf(n);
 let facts=[];
 for(const [f,v] of [['application',explicitMarket],['need',explicitNeed],['project',explicitProject],['interface',explicitInterface],['quantity',qty],['timeline',time]]){
   if(v){setFact(f,v);facts.push(f)}
 }
 if(!key&&facts.length){lead.details=Array.isArray(lead.details)?lead.details:[];if(!lead.details.includes(s))lead.details.push(s.slice(0,750));}
 return facts;
}
function askContact(){declined=false;offered=true;markIntent('purposeContact');return result(bi('Claro! Posso preparar um resumo da conversa para Daniel e Gabriel. Você escolhe como prefere continuar.','Of course! I can prepare a summary of our conversation for Daniel and Gabriel. You can choose how you would like to continue.'),['skip','tech','more'],step==='offer'?null:step,'contact')}
function questionInvestment(n){return /quanto investir|devo investir|vale a pena investir|how much should i invest|should i invest/.test(n)}
function respond(s,key){
 const n=normalize(s);
 // Explicit refusal takes precedence over contact-related keywords.
 if(key==='skip'||/\b(nao quero|nao gostaria|prefiro nao|sem contato|nao envie|no contact|not interested|do not contact|don.t contact|rather not|no thanks)\b/.test(n)||(step==='offer'&&/^(nao|não|no)[.!]?$/.test(n))){
   declined=true;return result(bi('Tudo bem. Você pode explorar a tecnologia sem deixar nenhum contato. O que gostaria de conhecer?','Of course. You can explore the technology without leaving contact details. What would you like to know?'),['product','tech','applications','roadmap','more'])
 }
 if(key==='yesContact'||key==='team'||/\b(falar com (?:a )?equipe|falar com alguem|falar com (?:um )?consultor|falar com (?:o )?daniel|falar com (?:o )?gabriel|quero contato|quero conversar|marcar (?:uma )?reuniao|agendar|talk to (?:the |our )?team|contact (?:the |our )?team|schedule a meeting|please contact me)\b/.test(n)||(step==='offer'&&/^(sim|yes|claro|sure|pode ser|ok|quero)[.!]?$/.test(n)))return askContact();
 if(key==='skipQuestion'||step&&step!=='offer'&&!key&&/^(nao sei|a definir|ainda nao sei|nao definido|not sure|i don.t know|not defined|to be defined)[.!]?$/.test(n)){
   if(step==='partnerType'){offered=true;return result(bi('Podemos deixar o tipo de parceria em aberto e conversar com os fundadores, se for de seu interesse.','We can leave the partnership type open and discuss it with the founders if you are interested.'),choicesFor('offer'),'offer')}
   if(step&&step!=='offer')asked.add(step);
   return continuation(bi('Sem problema, podemos deixar isso em aberto.','No problem, we can leave that open.'));
 }
 if(key==='more')return result(bi('Claro. Podemos continuar com outra questão, sem perder o contexto do seu projeto.','Of course. We can explore another topic without losing your project context.'),['product','applications','tech','roadmap','price','team']);
 if(key==='businessPartner'||!key&&/\b(investimento|investidor|investor|investment|parceria estrategica|strategic partnership)\b/.test(n)&&!questionInvestment(n)){
   markIntent('purposePartner');
   if(/\b(investimento|investidor|investor|investment)\b/.test(n)&&!key){setFact('partnerType','investPartner');offered=true;return result(bi('A ConnSensy está em fase de MVP e busca parceiros para a próxima etapa de validação, industrialização e escala. Posso encaminhar seu interesse para uma conversa com os fundadores, sem antecipar condições ou propostas.','ConnSensy is at the MVP stage and seeking partners for the next phase of validation, industrialization and scale. I can help prepare your interest for a discussion with the founders, without anticipating terms or proposals.'),['yesContact','skip','status'],'offer')}
   return result(bi('Estamos evoluindo o produto a partir de um MVP e buscamos parceiros para validar aplicações, industrializar e ampliar o alcance comercial. Qual caminho de parceria você gostaria de explorar?','We are developing the product from an MVP and looking for partners to validate applications, industrialize and expand commercial reach. Which partnership direction would you like to explore?'),[...partnerTypes,'skipQuestion'],'partnerType')
 }
 if(partnerTypes.includes(key)||step==='partnerType'&&!key&&!/[?]|^(?:qual|como|quanto|quando|what|which|how|when)\b/.test(n)){
   const k=partnerTypes.includes(key)?key:s;
   setFact('partnerType',k);offered=true;
   return result(bi('Entendi. Uma conversa com os fundadores pode ajudar a avaliar essa possibilidade, considerando a fase atual do produto e o interesse de ambas as partes. Gostaria de conversar com Daniel e Gabriel?','Understood. A discussion with the founders can help assess this possibility, given the current product stage and both parties’ interests. Would you like to talk with Daniel and Gabriel?'),choicesFor('offer'),'offer');
 }
 if(key==='partner'||(/\b(parceiro|parceria|partnership|fabricante|integrador|manufacturer|integrator|oem)\b/.test(n)&&!step)){
   markIntent('purposeOEM');
   if(!key)captureFacts(s,n,key);
   return continuation(bi('Que bom! Buscamos parceiros para validação, industrialização e integração OEM. Entender sua aplicação e os requisitos de integração nos ajuda a avaliar uma colaboração.','Great! We are looking for partners for validation, industrialization and OEM integration. Understanding your application and integration requirements helps us explore a collaboration.'));
 }
 if(key==='other'){return result(bi('Claro. Em que ambiente ou equipamento você pretende medir o vento?','Of course. In what environment or equipment do you plan to measure wind?'),['skipQuestion'],'application')}
 if(key==='otherNeed'){return result(bi('Pode me contar com suas palavras o que você gostaria de resolver?','Could you describe in your own words what you would like to solve?'),['skipQuestion'],'need')}
 if(key==='discover'||key==='applications'){markIntent('purposeApp');return ask('application',bi('Vamos explorar juntos. A aplicação nos ajuda a identificar quais dados de vento realmente importam.','Let’s explore together. The application helps identify which wind data actually matters.'))}
 if(key==='price'||/\b(preco|precos|valor|custo|custa|cotacao|orcamento|comprar|venda|disponibilidade|entrega|price|pricing|cost|quotation|quote|purchase|delivery|availability|lead time)\b/.test(n)){
   const identified=marketOf(n);if(identified&&!lead.application)setFact('application',identified);
   return preserve(bi('Estamos na fase de MVP, em preparação para industrialização e escala. Ainda não tenho uma tabela comercial ou um prazo de entrega confirmado para oferecer. Uma conversa técnica pode ajudar a entender o seu projeto e avaliar os próximos passos.','We are at the MVP stage, preparing for industrialization and scale. I do not have confirmed commercial pricing or delivery dates to offer. A technical discussion can help us understand your project and assess next steps.'));
 }
 if(key==='roadmap'||/dashboard|\bsaas\b|nuvem|\bcloud\b|conectividade|connectivity|solucao conectada|connected solution/.test(n)){
  return preserve(bi('Monitoramento conectado e inteligência de dados são caminhos de evolução que a ConnSensy considera. Ainda não oferecemos um dashboard comercial; o foco atual é o anemômetro MVP e sua integração a sistemas existentes.','Connected monitoring and data intelligence are potential ConnSensy roadmap directions. We do not yet offer a commercial dashboard; the current focus is the MVP anemometer and integration with existing systems.'));
 }
 if(key==='status'||/mvp|prototipo|prototype|industrializ|certifica|certified|comercializ|market ready/.test(n)&&/[?]|\b(ja|tem|esta|is|are|when|quando)\b/.test(n)){
  return preserve(bi('Temos domínio tecnológico e um protótipo/MVP desenvolvido. A próxima etapa é ampliar a validação e preparar a industrialização com parceiros. Não vou prometer certificações, disponibilidade ou especificações comerciais que ainda precisem ser confirmadas.','We have developed the technology and a prototype/MVP. The next step is broader validation and preparation for industrialization with partners. I won’t promise certifications, availability or commercial specifications that still need confirmation.'));
 }
 const questionLike=/[?]|^(?:qual|quais|como|quando|quanto|tem|possui|é|e |what|which|how|does|do |is |can you|can it|are|tell me|gostaria de saber|quero saber)\b/.test(n);
 if(key==='tech'||/especifica|specification/.test(n)){
   markIntent('purposeInfo');
   return preserve(bi('O anemômetro ultrassônico 2D da ConnSensy tem faixa de projeto de 0–60 m/s, direção de 0–360°, proteção-alvo IP66 e exatidão-alvo de ±0,1 m/s e ±1°, interfaces RS-485 ou CAN, bússola e sensor de nivelamento incorporados. Temperatura, umidade e pressão barométrica são previsões para evolução do hardware. As especificações finais precisam ser confirmadas na fase de validação.','ConnSensy’s 2D ultrasonic anemometer has a design range of 0–60 m/s, direction of 0–360°, target IP66 protection and target accuracy of ±0.1 m/s and ±1°, RS-485 or CAN interfaces and integrated compass and leveling sensor. Temperature, humidity and barometric pressure are planned future hardware integrations. Final specifications need confirmation during validation.'));
 }
 if(questionLike&&/precisao|accuracy|exatidao|faixa|range|velocidade|speed|direcao|direction|unidade|\bm\/s\b/.test(n))return preserve(bi('A faixa de projeto é 0–60 m/s e os alvos de exatidão são ±0,1 m/s e ±1° para direção. São dados do estágio MVP, não uma garantia comercial definitiva.','The design range is 0–60 m/s, with target accuracy of ±0.1 m/s and ±1° for direction. These are MVP-stage figures, not a final commercial guarantee.'));
 if(questionLike&&/modbus|can bus|rs[- ]?485|protocolo|protocol|interface|comunicacao|communication/.test(n))return preserve(bi('O hardware prevê RS-485 ou CAN. A especificação final do protocolo e a compatibilidade com o seu sistema devem ser confirmadas com a equipe técnica.','The hardware provides for RS-485 or CAN. Final protocol specifications and compatibility with your system should be confirmed with the technical team.'));
 if(questionLike&&/bussola|compass|nivelamento|inclino|orientacao|leveling/.test(n))return preserve(bi('O projeto incorpora bússola e sensor de nivelamento para apoiar a instalação e orientação. Os procedimentos finais de configuração serão definidos com a evolução do produto.','The design incorporates a compass and leveling sensor to support installation and orientation. Final configuration procedures will be defined as the product evolves.'));
 if(questionLike&&/\bip\s*\d+|protecao|waterproof|chuva|rain|corrosao|corrosion|temperatura de operacao|operating temperature/.test(n))return preserve(bi('O grau de proteção IP66 é uma meta de projeto, sujeita à validação final. Não é uma certificação confirmada. As condições de instalação e os limites ambientais definitivos precisam ser avaliados.','IP66 is a design target subject to final validation, not a confirmed certification. Installation conditions and final environmental limits still need assessment.'));
 if(questionLike&&/pressao|pressure|humidity|umidade|temperatura|temperature|pluviometro|rain gauge/.test(n))return preserve(bi('A medição de vento é o foco atual. Temperatura, umidade e pressão barométrica estão previstas como futuras integrações de hardware; não vou apresentá-las como funções já disponíveis.','Wind measurement is the current focus. Temperature, humidity and barometric pressure are planned future hardware integrations; I won’t present them as available functions.'));
 if(key==='product'||/como funciona|how does|ultrasson|ultrason|sem partes moveis|no moving parts/.test(n)&&questionLike){
   markIntent('purposeInfo');
   return preserve(bi('Medimos velocidade e direção do vento com tecnologia ultrassônica, sem partes mecânicas móveis. O projeto chegou ao protótipo/MVP, com domínio tecnológico para avançar em direção à industrialização.','We measure wind speed and direction using ultrasonic technology, without moving mechanical parts. The project has reached the prototype/MVP stage, with technology developed to move toward industrialization.'));
 }
 if(/^(oi|ola|hello|hi|hey|bom dia|boa tarde|good morning|good afternoon)[!. ]*$/.test(n))return result(bi('Olá! Que bom receber você. Quer conhecer nosso anemômetro ou tem uma aplicação em que a medição de vento poderia ajudar?','Hello! Nice to meet you. Would you like to explore our anemometer, or do you have an application where wind measurement might help?'),home,step);
 if(/^(obrigad[oa]|thank(?:s| you)|valeu|muito obrigad[oa])[!. ]*$/.test(n))return result(bi('De nada! Fique à vontade para continuar ou perguntar sobre outro assunto.','You’re welcome! Feel free to continue or ask about something else.'),step&&step!=='offer'?[...choicesFor(step),'skipQuestion']:home,step);
 // Guided answer or a message with one or several pieces of project information.
 const oldApp=lead.application,oldNeed=lead.need;const facts=captureFacts(s,n,key);
 if(facts.length||step&&step!=='offer'&&!questionLike){
   markIntent('purposeApp');
   if(step&&step!=='offer'&&!facts.includes(step)&&!questionLike&&!key&&(facts.length===0||step==='application')){
     if(step!=='quantity')setFact(step,s);
     if(step==='need'){lead.details=Array.isArray(lead.details)?lead.details:[];if(!lead.details.includes(s))lead.details.push(s.slice(0,750))}
   }
   const pre=lead.application&&lead.application!==oldApp?describeMarket(lead.application):lead.need&&lead.need!==oldNeed?describeNeed(lead.need):bi('Entendi, obrigada por compartilhar.','Understood, thank you for sharing.');
   return continuation(pre);
 }
 if(step==='offer')return result(bi('Sem pressa. Você pode explorar mais detalhes técnicos ou decidir conversar com nossa equipe quando quiser.','No rush. You can explore more technical details or decide to speak with our team whenever you like.'),['tech','roadmap','price','yesContact','skip'],'offer');
 if(/anemomet|anemometer/.test(n)){markIntent('purposeInfo');return preserve(bi('Nosso anemômetro é um projeto ultrassônico 2D, sem partes móveis, em estágio de MVP. Posso explicar as especificações-alvo ou explorar a sua aplicação.','Our anemometer is a 2D ultrasonic project, with no moving parts, at the MVP stage. I can explain target specifications or explore your application.'))}
 return preserve(bi('Ainda não tenho uma resposta confiável para essa questão nesta demonstração. Posso ajudar com aplicações de medição de vento, tecnologia do sensor, integração ou uma conversa com nossa equipe.','I don’t have a reliable answer to that question in this demonstration yet. I can help with wind measurement applications, sensor technology, integration, or a discussion with our team.'));
}
function pendingUI(value){pending=value;$('typing').hidden=!value;$('send').disabled=value;setSuggestions(suggestions);if(value)$messages.scrollTop=$messages.scrollHeight}
function send(raw,key=null){
 if(aiMode==='gemini')return sendGemini(raw,key);
 const s=String(raw||'').trim();if(!s||pending)return;observeQuantity(s,key);observeProfile(s,key);if(handleContactInput(s,key))return;clearTimeout(typingTimer);
 $('message').value='';$('message').style.height='';add('user',s,key);pendingUI(true);requestBehavior('idle');const id=session;
 // A brief typing cue, never block the answer while the calibrated gesture finishes.
 questionTimer=setTimeout(()=>{if(id!==session)return;let r;try{r=respond(s,key)}catch(err){console.error(err);r=result(bi('Desculpe, não consegui processar essa mensagem. Podemos tentar outra pergunta.','Sorry, I could not process that message. Let’s try another question.'),home)}pendingUI(false);add('assistant',r.text);setSuggestions(r.chips);renderLead();requestBehavior('explaining');if(r.action==='contact')openContact()},650);
}
// Conversational contact capture, isolated from the Gemini conversation.
const captureLabels={
 pt:{
  captureStage:'Captando contato (teste)',leadPhone:'Telefone',leadChannel:'Canal de retorno',byPhone:'Retorno por telefone',
  captureConsent:'Posso registrar seu contato junto ao contexto que conversamos, para simular o retorno da equipe ConnSensy? Nesta prévia do site, use apenas dados fictícios. As informações ficam nesta sessão e não serão enviadas ao Gemini nem à equipe.',
  captureYes:'Sim, autorizo',captureCancel:'Continuar explorando sem registrar',captureName:'Perfeito! Como posso chamar você?',captureCompany:'Obrigada! De qual empresa você é? Se preferir, pode pular essa pergunta.',
  captureChannel:'Qual canal de retorno você prefere: e-mail ou telefone?',captureEmail:'E-mail',capturePhone:'Telefone',captureEmailAsk:'Qual e-mail devo registrar?',capturePhoneAsk:'Qual telefone devo registrar, com DDD ou código do país?',
  captureSkipCompany:'Pular empresa',captureConfirm:'Confirmar registro de teste',captureEdit:'Corrigir dados',captureRemove:'Excluir registro local',
  captureDeclined:'Sem problema! Podemos continuar conversando sem registrar seu contato.',captureInvalidName:'Não consegui identificar o nome. Informe apenas seu nome, ou escolha continuar sem registro.',captureInvalidCompany:'Informe apenas o nome da empresa (ou pule essa pergunta).',captureInvalidChannel:'Escolha e-mail ou telefone para continuarmos.',captureInvalidEmail:'Confira o formato do e-mail, por exemplo nome@exemplo.com.',captureInvalidPhone:'Informe um telefone válido, com 7 a 15 dígitos, incluindo DDD ou código de país quando aplicável.',
  captureInvalidConsent:'Para registrar seu contato, preciso da sua autorização. Você também pode continuar explorando sem registro.',captureInvalidReview:'Confira os dados acima e escolha confirmar, corrigir ou continuar sem registrar.',
  captureReview:'Confira os dados do contato antes de registrar:',captureReviewConsent:'Os dados estão corretos? Ao confirmar, o registro e o contexto da oportunidade ficarão apenas nesta sessão de teste.',
  captureSaved:'Obrigada! Seu lead de teste foi preparado junto ao contexto do projeto. Nenhum dado foi enviado à equipe. Revise a oportunidade e confirme o envio à planilha de teste.',captureRemoved:'O registro local de contato foi removido. Podemos continuar sem cadastro.',
  captureInvite:'Se quiser avançar com o projeto, posso registrar um contato de teste para preparar a conversa com nossa equipe.',
  captureProtected:'Para manter seus dados fora do Gemini, informe o e-mail ou telefone somente na captação local. Se enviou uma dúvida junto ao contato, reenvie a dúvida sem os dados pessoais.',
  capturePlaceholder:'Digite sua resposta…',captureNamePlaceholder:'Seu nome (fictício)',captureCompanyPlaceholder:'Empresa (fictícia)',captureEmailPlaceholder:'nome@exemplo.com',capturePhonePlaceholder:'(00) 00000-0000',
  captureRetake:'Voltar à captação',captureExistingCancel:'Sem alterações no registro de teste anterior. Podemos continuar conversando.'
 },
 en:{
  captureStage:'Capturing contact (test)',leadPhone:'Phone',leadChannel:'Follow-up channel',byPhone:'Phone follow-up',
  captureConsent:'May I record your contact details and our discussion context for a simulated ConnSensy team follow-up? Use fictional data only. The information stays in this session and is not sent to Gemini or our team.',
  captureYes:'Yes, I agree',captureCancel:'Keep exploring without recording',captureName:'Great! What should I call you?',captureCompany:'Thank you! Which company are you with? You can skip this question if you prefer.',
  captureChannel:'Which follow-up channel do you prefer: email or phone?',captureEmail:'Email',capturePhone:'Phone',captureEmailAsk:'Which email address should I record?',capturePhoneAsk:'Which phone number should I record, including area or country code?',
  captureSkipCompany:'Skip company',captureConfirm:'Confirm test record',captureEdit:'Correct details',captureRemove:'Delete local record',
  captureDeclined:'No problem! We can keep talking without recording your contact details.',captureInvalidName:'I could not identify the name. Enter just your name, or choose to continue without recording.',captureInvalidCompany:'Enter just the company name, or skip this question.',captureInvalidChannel:'Choose email or phone to continue.',captureInvalidEmail:'Check the email format, for example name@example.com.',captureInvalidPhone:'Enter a valid phone number with 7–15 digits, including area or country code when applicable.',
  captureInvalidConsent:'I need your permission to record your contact details. You can also keep exploring without recording.',captureInvalidReview:'Review the details above and choose confirm, correct, or continue without recording.',
  captureReview:'Please review your contact details before recording:',captureReviewConsent:'Are the details correct? If you confirm, the record and opportunity context will stay in this test session only.',
  captureSaved:'Thank you! Your test lead has been recorded with the project context. Nothing has been sent to our team. We can keep talking!',captureRemoved:'The local contact record has been removed. We can continue without registering.',
  captureInvite:'If you would like to move forward with your project, I can record a test contact to prepare a conversation with our team.',
  captureProtected:'To keep your details away from Gemini, provide email or phone only in the local contact capture. If you included a technical question, resend it without contact details.',
  capturePlaceholder:'Type your answer…',captureNamePlaceholder:'Your name (fictional)',captureCompanyPlaceholder:'Company (fictional)',captureEmailPlaceholder:'name@example.com',capturePhonePlaceholder:'+00 000 000 0000',
  captureRetake:'Return to contact capture',captureExistingCancel:'Your previous test record has not changed. We can keep talking.'
 }};
Object.assign(ui.pt,captureLabels.pt); Object.assign(ui.en,captureLabels.en);
// Draft is not an authorized lead until review confirmation.
let captureStep=null,contactDraft={},captureAccepted=false;
const contactFields=['name','company','email','phone','contactChannel','preference','consent','consentAt','recordedAt','consentVersion','notes'];
function hasContact(){return Boolean(lead.consent&&lead.name&&(lead.email||lead.phone))}
function capturePlaceholder(){return t(({name:'captureNamePlaceholder',company:'captureCompanyPlaceholder',email:'captureEmailPlaceholder',phone:'capturePhonePlaceholder'})[captureStep]||(captureStep?'capturePlaceholder':'placeholder'))}
function updateCapturePlaceholder(){$('message').placeholder=capturePlaceholder()}
function captureChips(){
 const options={consent:['captureYes','captureCancel'],name:['captureCancel'],company:['captureSkipCompany','captureCancel'],channel:['captureEmail','capturePhone','captureCancel'],email:['capturePhone','captureCancel'],phone:['captureEmail','captureCancel'],quantity:['captureCancel'],review:['captureConfirm','captureEdit','captureQuantity','captureCancel']};
 return options[captureStep]||[];
}
function sayCapture(k){add('assistant',t(k),k,'capture');requestBehavior('explaining')}
function captureAsk(stage,error=null){
 captureStep=stage;
 const keys={consent:'captureConsent',name:'captureName',company:'captureCompany',channel:'captureChannel',email:'captureEmailAsk',phone:'capturePhoneAsk',quantity:'captureQuantityAsk'};
 if(error)sayCapture(error);
 else if(stage==='review'){
   const values=[t('captureReview'),t('name')+': '+contactDraft.name,t('leadCompany')+': '+(contactDraft.company||t('none')),t(contactDraft.contactChannel==='email'?'captureEmail':'capturePhone')+': '+(contactDraft.email||contactDraft.phone),t('quantity')+': '+leadVal(lead.quantity),...(['application','need','project','interface','timeline'].filter(k=>lead[k]).map(k=>({application:bi('Aplicação','Application'),need:bi('Necessidade','Need'),project:bi('Projeto','Project'),interface:bi('Interface','Interface'),timeline:bi('Prazo','Timeline')})[k]+': '+leadVal(lead[k]))),t('captureReviewConsent')];
   add('assistant',values.join('\n\n'),null,'capture');requestBehavior('explaining');
 }else if(stage==='company'&&contactDraft.name){add('assistant',bi('Prazer, ','Nice to meet you, ')+contactDraft.name.split(/\s+/)[0]+'!\n\n'+t('captureCompany'),null,'capture');requestBehavior('explaining')}
 else sayCapture(keys[stage]);
 setSuggestions(captureChips());updateCapturePlaceholder();renderLead();renderAi();$('message').focus?.();
}
function openContact(){
 if(pending||leadSyncBusy)return;
 if(leadSyncState==='retry'){setSuggestions(['retryLead','more']);return}
 if(leadSyncPayload){add('assistant',t('leadSyncedEdit'),'leadSyncedEdit','capture');requestBehavior('explaining');return}
 if(captureStep){$('message').focus?.();return}
 offered=true;declined=false;
 if(!lead.intent)markIntent('purposeContact');
 contactDraft=hasContact()?Object.fromEntries(contactFields.filter(k=>lead[k]!==undefined).map(k=>[k,lead[k]])):{};
 captureAccepted=hasContact();
 captureAsk(captureAccepted?'review':'consent');
}
function resetCapture(){captureStep=null;contactDraft={};captureAccepted=false}
function endCapture(kind){
 const existing=hasContact();
 // Remove all capture transcript on cancellation/deletion; personal data not retained in an abandoned draft.
 if(kind!=='saved')messages=messages.filter(m=>m.source!=='capture');
 if(kind==='removed'){for(const k of contactFields)delete lead[k]}
 resetCapture();declined=kind!=='saved';offered=kind==='saved';if(step==='offer')step=null;
 sayCapture(kind==='saved'?'captureSaved':kind==='removed'?'captureRemoved':existing?'captureExistingCancel':'captureDeclined');
 setSuggestions(['tech','applications','more']);renderLead();renderAi();updateCapturePlaceholder();
}
const acceptWord=n=>/^(sim|sim autorizo|sim, autorizo|sim,? gostaria|sim,? pode|autorizo|aceito|concordo|pode|pode ser|yes|yes,? i agree|yes please|i agree|sure|ok)[.!]?$/.test(n);
const noContactWord=n=>/^(nao|nao,? obrigado|nao,? obrigada|nao quero contato|nao quero cadastrar|nao tenho interesse|nao quero informar|nao autorizo|cancelar|cancel|no|no,? thanks|not now|stop|prefiro continuar|continuar sem contato|continuar explorando sem registrar)[.!]?$/.test(n);
function isContactRequest(s,key){
 const n=normalize(s);
 if(['team','yesContact'].includes(key))return true;
 if(noContactWord(n))return false;
 return /\b(?:quero|gostaria de|preciso|podemos|posso) (?:falar|conversar) com (?:a |o |um |uma )?(?:equipe|consultor|consultora|daniel|gabriel|fundadores|alguem)\b|\b(?:quero contato|entrem em contato|me contatem|me liguem|quero registrar (?:meu )?contato|agendar (?:uma )?reuniao|talk to (?:your|the|our) team|please contact me|call me|schedule a meeting)\b/.test(n)
 ||(step==='offer'&&offered&&acceptWord(n));
}
const emailPattern=/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/;
function emailValue(s){
 const value=s.trim().replace(/^(?:meu e-?mail (?:é|e)|my email is)\s*[:=]?\s*/i,'');
 return value.length<=254&&emailPattern.test(value)?value:null
}
function phoneValue(s){
 const value=s.trim().replace(/^(?:meu telefone (?:é|e)|meu celular (?:é|e)|my phone (?:number )?is)\s*[:=]?\s*/i,'');
 const digits=value.replace(/\D/g,'');
 return /^[+\d().\s-]+$/.test(value)&&digits.length>=7&&digits.length<=15&&(!value.includes('+')||/^\+[^+]+$/.test(value))?value:null
}
function nameValue(s){
 const value=s.trim().replace(/^(?:meu nome (?:é|e)|me chamo|my name is|i am|i'm)\s*[:=]?\s*/i,'');
 return !/^(qual |como |quanto |what |how |where |why )/i.test(value)&&value.length>=2&&value.length<=120&&/^[\p{L}\p{M} .’'\-]+$/u.test(value)&&/\p{L}/u.test(value)&&!/[?]/.test(value)?value:null
}
function companyValue(s){const v=s.trim().replace(/^(?:minha empresa (?:é|e)|trabalho na|trabalho no|i work (?:at|for)|my company is)\s*[:=]?\s+/i,'');return v&&v.length<=150&&!/[?@<>\r\n]/.test(v)&&/\p{L}/u.test(v)?v:null}
function setChannel(channel){contactDraft.contactChannel=channel;contactDraft.preference=channel==='email'?'byEmail':'byPhone';delete contactDraft.email;delete contactDraft.phone}
function looksLikeContact(s){return /[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/.test(s)||/(?:^|[^\w])(?:\+\d{1,3}[ .-]?)?(?:\(\d{2,3}\)[ .-]?|\d{2,3}[ .-]?)\d{4,5}[ .-]?\d{4}(?=$|[^\w])/.test(s)}
function clearComposer(){clearTimeout(typingTimer);$('message').value='';$('message').style.height=''}
function handleContactInput(s,key){
 if(!s||pending)return false;
 const n=normalize(s);
 if(!captureStep){
   if(isContactRequest(s,key)){
     clearComposer();
     if(!looksLikeContact(s)){
       if(!key&&!/^(nao|no|not)\b/.test(n)){
         // Preserve explicitly recognizable commercial context in a combined request, without sending it to Gemini.
         if(/\b(fabricantes?|manufacturer[s]?|integradores?|integrator[s]?|oem)\b/.test(n))markIntent('purposeOEM');
         captureFacts(s,n,key);
       }
       add('user',s,key,'capture')
     }
     openContact();return true
   }
   if((key==='skip'&&offered)||(offered&&noContactWord(n))){clearComposer();declined=true;offered=false;if(step==='offer')step=null;sayCapture('captureDeclined');setSuggestions(['tech','applications','more']);renderLead();renderAi();return true}
   // Do not put obvious contact details in AI history or send them to the provider.
   if(looksLikeContact(s)){clearComposer();sayCapture('captureProtected');openContact();return true}
   return false
 }
 clearComposer();requestBehavior('idle');
 if(key==='captureCancel'||noContactWord(n)){endCapture('declined');return true}
 if(key==='captureRemove'&&captureStep==='review'&&hasContact()){endCapture('removed');return true}
 function entered(){add('user',s,key,'capture')}
 if(captureStep==='consent'){
   if(key==='captureYes'||acceptWord(n)){entered();captureAccepted=true;contactDraft.consentAt=new Date().toISOString();captureAsk('name')}
   else captureAsk('consent','captureInvalidConsent');
 }else if(captureStep==='name'){
   const value=nameValue(s);
   if(!value||key)captureAsk('name','captureInvalidName');else{entered();contactDraft.name=value;captureAsk('company')}
 }else if(captureStep==='company'){
   if(key==='captureSkipCompany'||/^(pular|sem empresa|nao tenho empresa|skip|no company|n\/a)[.!]?$/.test(n)){entered();delete contactDraft.company;captureAsk('channel')}
   else{const value=companyValue(s);if(!value||key||looksLikeContact(s))captureAsk('company','captureInvalidCompany');else{entered();contactDraft.company=value;captureAsk('channel')}}
 }else if(captureStep==='channel'||(captureStep==='email'&&key==='capturePhone')||(captureStep==='phone'&&key==='captureEmail')){
   if(key==='captureEmail'||/^(e-?mail|email)[.!]?$/.test(n)){entered();setChannel('email');captureAsk('email')}
   else if(key==='capturePhone'||/^(telefone|celular|phone|mobile|whatsapp)[.!]?$/.test(n)){entered();setChannel('phone');captureAsk('phone')}
   else if(!key&&emailValue(s)){entered();setChannel('email');contactDraft.email=emailValue(s);captureAsk('review')}
   else if(!key&&phoneValue(s)){entered();setChannel('phone');contactDraft.phone=phoneValue(s);captureAsk('review')}
   else captureAsk('channel','captureInvalidChannel')
 }else if(captureStep==='email'||captureStep==='phone'){
   const isEmail=captureStep==='email',value=(isEmail?emailValue:phoneValue)(s);
   if(!value||key)captureAsk(captureStep,isEmail?'captureInvalidEmail':'captureInvalidPhone');
   else{entered();contactDraft[isEmail?'email':'phone']=value;captureAsk('review')}
 }else if(captureStep==='quantity'){
   if(!key&&s.length<=120&&!looksLikeContact(s)){entered();lead.quantity=s;lead.quantityEvidence=true;captureAsk('review')}
   else captureAsk('quantity');
 }else if(captureStep==='review'){
   if(key==='captureQuantity'){entered();captureAsk('quantity')}
   else if(key==='captureEdit'||/^(corrigir|editar|edit|correct)[.!]?$/.test(n)){entered();captureAsk('name')}
   else if((key==='captureConfirm'||acceptWord(n)||/^(confirmar|confirmo|confirm|yes,? confirm)[.!]?$/.test(n))&&captureAccepted&&contactDraft.name&&(contactDraft.email||contactDraft.phone)){
     entered();
     for(const k of contactFields)delete lead[k];
     Object.assign(lead,contactDraft,{consent:true,consentVersion:'clara-prod-1',recordedAt:new Date().toISOString()});
     resetCapture();offered=false;step=null;setSuggestions([]);updateCapturePlaceholder();renderLead();void syncLeadToSheets()
   }else captureAsk('review','captureInvalidReview')
 }
 return true;
}
// Known values are removed from subsequent model context as a second local safeguard.
function omitKnownContact(s){
 let text=String(s||'');
 for(const k of ['name','company','email','phone']){
   for(const v of new Set([lead[k],contactDraft[k]])){
     if(typeof v==='string'&&v.length>=3){const escaped=v.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');text=text.replace(new RegExp(escaped,'gi'),'[contact omitted]')}
   }
 }
 return text;
}
function offerCaptureAfterReply(r,s,key,chips,previouslyOffered){
 if(hasContact()){const remaining=chips.filter(k=>!['yesContact','team','skip'].includes(k));return remaining.length?remaining:['tech','applications','more']}
 if(declined)return chips;
 if(r.contact_disposition==='requested'){
   // Model can suggest a capture but cannot authorize or register anything.
   openContact();return null
 }
 if(step==='offer'||offered&&!previouslyOffered){
   offered=true;return [...new Set(['yesContact','skip',...chips])].slice(0,4)
 }
 if(!previouslyOffered&&!offered&&(lead.partnerType||lead.application&&lead.need&&usefulFields().length>=3)){
   offered=true;add('assistant',t('captureInvite'),'captureInvite','capture');
   return [...new Set(['yesContact','skip',...chips])].slice(0,4)
 }
 return chips
}

$('contact').onclick=()=>openContact();
// Explicit, test-only forwarding of structured lead data. No conversation or API key.
let leadSyncPayload=null,leadSyncBusy=false,leadSyncState='idle',leadSyncError='',qualificationSaved=false;
Object.assign(ui.pt,{
 captureConsent:'Posso encaminhar sua solicitação à equipe ConnSensy? Para isso, vou pedir seu nome, empresa e meio de contato. Com sua autorização, enviarei também o resumo da aplicação. Consulte o aviso de privacidade no painel. Não informe dados sigilosos.',
 captureYes:'Continuar',captureReview:'Confira os dados para contato:',captureReviewConsent:'Você confirma os dados e autoriza o envio à equipe ConnSensy para retorno sobre sua aplicação?',captureConfirm:'Sim, confirmo e autorizo',captureQuantity:'Corrigir quantidade',captureQuantityAsk:'Qual é a quantidade estimada, incluindo unidade e período? Se não souber, informe “A definir”.',
 captureSaved:'Obrigada! Sua solicitação foi encaminhada à equipe ConnSensy. Podemos continuar conversando!',captureDeclined:'Tudo bem! Nenhum novo contato foi enviado. Podemos continuar conversando.',
 captureInvalidReview:'Confirme o envio, corrija os dados ou cancele.',captureProtected:'Para proteger seus dados, vamos tratar o contato separadamente da conversa técnica.',
 leadSyncedEdit:'Se precisar corrigir os dados que já enviou, fale com a equipe pelo formulário do site.',retryLead:'Tentar enviar novamente',
 captureExistingCancel:'Nenhum novo contato foi encaminhado. Podemos continuar conversando.',captureInvite:'Se desejar, posso encaminhar sua aplicação à equipe ConnSensy para dar continuidade.'
});
Object.assign(ui.en,{
 captureConsent:'May I forward your request to the ConnSensy team? I will ask for your name, company and preferred contact. With your authorization I will also share a summary of the application. See the privacy notice in the panel. Do not share confidential data.',
 captureYes:'Continue',captureReview:'Please review your contact details:',captureReviewConsent:'Do you confirm the details and authorize forwarding to our team so they can contact you about your application?',captureConfirm:'Yes, confirm and authorize',captureQuantity:'Correct quantity',captureQuantityAsk:'What is the estimated quantity, including unit and period? If unknown, say “To be determined”.',
 captureSaved:'Thank you! Your request was forwarded to the ConnSensy team. We can continue our conversation!',captureDeclined:'No problem! No new contact was sent. We can continue our conversation.',
 captureInvalidReview:'Confirm sending, correct details, or cancel.',captureProtected:'To protect your details, contact information is handled separately from technical chat.',
 leadSyncedEdit:'To correct details already sent, contact the team using the website form.',retryLead:'Retry sending',
 captureExistingCancel:'No new contact was forwarded. We can continue chatting.',captureInvite:'If you wish, I can forward your application to the ConnSensy team.'
});
function resetLeadSync(){leadSyncPayload=null;leadSyncBusy=false;leadSyncState='idle';leadSyncError='';qualificationSaved=false}
function renderLeadSync(){
 const el=$('leadDelivery');el.hidden=!leadSyncBusy&&leadSyncState!=='retry';
 el.textContent=leadSyncBusy?bi('Encaminhando sua solicitação…','Forwarding your request…'):bi('Envio não confirmado. Aguarde 35 segundos e tente novamente, ou use o formulário de contato do site.','Submission not confirmed. Wait 35 seconds before retrying, or use the site contact form.');
 $('reset').disabled=leadSyncBusy;
}
function buildLeadPayload(){
 const text=(k,n)=>String(lead[k]||'').replace(/[\u0000-\u001f\u007f]+/g,' ').trim().slice(0,n);
 const label=(k,n)=>String(leadVal(lead[k]||'')===t('none')?'':leadVal(lead[k])).replace(/[\u0000-\u001f\u007f]+/g,' ').trim().slice(0,n);
 const q=qualification();return {...q,summary:q.summary.slice(0,1600),lead_id:crypto.randomUUID(),demo:false,send_authorized:true,consent_version:"clara-prod-1",
 name:text('name',120),company:text('company',150),email:text('email',254),phone:text('phone',40),channel:lead.email?'email':'phone',
 intent:label('intent',120),partner_type:label('partnerType',120),application:label('application',200),need:label('need',200),project:label('project',200),
 interface:label('interface',160),quantity:label('quantity',120),timeline:label('timeline',120),language:lang,engine:aiMode==='gemini'?'gemini':'local',
 authorized_at:text('consentAt',40),recorded_at:text('recordedAt',40)};
}
async function syncLeadToSheets(){
 if(leadSyncBusy||leadSyncState==='sent'||!hasContact()||captureStep||pending||!aiStatus?.leads_configured||aiStatus.revision!==STUDIO_REVISION)return;
 if(lead.consentVersion!=='clara-prod-1')return;

 if(!leadSyncPayload)leadSyncPayload=buildLeadPayload();
 const id=session, payload=leadSyncPayload;
 leadSyncBusy=true;leadSyncError='';renderAi();renderLeadSync();
 try{
   const captcha=await stageCaptcha('CLARA_LEAD');
   const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),35000);
   let r,data;
   try{r=await apiFetch('/api/leads',{method:'POST',headers:{'Content-Type':'application/json','X-Clara-Token':aiStatus.token},body:JSON.stringify({...payload,recaptcha_token:captcha}),signal:ctl.signal});data=await readStageResponse(r)}
   finally{clearTimeout(timer)}
   if(id!==session)return;
   if(!r.ok||data?.ok!==true||data.lead_id!==payload.lead_id||data.simulated!==false||data.qualification_saved!==true)throw Error(data?.error||'lead_no_ack');
   qualificationSaved=true;leadSyncState='sent';sayCapture('captureSaved');setSuggestions(['tech','applications','more']);
 }catch(err){
   if(id!==session)return;
   leadSyncError=String(err.message||'lead_no_ack');leadSyncState='retry';add('assistant',bi('Não consegui confirmar o encaminhamento. Você pode tentar novamente ou usar o contato do site.','I could not confirm the submission. You can retry or use the website contact form.'),null,'capture');setSuggestions(['retryLead','more']);
   if(err.message==='session_required'){aiStatus=null;stageFailure='session_required'}
 }finally{if(id===session){leadSyncBusy=false;renderAi();renderLead()}}
}

$('composer').onsubmit=e=>{e.preventDefault();send($('message').value)};
$('message').onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();send(e.currentTarget.value)}};
$('message').oninput=e=>{
 const el=e.currentTarget;el.style.height='auto';el.style.height=Math.min(el.scrollHeight,100)+'px';clearTimeout(typingTimer);
 if(pending)return;
 if(!el.value.trim()){if(desired==='listening')requestBehavior('idle');return}
 if(desired==='listening')return;
 // Avoid changing to Listening for a quick tap on a suggestion or very short message.
 typingTimer=setTimeout(()=>{if(!pending&&$('message').value.trim()&&document.activeElement===$('message'))requestBehavior('listening',true)},350);
};
$('message').onblur=()=>{clearTimeout(typingTimer);if(!pending&&desired==='listening')requestBehavior('idle')};
function renderView(){}
function translate(){
 document.documentElement.lang=lang==='pt'?'pt-BR':'en';for(const el of document.querySelectorAll('[data-i]'))el.textContent=t(el.dataset.i);
 updateCapturePlaceholder();$('motion').textContent=t(motionEnabled&&!videoFailed?'pause':'resume');renderMessages();setSuggestions(suggestions);renderLead();renderView();renderState();renderAi();
}
$('lang').onchange=e=>{lang=e.target.value;translate()};
function reset(){
 aiController?.abort();aiController=null;aiNotice='';
 session++;clearTimeout(questionTimer);clearTimeout(typingTimer);pending=false;lead={};messages=[];step=null;asked=new Set();declined=false;offered=false;resetCapture();resetLeadSync();
 $('message').value='';$('message').style.height='';updateCapturePlaceholder();$('typing').hidden=true;$('send').disabled=false;
 add('assistant',t('greeting'),'greeting');setSuggestions(home);renderLead();requestBehavior('welcome');renderAi();
}
$('reset').onclick=()=>{if(messages.length>1&&!confirm(bi('Iniciar uma nova conversa? Os dados locais serão apagados. Solicitações já encaminhadas não são apagadas.','Start a new conversation? Local data will be cleared. Requests already forwarded are not deleted.')))return;reset()};

// Clara Studio 1.7 — optional Gemini mode; the local conversion and animation engines remain independent.
const aiMode='gemini';
let aiStatus=null,aiController=null,aiUsage=null,aiKnowledge=null,aiNotice='';
const techFields=['intent','partnerType','application','need','project','interface','quantity','timeline'];
const validChips=new Set([...home,...markets,...needs,...projects,...interfaces,...volumes,...timelines,...partnerTypes,'tech','applications','more','skipQuestion','skip','yesContact','price','roadmap','status']);
const STUDIO_REVISION='2.0';
const errorStrings={
 captcha_required:['Validação de segurança necessária.','Security verification required.'],
 session_limit:['Limite de sessões de teste atingido.','Test session limit reached.'],
 session_required:['Sessão expirada. Clique em Tentar novamente para continuar.','Session expired. Click Retry to continue.'],

 version_mismatch:['O servidor não corresponde à Rev. 1.8. Encerre as versões antigas e execute o inicializador desta pasta.','The server does not match Rev. 1.8. Close older versions and run the launcher in this folder.'],
 not_configured:['Chave não configurada. Reinicie o servidor para configurá-la.','No key configured. Restart the server to configure one.'],
 api_auth:['A API recusou a chave ou o acesso. Verifique o projeto no Google AI Studio.','The API rejected the key or access. Check your project in Google AI Studio.'],
 model_unavailable:['O modelo não está disponível para este projeto. Confira config.json e o AI Studio.','The model is unavailable for this project. Check config.json and AI Studio.'],
 api_payment:['Créditos Gemini insuficientes ou pagamento pendente. Confira o faturamento no AI Studio.','Insufficient Gemini credit or payment pending. Check AI Studio billing.'],
 api_quota:['O Google atingiu o limite de uso ou não liberou a cota. Consulte o AI Studio.','Google quota was reached or is unavailable. Check AI Studio.'],
 local_rate:['Aguarde alguns segundos (até um minuto) e tente novamente.','Wait a few seconds (up to one minute) and try again.'],
 local_daily:['Limite diário local atingido. Volte no próximo dia local ou revise config.json.','Local daily request limit reached. Return on the next local day or review config.json.'],
 local_tokens:['Teto local de tokens informados atingido. Nenhuma nova chamada será feita neste dia.','Local reported-token threshold reached. No new requests will be sent today.'],
 budget_error:['Não foi possível ler ou salvar o controle local de consumo. Verifique uso_local.json; as chamadas foram bloqueadas.','Usage ledger could not be read or written. Check uso_local.json; calls are blocked.'],
 knowledge_error:['A base de conhecimento está ausente, inválida ou excede o limite. Verifique os arquivos e manifesto.','Knowledge is missing, invalid or over its limit. Check the files and manifest.'],
 local_limit:['Limite de teste por execução atingido. Confira o consumo antes de reiniciar.','Pilot limit reached. Review usage before restarting.'],
 api_incomplete:['O Gemini não retornou uma resposta completa. Tente uma pergunta mais curta.','Gemini did not return a complete response. Try a shorter question.'],
 api_bad_request:['O Google não aceitou a requisição. Confira o modelo e a configuração.','Google rejected the request. Check the model and configuration.'],
 api_unavailable:['Não foi possível acessar o Gemini. Confira a conexão e tente novamente.','Could not reach Gemini. Check your connection and try again.'],
 default:['Falha no teste Gemini. Tente novamente.','Gemini test failed. Try again.']
};
function renderAi(){
 const ready=aiStatus?.configured===true,locked=pending||leadSyncBusy||stageBusy||!ready;
 $('contact').disabled=locked;$('lang').disabled=locked;$('send').disabled=locked;
 for(const chip of $('shortcuts').children||[])chip.disabled=locked;
 $('connection').hidden=ready;
 const retry=$('startStage');retry.hidden=ready||stageBusy||!stageFailure;retry.disabled=retry.hidden||stageFailure==='origin_mismatch';retry.textContent=bi('Tentar novamente','Retry');
 $('connectionText').textContent=stageFailure?bi('Clara está temporariamente indisponível. Tente novamente ou use o contato do site.','Clara is temporarily unavailable. Retry or use the site contact form.'):bi('Preparando conversa segura…','Preparing a secure conversation…');
 $('aiNotice').textContent=bi('Assistente virtual com IA. Evite informações sigilosas.','AI virtual assistant. Avoid confidential information.');
 $('aiError').textContent=aiNotice?bi('Não foi possível responder agora. Tente novamente ou use o contato do site.','Unable to reply now. Retry or use the site contact form.'):'';
 $('aiError').hidden=!aiNotice;renderLeadSync();
}
const stageOrigin=location.origin;
const config=window.CLARA_PUBLIC_CONFIG;
let stageKey='';
const allowedSite=()=>{try{return ['https://connsensy.com','https://www.connsensy.com'].includes(location.origin)&&config?.enabled===true&&/^https:\/\/[a-z0-9-]+(?:\.[a-z0-9-]+)*\.run\.app$/.test(config.apiBase)&& (window.parent===window||window.parent.location.origin===location.origin)}catch{return false}};
function apiFetch(path,options={}){if(!allowedSite())return Promise.reject(Error('origin_mismatch'));return fetch(config.apiBase+path,{...options,cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer'})}

let recaptchaLoader=null,stageBusy=false,stageFailure='';
function loadRecaptcha(){
 if(location.protocol!=='https:'||location.origin!==stageOrigin||!/^[-_a-zA-Z0-9]{40}$/.test(stageKey))return Promise.reject(Error('origin_mismatch'));
 if(window.grecaptcha?.enterprise)return Promise.resolve();
 if(!recaptchaLoader){
   recaptchaLoader=new Promise((resolve,reject)=>{
     const el=document.createElement('script');el.src='https://www.google.com/recaptcha/enterprise.js?render='+encodeURIComponent(stageKey);el.async=true;
     let done=false;const finish=(err)=>{if(done)return;done=true;clearTimeout(timer);if(err){el.remove();reject(Error(err))}else resolve()};
     const timer=setTimeout(()=>finish('captcha_unavailable'),30000);
     el.onerror=()=>finish('captcha_unavailable');
     el.onload=()=>{if(window.grecaptcha?.enterprise){window.grecaptcha.enterprise.ready(()=>finish())}else finish('captcha_unavailable')};
     document.head.append(el);
   }).catch(err=>{recaptchaLoader=null;throw err});
 }
 return recaptchaLoader;
}
async function stageCaptcha(action){
 await loadRecaptcha();
 let timer;
 try{
   const token=await Promise.race([window.grecaptcha.enterprise.execute(stageKey,{action}),new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('captcha_unavailable')),30000)})]);
   if(typeof token!=='string'||token.length<10)throw Error('captcha_unavailable');
   return token;
 }finally{clearTimeout(timer)}
}
async function readStageResponse(response){
 const ct=response.headers.get('content-type')||'';
 if(!ct.toLowerCase().includes('application/json')){
   throw Error(response.status===401||response.status===403?'proxy_auth':'invalid_response');
 }
 return response.json();
}
const stageErrors={
 proxy_auth:['Proxy do Cloud Run sem autenticação válida. Reinicie o proxy no Cloud Shell e tente novamente sem atualizar a página.','Cloud Run proxy authentication failed. Restart the proxy in Cloud Shell and retry without refreshing.'],
 invalid_response:['Resposta inesperada do servidor. Não repita o envio sem verificar o resultado.','Unexpected server response. Verify the result before retrying.'],
 lead_auth:['Apps Script recusou a assinatura. Confira o secret HMAC e as propriedades do script.','Apps Script rejected the signature. Check the HMAC secret and script properties.'],
 lead_invalid:['Registro de teste inválido. Revise os campos.','Invalid test record. Review the fields.'],
 lead_busy:['Envio em processamento; aguarde 35 segundos.','Submission processing; wait 35 seconds.'],
 lead_quota:['Limite de leads de teste atingido.','Test lead limit reached.'],
 lead_sheet:['Planilha ou cabeçalho de teste incompatível. Confira Leads_Teste.','Test spreadsheet or header mismatch. Check Leads_Teste.'],
 lead_redirect:['Destino de teste não autorizado ou implantação indisponível.','Test destination not authorized or deployment unavailable.'],
 lead_not_configured:['Secrets do backend ausentes ou inválidos.','Backend secrets absent or invalid.'],
 lead_no_ack:['Envio sem confirmação. Aguarde 35 segundos e confira a planilha; repetir o mesmo ID evita duplicidade.','Submission not confirmed. Wait 35 seconds and check spreadsheet; retrying the same ID avoids duplicates.'],
 origin_mismatch:['URL de teste diferente da origem autorizada. Confira o endereço do Cloud Shell.','Test URL differs from allowed origin. Check the Cloud Shell address.'],
 captcha_required:['reCAPTCHA necessário.','reCAPTCHA required.'],
 captcha_rejected:['reCAPTCHA recusou a avaliação. Tente novamente após interagir com a página.','reCAPTCHA rejected the assessment. Try again after interacting with the page.'],
 captcha_unavailable:['Não foi possível concluir o reCAPTCHA. Verifique a conexão e a configuração.','reCAPTCHA unavailable. Check connection and configuration.'],
 session_required:['Sessão expirada. Clique em Tentar novamente.','Session expired. Click Retry.'],
 assessment_limit:['Limite diário de avaliações alcançado.','Daily assessment limit reached.'],
 session_limit:['Limite de sessões alcançado.','Session limit reached.'],
 budget_error:['Controle de limites indisponível; chamadas bloqueadas.','Usage ledger unavailable; calls blocked.'],
 forbidden:['Origem não autorizada.','Origin not allowed.'],
 version_mismatch:['Versão inesperada do backend.','Unexpected backend version.']
};
Object.assign(errorStrings,stageErrors);
// Opening the panel only authenticates. A technical message is required before any Gemini call.
async function initAi(){
 if(stageBusy||pending||leadSyncBusy||aiStatus?.configured)return;
 if(!allowedSite()){stageFailure='origin_mismatch';renderAi();return}
 stageBusy=true;stageFailure='';aiNotice='';renderAi();
 try{
   const cfg=await apiFetch('/api/config',{signal:AbortSignal.timeout(15000)});
   const info=await readStageResponse(cfg);
   if(!cfg.ok||info?.version!=='27.0'||info?.mode!=='production'||!/^[-_a-zA-Z0-9]{40}$/.test(info.site_key))throw Error('default');
   stageKey=info.site_key;
   const token=await stageCaptcha('CLARA_SESSION');
   const ctl=new AbortController();const timer=setTimeout(()=>ctl.abort(),40000);
   let r,data;
   try{r=await apiFetch('/api/session',{method:'POST',cache:'no-store',headers:{'Content-Type':'application/json'},body:JSON.stringify({recaptcha_token:token}),signal:ctl.signal});data=await readStageResponse(r)}
   finally{clearTimeout(timer)}
   if(!r.ok)throw Error(data?.error||'default');
   if(data.revision!==STUDIO_REVISION||data.backend_revision!=='27.0'||data.mock_ai!==false||data.mock_leads!==false||typeof data.token!=='string'||data.configured!==true)throw Error('version_mismatch');
   aiStatus=data;aiUsage=null;aiKnowledge=null;stageFailure='';aiNotice='';
 }catch(err){
   aiStatus=null;stageFailure=Object.hasOwn(errorStrings,err.message)?err.message:'default';
 }finally{stageBusy=false;renderAi()}
}
$('startStage').onclick=initAi;
function geminiHistory(){
 return messages.filter(m=>m.source!=='error'&&m.source!=='capture'&&m.key!=='saved'&&m.key!=='greeting').slice(-9).map(m=>({role:m.role,content:omitKnownContact(m.content).slice(0,1500)}));
}
function applyGemini(r,s,key){
 for(const k of techFields){
   const v=r.facts?.[k];
   if(k!=='quantity'&&typeof v==='string'&&v.trim())setFact(k,v);
 }
 if(key==='skipQuestion'&&step&&step!=='offer')asked.add(step);
 // Refusal is persistent until the visitor explicitly renews contact interest.
 const explicitRefusal=key==='skip'||/\b(nao quero contato|sem contato|nao envie|no contact|do not contact|don.t contact|no thanks)\b/.test(normalize(s));
 if(explicitRefusal||r.contact_disposition==='declined'){declined=true;offered=false}
 if(!explicitRefusal&&!declined&&r.contact_disposition==='requested')offered=true;
 step=['partnerType','application','need','project','interface','quantity','timeline','offer'].includes(r.next_step)?r.next_step:null;
 let chips=Array.isArray(r.chips)?r.chips.filter(k=>validChips.has(k)).slice(0,4):[];
 if(declined){chips=chips.filter(k=>!['team','yesContact'].includes(k));if(step==='offer')step=null}
 if(!declined&&r.contact_disposition==='requested'&&!chips.some(k=>['team','yesContact'].includes(k)))chips=['team',...chips].slice(0,4);
 if(!declined&&chips.some(k=>['yesContact','team'].includes(k))&&step==='offer')offered=true;
 if(!chips.length)chips=declined?['tech','applications','more']:['tech','applications','more','team'];
 return chips
}
async function sendGemini(raw,key=null){
 const s=String(raw||'').trim().slice(0,1500);
 if(!s||pending||stageBusy||leadSyncBusy||!aiStatus?.configured)return;
 if(aiStatus.revision!==STUDIO_REVISION){aiNotice='version_mismatch';stageFailure='version_mismatch';aiStatus=null;renderAi();return}
 if(key==='retryLead'&&leadSyncState==='retry'){return syncLeadToSheets()}
 observeQuantity(s,key);observeProfile(s,key);if(handleContactInput(s,key))return;
 clearTimeout(typingTimer);$('message').value='';$('message').style.height='';
 add('user',s,key);const sentMessage=messages[messages.length-1];aiNotice='';pendingUI(true);renderAi();requestBehavior('idle');
 const id=session,controller=new AbortController();aiController=controller;
 const timer=setTimeout(()=>controller.abort(),40000);
 try{
   const body={language:lang,history:geminiHistory(),facts:Object.fromEntries(techFields.filter(k=>lead[k]).map(k=>[k,omitKnownContact(lead[k])])),skipped:[...asked],declined,contact_recorded:hasContact()};
   const resp=await apiFetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json','X-Clara-Token':aiStatus.token},body:JSON.stringify(body),signal:controller.signal});
   const data=await readStageResponse(resp);
   if(id!==session)return;
   if(data.simulated===true)throw Error('version_mismatch');
   if(typeof data.remaining==='number')aiStatus.remaining=data.remaining;
   if(data.budget)aiStatus.budget=data.budget;
   if(typeof data.usage?.totalTokenCount==='number')aiUsage=data.usage;
   if(data.usage?.knowledge)aiKnowledge=data.usage.knowledge;
   if(!resp.ok)throw Error(data.error||'default');
   if(data.simulated!==false||data.model!==aiStatus.model)throw Error('version_mismatch');
   const r=data.result;if(!r||typeof r.reply!=='string'||!r.reply.trim())throw Error('api_incomplete');
   const previouslyOffered=offered;
    const chips=applyGemini(r,s,key);
   pendingUI(false);
   add('assistant',r.reply,null,'gemini');const nextChips=offerCaptureAfterReply(r,s,key,chips,previouslyOffered);if(nextChips)setSuggestions(nextChips);renderLead();requestBehavior('explaining');
 }catch(err){
   if(id!==session)return;
   aiNotice=Object.hasOwn(errorStrings,err.message)?err.message:'default';
   if(err.message==='session_required'){aiStatus=null;stageFailure='session_required'}
   sentMessage.source='error';renderMessages();pendingUI(false);requestBehavior('idle');
   // Do not silently replace the model with scripted text; leave the original question editable.
   $('message').value=s;$('message').style.height='';
 }finally{
   clearTimeout(timer);
   if(id===session){aiController=null;renderAi()}
 }
}

/* WIA Studio 1.1: Lab 4.0 playback semantics, applied to the approved JSON.
   Conversation requests keep calibrated In/Out; automatic Listening may exit its loop early. */
const videos={};const stage=$('stage'),canvas=$('fade'),ctx=canvas.getContext('2d');
const stageAlpha=window.CLARA_ALPHA,packedStage=!!stageAlpha?.needsPacked();
const iosStage=typeof navigator!=='undefined'&&(/iPhone|iPad|iPod/i.test(navigator.userAgent||'')||(/Mac/i.test(navigator.platform||'')&&navigator.maxTouchPoints>1));
let alphaRenderer=null;
function packedFrame(e,check=false){
 if(!alphaRenderer)alphaRenderer=stageAlpha.createRenderer(640);
 return alphaRenderer.frame(e,check)
}
let motionBootstrapped=false;
let motionEnabled=!matchMedia('(prefers-reduced-motion: reduce)').matches,engineRunning=false,desired='idle',current='idle_loop',behavior='idle',mode='loading',epoch=0,videoFailed=false;
let manualHold=false,labCycle=false,cycleIndex=0,lastFade=0,hasFrame=false,clipCancel=null,idleCancel=null,holdCancel=null;
let suspendedByParent=false,parentPageHidden=false,pageDormant=false,retryTimer=null,failureTimes=[],lastProgress=performance.now();
// Only an early exit from the automatic Listening loop uses this brief additional fade.
const LISTENING_EARLY_EXIT_FADE_MS=250;
for(const [key,src] of Object.entries(sources)){
 const e=document.createElement('video');e.muted=true;e.defaultMuted=true;e.playsInline=true;e.preload='none';e.setAttribute('aria-hidden','true');e.disablePictureInPicture=true;e.loop=false;e.dataset.src=packedStage?stageAlpha.source(src,true):src;
 const g=calibration.clips[key].geometry;e.style.transform='translate('+g.x/640*100+'%,'+g.y/640*100+'%) scale('+g.z/100+')';stage.insertBefore(e,canvas);videos[key]=e;
}
function draw(e,k,check=false){const g=calibration.clips[k].geometry,source=packedStage?packedFrame(e,check):e;ctx.save();try{ctx.translate(320+g.x,320+g.y);ctx.scale(g.z/100,g.z/100);ctx.drawImage(source,-320,-320,640,640)}finally{ctx.restore()}}
const fadeMap={'idle_loop:welcome_in':'fadeIn','welcome_in:welcome_out':'fadeHold','welcome_hold:welcome_out':'fadeHold','welcome_out:idle_loop':'fadeOut','idle_loop:idle_loop':'fadeLoop','idle_loop:listening_in':'fadeListenIn','listening_in:listening_loop':'fadeListenLoop','listening_loop:listening_loop':'fadeListenRepeat','listening_loop:listening_out':'fadeListenReturn','listening_out:idle_loop':'fadeListenOut','idle_loop:explaining_in':'fadeExplainIn','explaining_in:explaining_loop':'fadeExplainLoop','explaining_loop:explaining_loop':'fadeExplainRepeat','explaining_loop:explaining_out':'fadeExplainReturn','explaining_out:idle_loop':'fadeExplainOut'};
function fadeMs(old,k){return calibration.crossfade.enabled?(calibration.crossfade[fadeMap[old+':'+k]]||0):0}
function physicalKey(k=current){return k==='welcome_hold'?'welcome_in':k}
function renderState(){
 const label=videoFailed?'videoError':!engineAllowed()?'paused':mode==='loading'?'loading':behavior+'Label';
 $('state').textContent=t(label);$('motionDot').style.background=videoFailed?'#ce7135':!engineAllowed()?'#a2afba':'#25a590';
}
function requestBehavior(next,typing=false,manual=false){
 if(typing&&desired===next&&!manualHold&&!labCycle)return;
 labCycle=false;manualHold=manual&&next!=='idle';desired=next;
 // Idle can be interrupted immediately; automatic Listening checks for an exit on its next video frame. In / Out stay calibrated.
 if(behavior==='idle'&&next!=='idle'&&idleCancel)idleCancel();
 if(current==='welcome_hold'&&holdCancel&&(!manualHold||next!=='welcome'))holdCancel();
 renderState();ensureMotion();
}
for(const b of document.querySelectorAll('[data-state]'))b.onclick=()=>requestBehavior(b.dataset.state,false,true);

// All asynchronous playback phases can be cancelled immediately on suspension.
const phaseCancels=new Set();
function phase(work,ms,message){
 return new Promise((resolve,reject)=>{
   let settled=false,timer=null,cleanup=()=>{};
   function finish(err){if(settled)return;settled=true;clearTimeout(timer);phaseCancels.delete(cancel);cleanup();if(err)reject(err);else resolve()}
   const cancel=()=>finish();phaseCancels.add(cancel);
   timer=setTimeout(()=>finish(Error(message)),ms);
   try{cleanup=work(()=>finish(),err=>finish(err))||(()=>{});if(settled)cleanup()}catch(err){finish(err)}
 });
}
function ready(e){
 if(e.readyState>=2)return Promise.resolve();
 return phase((ok,fail)=>{
  const bad=()=>fail(Error('Falha ao carregar vídeo'));
  e.addEventListener('loadeddata',ok,{once:true});e.addEventListener('error',bad,{once:true});
  if(packedStage){e.addEventListener('canplay',ok,{once:true});e.addEventListener('playing',ok,{once:true})}
  e.preload='auto';
  if(!e.getAttribute('src')){e.src=e.dataset.src;e.load()}else if(e.error){e.load()}
  if(e.readyState>=2)ok();
  return()=>{e.removeEventListener('loadeddata',ok);e.removeEventListener('error',bad);if(packedStage){e.removeEventListener('canplay',ok);e.removeEventListener('playing',ok)}}
 },90000,'Falha ao carregar vídeo')
}
function seek(e,time){if(!e.seeking&&Math.abs(e.currentTime-time)<.0001)return Promise.resolve();return phase((ok,fail)=>{const bad=()=>fail(Error('Falha ao posicionar vídeo'));e.addEventListener('seeked',ok,{once:true});e.addEventListener('error',bad,{once:true});try{e.currentTime=time}catch(err){fail(err)}return()=>{e.removeEventListener('seeked',ok);e.removeEventListener('error',bad)}},30000,'Falha ao posicionar vídeo')}
function safePlay(e){return phase((ok,fail)=>{Promise.resolve(e.play()).then(ok,fail)},30000,'A reprodução não iniciou')}
function valid(token){return token===epoch&&engineAllowed()}
function watchClip(e,k,token,interruptible){
 // Same inclusive frame boundary as Lab Rev. 4.0: use the frame presented by the browser,
 // not the advancing currentTime or the exclusive end time.
 const cut=calibration.clips[k],fps=calibration.fps;
 return new Promise((resolve,reject)=>{
   let settled=false,handle=null,rv=false,frameTimer=null,seenFrame=false,interruptRequested=false,lastVideoFrame=-1;
   function cleanup(){if(handle!==null){if(rv&&e.cancelVideoFrameCallback)e.cancelVideoFrameCallback(handle);else if(!rv)cancelAnimationFrame(handle)}clearTimeout(frameTimer);e.removeEventListener('ended',onEnded);e.removeEventListener('error',onError);if(clipCancel===cancel)clipCancel=null;if(idleCancel===interrupt)idleCancel=null}
   function end(reason,frame){if(settled)return;settled=true;cleanup();e.pause();resolve({reason,frame})}
   function cancel(){end('cancelled')}
   function interrupt(){interruptRequested=true;if(seenFrame)end('idle-interrupt')}
   function onEnded(){end('ended')}
   function onError(){if(settled)return;settled=true;cleanup();e.pause();reject(Error('Falha de reprodução: '+k))}
   function tick(now,meta){if(settled)return;if(!valid(token)){cancel();return;}seenFrame=true;
     const f=packedStage?Math.floor(e.currentTime*fps+0.0001):Math.round((meta?.mediaTime??e.currentTime)*fps);
     if(f!==lastVideoFrame){
       if(packedStage){try{if(e.readyState>=2){ctx.clearRect(0,0,640,640);draw(e,k)}}catch{onError();return}}
       lastVideoFrame=f;lastProgress=performance.now();armWatchdog()
     }
     if(f>=cut.last_frame_inclusive){end('last-frame',f);return}
     if(interruptible===true&&(interruptRequested||(!labCycle&&desired!=='idle'))){end('idle-interrupt',f);return}
      if(interruptible==='listening'&&!labCycle&&desired!=='listening'){end('listening-interrupt',f);return}
     schedule()
   }
   function schedule(){rv=!packedStage&&typeof e.requestVideoFrameCallback==='function';handle=rv?e.requestVideoFrameCallback(tick):requestAnimationFrame(tick)}
   clipCancel=cancel;if(interruptible===true)idleCancel=interrupt;
   e.addEventListener('ended',onEnded,{once:true});e.addEventListener('error',onError,{once:true});
   // Watch only absence of frame progress, never total time spent in a clip.
   function armWatchdog(){clearTimeout(frameTimer);frameTimer=setTimeout(()=>{if(!settled&&valid(token))onError();else cancel()},10000)}
   armWatchdog();
   if(e.ended){onEnded();return}schedule();
 })
}
async function playPackedClip(k,token,interruptible=false,fadeOverride=null){
 if(!valid(token))return;
 const previous=current,old=videos[physicalKey(previous)],e=videos[k],ms=hasFrame?(fadeOverride!==null&&calibration.crossfade.enabled?fadeOverride:fadeMs(previous,k)):0;
 old?.pause();mode='loading';
 // Retain the old transparent image while the next file buffers, including transitions without a fade.
 let snap=null;
 if(hasFrame&&old?.readyState>=2){
   ctx.clearRect(0,0,640,640);draw(old,physicalKey(previous));canvas.hidden=false;
   if(ms){snap=document.createElement('canvas');snap.width=snap.height=640;snap.getContext('2d').drawImage(canvas,0,0)}
 }
 // The packed RGB+mask video must never be exposed. Keep the decoder in the
 // layout (opacity zero) for iOS muted inline playback.
 for(const v of Object.values(videos)){v.classList.toggle('active',v===e);v.style.opacity='0'}
 // Safari may defer loadeddata until play() is requested. Start the load and
 // muted playback together, then seek the calibrated first frame.
 await Promise.all([ready(e),safePlay(e)]);if(!valid(token))return;
 e.pause();
 await seek(e,calibration.clips[k].first_frame/calibration.fps);if(!valid(token))return;
 // Validate the decoded mask before hiding the static image or previous frame.
 packedFrame(e,true);
 current=k;hasFrame=true;lastFade=ms;mode='playing';renderState();
 if(!snap){ctx.clearRect(0,0,640,640);draw(e,k);canvas.hidden=false}
 $('poster').hidden=true;
 await safePlay(e);if(!valid(token))return;
 if(snap){
   const begin=performance.now();
   await phase((resolve,reject)=>{
      let handle=null;
      function frame(now){
        if(!valid(token)){resolve();return}
        try{
          lastProgress=performance.now();const a=Math.min(1,(now-begin)/ms);
          ctx.clearRect(0,0,640,640);ctx.globalAlpha=1-a;ctx.drawImage(snap,0,0);
          ctx.globalCompositeOperation='lighter';ctx.globalAlpha=a;draw(e,k);
          ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
          if(a<1)handle=requestAnimationFrame(frame);else resolve()
        }catch(err){ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';reject(err)}
      }
      handle=requestAnimationFrame(frame);return()=>{if(handle!==null)cancelAnimationFrame(handle)}
   },8000,'Falha na transição');
   if(!valid(token))return;
 }
 // Canvas remains visible throughout the entire packed clip.
 const end=await watchClip(e,k,token,interruptible);
 if(valid(token)&&end?.reason==='last-frame'&&end.frame>calibration.clips[k].last_frame_inclusive){
   await seek(e,calibration.clips[k].last_frame_inclusive/calibration.fps);
   if(valid(token)){ctx.clearRect(0,0,640,640);draw(e,k)}
 }
 return end
}
async function playClip(k,token,interruptible=false,fadeOverride=null){
 if(packedStage)return playPackedClip(k,token,interruptible,fadeOverride);
 if(!valid(token))return;
 const previous=current,old=videos[physicalKey(previous)],e=videos[k],ms=hasFrame?(fadeOverride!==null&&calibration.crossfade.enabled?fadeOverride:fadeMs(previous,k)):0;
 old?.pause();mode='loading';
 // Lab 4.0: freeze the preceding image throughout the calibrated fade.
 canvas.hidden=true;
 let snap=null;
 if(ms&&old?.readyState>=2){ctx.clearRect(0,0,640,640);draw(old,physicalKey(previous));snap=document.createElement('canvas');snap.width=snap.height=640;snap.getContext('2d').drawImage(canvas,0,0);canvas.hidden=false}
 await ready(e);if(!valid(token))return;
 await seek(e,calibration.clips[k].first_frame/calibration.fps);if(!valid(token))return;
 for(const v of Object.values(videos)){v.classList.toggle('active',v===e);v.style.opacity='1'}
 $('poster').hidden=true;current=k;hasFrame=true;lastFade=ms;mode='playing';renderState();
 if(snap)e.style.opacity='0';
 await safePlay(e);if(!valid(token))return
 if(snap){
   const begin=performance.now();
   await phase(resolve=>{let handle=null;function frame(now){if(!valid(token)){resolve();return}lastProgress=performance.now();const a=Math.min(1,(now-begin)/ms);ctx.clearRect(0,0,640,640);ctx.globalAlpha=1-a;ctx.drawImage(snap,0,0);ctx.globalCompositeOperation='lighter';ctx.globalAlpha=a;draw(e,k);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';if(a<1)handle=requestAnimationFrame(frame);else resolve()}handle=requestAnimationFrame(frame);return()=>{if(handle!==null)cancelAnimationFrame(handle)}},8000,'Falha na transição');
   if(!valid(token))return;
   canvas.hidden=true;e.style.opacity='1';
 }
 if(!valid(token)){e.pause();return}
 const end=await watchClip(e,k,token,interruptible);
 // If decoding skips the cut frame, recover it before the next transition is captured.
 if(valid(token)&&end?.reason==='last-frame'&&end.frame>calibration.clips[k].last_frame_inclusive)await seek(e,calibration.clips[k].last_frame_inclusive/calibration.fps);
  return end;
}
function holdWelcome(token,manual){
 current='welcome_hold';renderState();
 return new Promise(resolve=>{
   let timer=null;const complete=()=>{clearTimeout(timer);if(holdCancel===complete)holdCancel=null;resolve()};holdCancel=complete;
   if(!valid(token)||desired!=='welcome'&&!labCycle){complete();return}
   if(!manual)timer=setTimeout(complete,1200);
 });
}
async function runEngine(){
 if(engineRunning||!engineAllowed()||videoFailed||retryTimer!==null)return;engineRunning=true;const token=++epoch;lastProgress=performance.now();
 try{
   behavior='idle';mode='loading';renderState();
   // Load only the current clip; conversation and CAPTCHA never wait for media.
   while(valid(token)){
     behavior='idle';await playClip('idle_loop',token,!labCycle);if(!valid(token))break;
     if(labCycle){desired=['welcome','listening','explaining'][cycleIndex%3];cycleIndex++}
     if(desired==='idle')continue;
     const next=desired;behavior=next;renderState();
     if(next==='welcome'){
       await playClip('welcome_in',token);if(!valid(token))break;
       // Lab hold: manual waits for Idle, automatic uses 1.2 s.
       await holdWelcome(token,manualHold&&!labCycle&&desired==='welcome');if(!valid(token))break;
       await playClip('welcome_out',token);if(desired==='welcome')desired='idle';
     }else{
        // Preserve all original Lab/manual paths, but respond to automatic Listening promptly.
       const quickListening=next==='listening'&&!manualHold&&!labCycle;
       await playClip(next+'_in',token);if(!valid(token))break;
       let earlyExit=false;
       // If the visitor already submitted during In, go straight to the matching Out.
       if(!quickListening||desired===next||labCycle){
         do{
           const end=await playClip(next+'_loop',token,quickListening?'listening':false);if(!valid(token))break;
           earlyExit=end?.reason==='listening-interrupt';
           if(labCycle||(!manualHold&&next==='explaining')){if(desired===next)desired='idle';break}
         }while(desired===next&&valid(token));
       }
       if(!valid(token))break;
       await playClip(next+'_out',token,false,earlyExit?LISTENING_EARLY_EXIT_FADE_MS:null);
     }
     // All state changes pass through Idle and its own calibrated fade.
   }
 }catch(err){if(valid(token))failPlayback(err)}
 finally{engineRunning=false;if(engineAllowed()&&token!==epoch&&!videoFailed&&retryTimer===null)ensureMotion()}
}
// User preference is independent of automatic suspension and decoder recovery.
function engineAllowed(){return motionEnabled&&(!iosStage||packedStage)&&!document.hidden&&!suspendedByParent&&!parentPageHidden&&!pageDormant}
function stopPlayback(){
 epoch++;
 for(const cancel of [...phaseCancels])cancel();
 clipCancel?.();holdCancel?.();
 for(const v of Object.values(videos)){v.pause();v.classList.remove('active');v.style.opacity='1'}
 canvas.hidden=true;$('poster').hidden=false;hasFrame=false;mode='paused';
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
 current='idle_loop';behavior='idle';lastProgress=performance.now();
}
function clearRetry(){clearTimeout(retryTimer);retryTimer=null}
function ensureMotion(){if(motionBootstrapped&&engineAllowed()&&!engineRunning&&!videoFailed&&retryTimer===null)runEngine()}
function recoverMotion(force=false){
 if(!engineAllowed()){clearRetry();stopPlayback();renderState();return}
 // Visible again: abandon any stale epoch, but keep conversation and desired behavior.
 const stale=engineRunning&&hasFrame&&mode==='playing'&&performance.now()-lastProgress>10000;
 if(force||videoFailed||stale){
  clearRetry();failureTimes=[];videoFailed=false;stopPlayback();
 }
 $('motion').textContent=t(motionEnabled&&!videoFailed?'pause':'resume');
 renderState();ensureMotion();
}
function failPlayback(err){
 console.warn('Clara: retomada da animação após falha de mídia.',err?.message||'');
 stopPlayback();videoFailed=true;$('motion').textContent=t('resume');renderState();
 const now=performance.now();failureTimes=failureTimes.filter(x=>now-x<60000);failureTimes.push(now);
 // Two automatic retries per minute. Returning to the page retries again;
 // deliberate manual pause remains respected. No conversation reset.
 if(engineAllowed()&&failureTimes.length<3){
  retryTimer=setTimeout(()=>{retryTimer=null;if(!engineAllowed())return;videoFailed=false;$('motion').textContent=t('pause');renderState();ensureMotion()},failureTimes.length===1?500:1500);
 }
}
$('motion').onclick=()=>{
 if(videoFailed&&motionEnabled){recoverMotion(true);return}
 motionEnabled=!motionEnabled;videoFailed=false;failureTimes=[];clearRetry();
 $('motion').textContent=t(motionEnabled?'pause':'resume');
 if(!motionEnabled){stopPlayback();renderState()}
 else recoverMotion(true);
};
document.addEventListener('visibilitychange',()=>recoverMotion(true));
window.addEventListener('focus',()=>recoverMotion());
window.addEventListener('pageshow',event=>{pageDormant=false;if(event.persisted)recoverMotion(true)});
window.addEventListener('pagehide',()=>{pageDormant=true;clearRetry();stopPlayback()});

const baseTranslate=translate;
translate=function(){
 baseTranslate();
 $('privacyLink').textContent=bi('Privacidade','Privacy');
 $('captchaText').textContent=bi('Este site é protegido pelo reCAPTCHA.','This site is protected by reCAPTCHA.');
 $('captchaPrivacy').textContent=bi('Privacidade do Google','Google Privacy');
 $('captchaTerms').textContent=bi('Termos do Google','Google Terms');
 $('embedClose').setAttribute('aria-label',bi('Minimizar Clara','Minimize Clara'));
 $('reset').setAttribute('aria-label',bi('Nova conversa','New conversation'));
};
function askParentClose(){if(window.parent!==window)window.parent.postMessage({source:'clara-v25',type:'close'},location.origin)}
$('embedClose').onclick=askParentClose;
$('lang').value=lang;
window.addEventListener('message',event=>{
 if(event.origin!==location.origin||event.source!==window.parent||!event.data||event.data.source!=='connsensy-v25')return;
 if(event.data.type==='language'&&['pt','en'].includes(event.data.lang)&&event.data.lang!==lang){
  lang=event.data.lang;$('lang').value=lang;translate();
 }
 if(event.data.type==='close'&&!suspendedByParent){suspendedByParent=true;recoverMotion(true)}
 if(event.data.type==='open'&&suspendedByParent){suspendedByParent=false;recoverMotion(true)}
 if(event.data.type==='page-hidden'&&!parentPageHidden){parentPageHidden=true;recoverMotion(true)}
 if(event.data.type==='page-visible'&&parentPageHidden){parentPageHidden=false;recoverMotion(true)}
 if(event.data.type==='resume-motion')recoverMotion();
});
document.addEventListener('keydown',event=>{
 if(event.key==='Escape'&&window.parent!==window){event.preventDefault();askParentClose()}
});
reset();translate();
if(window.parent!==window)window.parent.postMessage({source:'clara-v25',type:'ready'},location.origin);
// Let the panel paint first; do not compete with security verification for bandwidth.
setTimeout(()=>{void initAi().finally(()=>{motionBootstrapped=true;ensureMotion()})},0);
