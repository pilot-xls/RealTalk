// Cada fonte sustenta uma situação. As falas são adaptações pedagógicas originais.
// As linhas usam o formato título | interlocutor | tradução da palavra | quatro pares EN/PT.
// O asterisco identifica a palavra do exercício na resposta de quem estuda.
const cases = [
{
 name:'No aeroporto',category:'Viagens',icon:'plane',heading:'A tua mala não chegou. Pede ajuda no balcão de bagagem em Lisboa.',
 source:'The Irish Times · 2008',url:'https://www.irishtimes.com/life-and-style/travel/travel-tales-1.1275914',
 fact:'Uma passageira que chegou a Lisboa soube ao balcão que a bagagem tinha ficado em Dublin. A mala chegou a Lisboa 24 horas depois e seguiu para uma estação de autocarros, onde a passageira teve de a ir buscar.',
 script:`O voo de origem|Assistente|voei|Where did you fly in from?|De onde veio?|I *flew in from Dublin.|Vim de avião de Dublin.|Did you check in a bag there?|Entregou lá alguma mala para o porão?|Yes, but it never came out.|Sim, mas nunca apareceu no tapete.
A espera no tapete|Amigo|esperei|Did you get your suitcase?|Recebeste a tua mala?|No, I *waited until the belt stopped.|Não, esperei até o tapete parar.|What did you do then?|E depois, o que fizeste?|I went straight to the baggage desk.|Fui logo ao balcão de bagagem.
A entrega da mala|Amigo|fui buscar|How did you get your bag back?|Como recuperaste a mala?|I *collected it from the bus station.|Fui buscá-la à estação de autocarros.|Did it take long?|Demorou muito?|Almost three days, in the end.|Ao todo, quase três dias.
A mala desaparecida|Assistente|em falta|Hi, how can I help?|Olá, em que posso ajudar?|My bag is *missing.|A minha mala não apareceu.|Where are you flying in from?|De onde vem?|Dublin. Can you check where my bag is?|De Dublin. Pode ver onde está a minha mala?
Localizar a bagagem|Assistente|ainda|I have your bag details here.|Tenho aqui os dados da sua mala.|Is it *still in Dublin?|Ainda está em Dublin?|Yes, that's what the system shows.|Sim, é o que aparece no sistema.|Can you tell me what happens now?|Pode dizer-me o que acontece agora?
O balcão certo|Funcionário|balcão|Are you looking for something?|Está à procura de alguma coisa?|Where's the baggage *desk, please?|Onde fica o balcão de bagagem, por favor?|Is there a problem with your luggage?|Tem algum problema com a bagagem?|Yes, my suitcase isn't here.|Sim, a minha mala não está aqui.
Previsão de chegada|Assistente|chegar|Your bag is still in Dublin.|A sua mala ainda está em Dublin.|When will it *arrive in Lisbon?|Quando é que vai chegar a Lisboa?|I'll check the next flight for you.|Vou verificar o próximo voo.|Thanks. I'll wait here.|Agradeço. Vou esperar aqui.
Combinar a recolha|Assistente|ir buscar|We'll send it to the bus station.|Vamos enviá-la para a estação de autocarros.|Will I have to *collect it myself?|Vou ter de ser eu a ir buscá-la?|Yes. Will that be a problem?|Sim. Será um problema?|I'll have to arrange transport.|Vou ter de arranjar transporte.
Voltar a ligar|Assistente|ligar|We don't have a delivery time yet.|Ainda não temos uma hora de entrega.|Will you *call me when you know?|Liga-me quando souber?|Can I have your number?|Pode dar-me o seu número?|Of course. I'll write it down.|Claro. Vou escrevê-lo.
O que disse o assistente|Amigo|ficou|What did they tell you?|O que te disseram?|They said my bag was *left in Dublin.|Disseram que a minha mala ficou em Dublin.|Did they check the system?|Consultaram o sistema?|Yes, they looked it up at the desk.|Sim, viram ao balcão.
Uma estadia curta|Assistente|dias|How long are you here for?|Quanto tempo fica cá?|I'm only here for four *days.|Só fico cá quatro dias.|And you need your bag now?|E precisa da mala já?|Yes, I have nothing with me.|Sim, não tenho nada comigo.
Pedir indicações|Assistente|estação|Where will you pick it up?|Onde a vai buscar?|I'll go to the bus *station.|Vou à estação de autocarros.|Will you need directions?|Vai precisar de indicações?|Yes, please. How will I get there?|Sim, por favor. Como chego lá?`
},
{
 name:'Conhecer alguém',category:'Vida social',icon:'users',heading:'Estás num café com alguém que acabaste de conhecer. Descobre o que têm em comum.',
 source:'The Guardian · 2025',url:'https://www.theguardian.com/lifeandstyle/2025/nov/23/the-loneliness-fix-i-wanted-to-find-new-friends-in-my-30s-and-it-was-easier-than-i-imagined',
 fact:'Num relato sobre fazer amigos na idade adulta, a autora descreve um encontro num café com Rachel. Ambas praticaram natação em crianças. Voltaram a encontrar-se para nadar, comer e participar em provas.',
 script:`Histórias da piscina|Rachel|nadava|What did you do after school?|O que fazias depois das aulas?|I *swam a lot as a kid.|Nadava muito em criança.|Really? So did I!|A sério? Eu também!|Did you train with a club?|Treinavas num clube?
O primeiro encontro|Amigo|conhecemo-nos|Where did you meet Rachel?|Onde conheceste a Rachel?|We *met at a café.|Conhecemo-nos num café.|What did you talk about?|De que falaram?|Swimming, mostly. We both loved it.|Sobretudo de natação. Adorávamos as duas.
Quebrar o gelo|Amigo|perguntou|How did the conversation start?|Como começou a conversa?|She *asked about my hobbies.|Perguntou-me pelos meus passatempos.|Did you have anything in common?|Tinham alguma coisa em comum?|Yes, we both grew up swimming.|Sim, ambas nadávamos desde pequenas.
Apresentações no café|Rachel|conhecer|Hi! Are you here to meet Rachel?|Olá! Vieste ter com a Rachel?|Yes, nice to *meet you!|Sim, muito prazer!|Lovely to meet you too. Shall we sit here?|Igualmente. Sentamo-nos aqui?|Sure. Do you come here often?|Claro. Costumas vir cá?
Interesses em comum|Rachel|adoro|What do you do for fun?|O que fazes nos tempos livres?|I *love swimming. How about you?|Adoro nadar. E tu?|Me too! Do you still go?|Eu também! Ainda costumas ir?|Yes, whenever I can.|Sim, sempre que posso.
Falar do trabalho|Rachel|criativa|I'm a scientist. What about you?|Sou cientista. E tu?|I work in a *creative field.|Trabalho numa área criativa.|Do you enjoy it?|Gostas do que fazes?|I do. What's your job like?|Gosto. Como é o teu trabalho?
Combinar um reencontro|Rachel|livre|Would you like to meet up again?|Gostavas de voltar a combinar alguma coisa?|I'd love to. When are you *free?|Adorava. Quando estás livre?|How about a swim next week?|Que tal irmos nadar na próxima semana?|Perfect. I'll bring my goggles.|Perfeito. Vou levar os óculos de natação.
Uma prova a duas|Rachel|inscrever|There's a swimming event coming up.|Vai haver uma prova de natação.|Shall we *sign up together?|Vamos inscrever-nos juntas?|Yes! I'll send you the link.|Sim! Vou enviar-te a ligação.|Great, I'll have a look tonight.|Ótimo, vou ver logo à noite.
Despedida no café|Rachel|mensagem|I should get going.|Tenho de ir andando.|I'll send you a *message later.|Mando-te uma mensagem mais logo.|Great. We'll sort out a time then.|Ótimo. Depois combinamos uma hora.|See you soon, Rachel!|Até breve, Rachel!
Depois do café|Amigo|conversámos|How was your coffee with Rachel?|Como correu o café com a Rachel?|We *chatted about our childhood.|Conversámos sobre a nossa infância.|Did you get on well?|Deram-se bem?|We did. It felt very natural.|Sim. Foi tudo muito natural.
Falar de desporto|Rachel|adepta|Are you into football?|Gostas de futebol?|I'm more of a swimming *fan.|Sou mais adepta de natação.|I love both, actually.|Por acaso gosto dos dois.|Which team do you support?|De que clube és?
Um plano para depois|Rachel|comer|What shall we do after our swim?|O que vamos fazer depois de nadar?|Let's get something to *eat.|Vamos comer qualquer coisa.|Sounds good. Will you pick a place?|Parece-me bem. Escolhes tu o sítio?|Sure, I'll find somewhere nearby.|Claro, vou procurar aqui perto.`
},
{
 name:'No restaurante',category:'Restauração',icon:'food',heading:'Pedes a conta numa pizzaria em Dublin e descobres que alguém já pagou o jantar.',
 source:'The Daily Edge · 2014',url:'https://www.dailyedge.ie/paulies-pizzeria-1811663-Dec2014/',
 fact:'Um casal foi jantar a uma pizzaria em Dublin para celebrar um aniversário. Ao pedir a conta, descobriu que outro cliente já tinha pago. O casal deixou uma gorjeta e dividiu o resto do dinheiro pelas outras duas mesas.',
 script:`O jantar de aniversário|Amigo|fomos|Where did you celebrate the birthday?|Onde festejaram o aniversário?|We *went to a pizza place in Dublin.|Fomos a uma pizzaria em Dublin.|Did you enjoy it?|Gostaram?|Yes, and something lovely happened.|Sim, e aconteceu uma coisa muito bonita.
Um gesto inesperado|Amigo|pagou|What happened at dinner?|O que aconteceu ao jantar?|A stranger *paid for our meal.|Um desconhecido pagou o nosso jantar.|Did you know who it was?|Sabiam quem era?|No, the waiter only told us afterwards.|Não, o empregado só nos contou depois.
O dinheiro que sobrou|Amigo|dividimos|What did you do with the money?|O que fizeram com o dinheiro?|We *split it between two tables.|Dividimo-lo por duas mesas.|What about the waiter?|E o empregado?|We left him a tip first.|Primeiro deixámos-lhe uma gorjeta.
Pedir a conta|Empregado|conta|Can I get you anything else?|Desejam mais alguma coisa?|Just the *bill, please.|Só a conta, por favor.|Actually, it's already been paid.|Por acaso, já está paga.|Really? Are you sure it's our table?|A sério? Tem a certeza de que é a nossa mesa?
Confirmar a mesa|Empregado|nossa|Another customer is paying for dinner.|Outro cliente está a pagar o jantar.|Do you mean *our dinner?|Está a falar do nosso jantar?|Yes, the whole meal.|Sim, a refeição toda.|That's incredibly kind of him.|É muito simpático da parte dele.
Aceitar a oferta|Empregado|gentil|Are you happy to accept the offer?|Aceitam a oferta?|Of course. What a *kind thing to do!|Claro. Que gentileza!|He does this every Christmas.|Faz isto todos os Natais.|Does he choose a different table each time?|Escolhe uma mesa diferente de cada vez?
Deixar uma gorjeta|Acompanhante|gorjeta|What shall we do with the cash?|O que vamos fazer com o dinheiro?|We'll leave a *tip for the waiter.|Vamos deixar uma gorjeta ao empregado.|And the rest?|E o resto?|Let's put it towards the other bills.|Vamos ajudar a pagar as outras contas.
Retribuir o gesto|Empregado|outras|What would you like me to do?|O que gostaria que eu fizesse?|We'll help pay for the *other tables.|Vamos ajudar a pagar as outras mesas.|Both of them?|As duas?|Yes, please split this between them.|Sim, por favor divida este dinheiro pelas duas.
Agradecer ao cliente|Empregado|agradecer|Would you like to leave a message?|Quer deixar uma mensagem?|Will you *thank him for us?|Pode agradecer-lhe por nós?|Of course. I'll pass it on.|Claro. Vou transmitir-lhe a mensagem.|He'll never know how much it meant to us.|Nunca saberá o que significou para nós.
A surpresa na conta|Amigo|pedi|When did you find out?|Quando descobriste?|When I *asked for the bill.|Quando pedi a conta.|Who told you?|Quem te contou?|The waiter explained everything.|O empregado explicou-me tudo.
Uma tradição de Natal|Cliente|todos|Does he do this often?|Ele costuma fazer isto?|The waiter says it's *every Christmas.|O empregado diz que é todos os Natais.|Even for strangers?|Mesmo para desconhecidos?|Yes, he picks a table at random.|Sim, escolhe uma mesa ao acaso.
Falar do jantar|Acompanhante|contar|Will you remember this birthday?|Vais lembrar-te deste aniversário?|I'll *tell everyone about it.|Vou contar a toda a gente.|What will you say?|O que vais dizer?|That a stranger made our night.|Que um desconhecido tornou a nossa noite especial.`
},
{
 name:'Ground handling',category:'Aviação',icon:'radio',heading:'Assume o papel de piloto e esclarece uma diferença entre o combustível pedido e o fornecido.',
 source:'ATSB · AO-2017-067',url:'https://www.atsb.gov.au/sites/default/files/media/5773444/ao-2017-067-final.pdf',
 fact:'Em Mount Isa, na Austrália, um piloto pediu 400 litros de combustível. O abastecedor registou 400 litros no comprovativo, mas só forneceu 200. A discrepância não foi comunicada ao piloto a tempo. Os diálogos exploram também como se poderia ter esclarecido o erro. Apenas para treino linguístico.',
 script:`O pedido inicial|Colega|pedi|How much fuel did you ask for?|Quanto combustível pediste?|I *requested four hundred litres.|Pedi quatrocentos litros.|Was that the amount to add?|Era essa a quantidade a acrescentar?|Yes, that was my request.|Sim, foi isso que pedi.
O comprovativo|Colega|indicava|What did the receipt say?|O que dizia o comprovativo?|It *showed four hundred litres.|Indicava quatrocentos litros.|Was that what you ordered?|Foi o que pediste?|Yes, the figures matched.|Sim, os valores coincidiam.
Reconstituir o erro|Investigador|fornecidos|How much fuel was actually added?|Quanto combustível se acrescentou de facto?|Only two hundred litres were *delivered.|Só foram fornecidos duzentos litros.|Were you told about the difference?|Informaram-no da diferença?|No, I wasn't aware of it.|Não, não tinha conhecimento disso.
Pedir abastecimento|Abastecedor|litros|How much fuel do you need?|De quanto combustível precisa?|Could you add four hundred *litres, please?|Pode acrescentar quatrocentos litros, por favor?|Four hundred litres to add, correct?|É para acrescentar quatrocentos litros, certo?|Yes, that's correct.|Sim, está certo.
Ler o documento|Abastecedor|comprovativo|Here's the paperwork.|Aqui tem a documentação.|Can we check the *receipt together?|Podemos verificar o comprovativo em conjunto?|Which figure are you looking at?|Que valor está a ver?|The amount of fuel added.|A quantidade de combustível acrescentada.
Esclarecer a diferença|Abastecedor|diferença|Is there a problem with the figures?|Há algum problema com os valores?|There's a *difference of two hundred litres.|Há uma diferença de duzentos litros.|What does your copy show?|O que indica a sua cópia?|It says four hundred litres.|Indica quatrocentos litros.
Pedir uma confirmação|Abastecedor|confirmar|I'll look into it now.|Vou verificar já.|Will you *confirm the actual amount?|Pode confirmar a quantidade real?|Yes, I'll check the records.|Sim, vou consultar os registos.|Thanks. I'll wait for your call.|Agradeço. Fico a aguardar a sua chamada.
Contactar as operações|Colega|informar|Who will speak to operations?|Quem vai falar com as operações?|I'll *let them know about the discrepancy.|Vou informá-los da discrepância.|Will you explain both figures?|Vais explicar os dois valores?|Yes, I'll give them both amounts.|Sim, vou indicar as duas quantidades.
Corrigir o registo|Abastecedor|corrigida|We'll need to amend the receipt.|Vamos precisar de corrigir o comprovativo.|When will the *corrected copy be ready?|Quando estará pronta a cópia corrigida?|I'll check with the office.|Vou perguntar no escritório.|Will you send it to me directly?|Vai enviar-ma diretamente?
Recordar o contacto|Colega|liguei|Who did you contact that morning?|Quem contactaste nessa manhã?|I *called the refueller at Mount Isa.|Liguei ao abastecedor em Mount Isa.|What did you request?|O que pediste?|Four hundred litres of fuel.|Quatrocentos litros de combustível.
Comparar registos|Abastecedor|valor|What are you checking?|O que está a verificar?|I'm checking the *figure on my copy.|Estou a verificar o valor na minha cópia.|Does it say two hundred?|Diz duzentos?|No, it says four hundred.|Não, diz quatrocentos.
Voltar a verificar|Colega|registos|What will you ask for?|O que vais pedir?|I'll ask for the fuel *records.|Vou pedir os registos de combustível.|Will you compare them with the receipt?|Vais compará-los com o comprovativo?|Yes, I'll check both figures.|Sim, vou verificar os dois valores.`
}
];
// Converte cada diálogo numa lista de falas e associa o tempo verbal correspondente.
cases.forEach((s,i)=>{
 s.id=i;
 s.lessons=s.script.split('\n').map((row,j)=>{
  const [name,role,meaning,...pairs]=row.split('|');
  const target=pairs[2].match(/\*([a-z]+)/i)[1];
  const lines=[0,2,4,6].map(k=>({en:pairs[k].replace('*',''),pt:pairs[k+1]}));
  return {id:i+'-'+j,idx:j,scene:i,name,role,meaning,target,lines,time:j<9?Math.floor(j/3):j-9};
 });
});
